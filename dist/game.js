(()=>{var Me=(s,t)=>()=>(s&&(t=s(s=0)),t);var Pf=(s,t)=>()=>(t||s((t={exports:{}}).exports,t),t.exports);function ki(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function Nc(s,t){return(s%t+t)%t}function If(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Lf(s,t,e){return s!==t?(e-s)/(t-s):0}function ar(s,t,e){return(1-e)*s+e*t}function Df(s,t,e,i){return ar(s,t,1-Math.exp(-e*i))}function Uf(s,t=1){return t-Math.abs(Nc(s,t*2)-t)}function Ff(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Nf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Bf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Of(s,t){return s+Math.random()*(t-s)}function zf(s){return s*(.5-Math.random())}function Hf(s){s!==void 0&&(Ah=s);let t=Ah+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kf(s){return s*Ms}function Vf(s){return s*Ts}function Gf(s){return(s&s-1)===0&&s!==0}function Wf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Xf(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qf(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(n){case"XYX":s.set(a*h,c*u,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*d,a*l);break;case"YXY":s.set(c*d,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function wi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ce(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}function Bc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ku(){let s=fr("canvas");return s.style.display="block",s}function ws(s){s in Ch||(Ch[s]=!0,console.warn(s))}function $u(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Yf(){let s={enabled:!0,workingColorSpace:zn,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(n.r=rn(n.r),n.g=rn(n.g),n.b=rn(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(n.r=bs(n.r),n.g=bs(n.g),n.b=bs(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===un?ur:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(n,r)},toWorkingColorSpace:function(n,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(n,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[zn]:{primaries:t,whitePoint:i,transfer:ur,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:he},outputColorSpaceConfig:{drawingBufferColorSpace:he}},[he]:{primaries:t,whitePoint:i,transfer:de,toXYZ:Ph,fromXYZ:Ih,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:he}}}),s}function rn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function bs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Ul(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?zo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Nl(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Dn.fromArray(s,r);let a=n.x*Math.abs(Dn.x)+n.y*Math.abs(Dn.y)+n.z*Math.abs(Dn.z),c=t.dot(Dn),l=e.dot(Dn),h=i.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}function Kl(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}function op(s,t,e,i,n,r,o,a){let c;if(t.side===ni?c=i.intersectTriangle(o,r,n,!0,a):c=i.intersectTriangle(n,r,o,t.side===on,a),c===null)return null;mo.copy(a),mo.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(mo);return l<e.near||l>e.far?null:{distance:l,point:mo.clone(),object:s}}function go(s,t,e,i,n,r,o,a,c,l){s.getVertexPosition(a,ho),s.getVertexPosition(c,uo),s.getVertexPosition(l,fo);let h=op(s,t,e,i,ho,uo,fo,Vh);if(h){let u=new A;Hi.getBarycoord(Vh,ho,uo,fo,u),n&&(h.uv=Hi.getInterpolatedAttribute(n,a,c,l,u,new ct)),r&&(h.uv1=Hi.getInterpolatedAttribute(r,a,c,l,u,new ct)),o&&(h.normal=Hi.getInterpolatedAttribute(o,a,c,l,u,new A),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new A,materialIndex:0};Hi.getNormal(ho,uo,fo,f.normal),h.face=f,h.barycoord=u}return h}function Kn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function $e(s){let t={};for(let e=0;e<s.length;e++){let i=Kn(s[e]);for(let n in i)t[n]=i[n]}return t}function ap(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Oc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}function _o(s,t,e,i,n,r){_s.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(tr.x=r*_s.x-n*_s.y,tr.y=n*_s.x+r*_s.y):tr.copy(_s),s.copy(t),s.x+=tr.x,s.y+=tr.y,s.applyMatrix4(ju)}function So(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(Wo.fromBufferAttribute(a,n),Xo.fromBufferAttribute(a,r),e.distanceSqToSegment(Wo,Xo,tc,$h)>i)return;tc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(tc);if(!(l<t.near||l>t.far))return{distance:l,point:$h.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}function tu(s,t,e,i,n,r,o){let a=uc.distanceSqToPoint(s);if(a<e){let c=new A;uc.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}function zc(){let s=0,t=0,e=0,i=0;function n(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){n(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,n(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+i*a}}}function eu(s,t,e,i,n){let r=(i-t)*.5,o=(n-e)*.5,a=s*s,c=s*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*s+e}function mp(s,t){let e=1-s;return e*e*t}function gp(s,t){return 2*(1-s)*s*t}function xp(s,t){return s*s*t}function lr(s,t,e,i){return mp(s,t)+gp(s,e)+xp(s,i)}function yp(s,t){let e=1-s;return e*e*e*t}function _p(s,t){let e=1-s;return 3*e*e*s*t}function vp(s,t){return 3*(1-s)*s*s*t}function Mp(s,t){return s*s*s*t}function cr(s,t,e,i,n){return yp(s,t)+_p(s,e)+vp(s,i)+Mp(s,n)}function bp(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=td(s,0,n,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(i&&(r=Ap(s,t,r,e)),s.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<n;f+=e){let d=s[f],g=s[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Cr(r,o,e,a,c,l,0),o}function td(s,t,e,i,n){let r;if(n===Op(s,t,e,i)>0)for(let o=t;o<e;o+=i)r=iu(o/i|0,s[o],s[o+1],r);else for(let o=e-i;o>=t;o-=i)r=iu(o/i|0,s[o],s[o+1],r);return r&&Ns(r,r.next)&&(Ir(r),r=r.next),r}function Vn(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ns(e,e.next)||Re(e.prev,e,e.next)===0)){if(Ir(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Cr(s,t,e,i,n,r,o){if(!s)return;!o&&r&&Lp(s,i,n,r);let a=s;for(;s.prev!==s.next;){let c=s.prev,l=s.next;if(r?Ep(s,i,n,r):Sp(s)){t.push(c.i,s.i,l.i),Ir(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Tp(Vn(s),t),Cr(s,t,e,i,n,r,2)):o===2&&wp(s,t,e,i,n,r):Cr(Vn(s),t,e,i,n,r,1);break}}}function Sp(s){let t=s.prev,e=s,i=s.next;if(Re(t,e,i)>=0)return!1;let n=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=Math.min(n,r,o),u=Math.min(a,c,l),f=Math.max(n,r,o),d=Math.max(a,c,l),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&or(n,a,r,c,o,l,g.x,g.y)&&Re(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ep(s,t,e,i){let n=s.prev,r=s,o=s.next;if(Re(n,r,o)>=0)return!1;let a=n.x,c=r.x,l=o.x,h=n.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=fc(d,g,t,e,i),b=fc(x,m,t,e,i),S=s.prevZ,v=s.nextZ;for(;S&&S.z>=p&&v&&v.z<=b;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&or(a,h,c,u,l,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&or(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=g&&S.y<=m&&S!==n&&S!==o&&or(a,h,c,u,l,f,S.x,S.y)&&Re(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=b;){if(v.x>=d&&v.x<=x&&v.y>=g&&v.y<=m&&v!==n&&v!==o&&or(a,h,c,u,l,f,v.x,v.y)&&Re(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tp(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ns(i,n)&&id(i,e,e.next,n)&&Pr(i,n)&&Pr(n,i)&&(t.push(i.i,e.i,n.i),Ir(e),Ir(e.next),e=s=n),e=e.next}while(e!==s);return Vn(e)}function wp(s,t,e,i,n,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fp(o,a)){let c=nd(o,a);o=Vn(o,o.next),c=Vn(c,c.next),Cr(o,t,e,i,n,r,0),Cr(c,t,e,i,n,r,0);return}a=a.next}o=o.next}while(o!==s)}function Ap(s,t,e,i){let n=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,c=r<o-1?t[r+1]*i:s.length,l=td(s,a,c,i,!1);l===l.next&&(l.steiner=!0),n.push(Up(l))}n.sort(Rp);for(let r=0;r<n.length;r++)e=Cp(n[r],e);return e}function Rp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Cp(s,t){let e=Pp(s,t);if(!e)return t;let i=nd(e,s);return Vn(i,i.next),Vn(e,e.next)}function Pp(s,t){let e=t,i=s.x,n=s.y,r=-1/0,o;if(Ns(s,e))return e;do{if(Ns(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&ed(n<l?i:r,n,c,l,n<l?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Pr(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ip(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Ip(s,t){return Re(s.prev,s,t.prev)<0&&Re(t.next,s,s.next)<0}function Lp(s,t,e,i){let n=s;do n.z===0&&(n.z=fc(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,Dp(n)}function Dp(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,c--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,e*=2}while(t>1);return s}function fc(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Up(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ed(s,t,e,i,n,r,o,a){return(n-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(n-o)*(i-a)}function or(s,t,e,i,n,r,o,a){return!(s===o&&t===a)&&ed(s,t,e,i,n,r,o,a)}function Fp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Np(s,t)&&(Pr(s,t)&&Pr(t,s)&&Bp(s,t)&&(Re(s.prev,s,t.prev)||Re(s,t.prev,t))||Ns(s,t)&&Re(s.prev,s,s.next)>0&&Re(t.prev,t,t.next)>0)}function Re(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ns(s,t){return s.x===t.x&&s.y===t.y}function id(s,t,e,i){let n=Io(Re(s,t,e)),r=Io(Re(s,t,i)),o=Io(Re(e,i,s)),a=Io(Re(e,i,t));return!!(n!==r&&o!==a||n===0&&Po(s,e,t)||r===0&&Po(s,i,t)||o===0&&Po(e,s,i)||a===0&&Po(e,t,i))}function Po(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Io(s){return s>0?1:s<0?-1:0}function Np(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&id(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Pr(s,t){return Re(s.prev,s,s.next)<0?Re(s,t,s.next)>=0&&Re(s,s.prev,t)>=0:Re(s,t,s.prev)<0||Re(s,s.next,t)<0}function Bp(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function nd(s,t){let e=pc(s.i,s.x,s.y),i=pc(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function iu(s,t,e,i){let n=pc(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ir(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function pc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Op(s,t,e,i){let n=0;for(let r=t,o=e-i;r<e;r+=i)n+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return n}function nu(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function su(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}function Hp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Lo(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function kp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function cu(s,t){return s.distance-t.distance}function _c(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)_c(r[o],t,e,!0)}}function Vc(s,t,e,i){let n=$p(i);switch(e){case Pc:return s*t;case wa:return s*t/n.components*n.byteLength;case Aa:return s*t/n.components*n.byteLength;case Lc:return s*t*2/n.components*n.byteLength;case Ra:return s*t*2/n.components*n.byteLength;case Ic:return s*t*3/n.components*n.byteLength;case Ke:return s*t*4/n.components*n.byteLength;case Ca:return s*t*4/n.components*n.byteLength;case Or:case zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Hr:case kr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Da:return Math.max(s,16)*Math.max(t,8)/4;case Pa:case La:return Math.max(s,8)*Math.max(t,8)/2;case Ua:case Fa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Na:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ka:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ka:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ja:case Qa:case ja:return Math.ceil(s/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case il:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $p(s){switch(s){case Ui:case wc:return{byteLength:1,components:1};case Os:case Ac:case zs:return{byteLength:2,components:1};case Ea:case Ta:return{byteLength:2,components:4};case An:case Sa:case Fi:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}var hu,vc,uu,Mc,ua,Yi,on,ni,ke,cn,Vi,si,bc,Sc,du,Mn,fu,pu,mu,gu,xu,yu,_u,vu,Uo,Fo,Mu,bu,Su,Eu,Tu,wu,Au,Ru,Cu,da,fa,pa,On,ma,ga,xa,ya,Ec,Pu,Iu,hn,Lu,Du,Uu,_a,Fu,Nu,Bu,Tc,Yn,Zn,va,Ma,Nr,Ss,vn,No,oi,Ou,Br,Xe,ba,Mi,Ui,wc,Ac,Os,Sa,An,Fi,zs,Ea,Ta,Hs,Rc,Cc,Pc,Ic,Ke,Es,ks,wa,Aa,Lc,Ra,Ca,Or,zr,Hr,kr,Pa,Ia,La,Da,Ua,Fa,Na,Ba,Oa,za,Ha,ka,Va,Ga,Wa,Xa,qa,Ya,Za,Ka,$a,Ja,Qa,ja,tl,el,il,nl,hr,Bo,Do,ac,lc,cc,zu,Hu,Dc,ku,un,he,zn,ur,de,Nn,hc,Vu,Gu,Wu,Uc,Xu,qu,Yu,Zu,Oo,sl,Fc,Ai,dr,an,qe,Ah,Ms,Ts,Te,ct,_e,A,Ll,Rh,Ft,Dl,Ch,Ph,Ih,ie,ss,zo,Zf,As,Kf,Fl,ti,ue,Ho,Gi,pr,ko,ei,ji,Si,to,rs,os,as,pn,mn,Ln,Ks,eo,io,Dn,$f,$s,Bl,ii,tn,Ol,no,gn,zl,so,Hl,Ri,Wt,ls,Ei,Jf,Qf,xn,ro,hi,Lh,Dh,Ce,Rs,jf,Uh,cs,en,oo,Js,tp,ep,Fh,Nh,Bh,Oh,ip,hs,kl,Fe,Ti,nn,Vl,sn,us,ds,zh,Gl,Wl,Xl,ql,Yl,Zl,Hi,Ju,yn,ao,Lt,Ye,np,Ci,pe,De,lo,sp,fe,mr,gr,te,rp,vi,$l,fs,ui,Qs,He,le,Hh,Un,co,kh,ho,uo,fo,Jl,po,Vh,mo,Zt,ne,Qu,lp,cp,Pi,xr,_n,Gh,Wh,We,ps,ms,Vo,yr,Go,ge,hp,Cs,Hn,_r,vr,je,Ps,Ii,gs,js,xs,ys,_s,tr,ju,xo,er,yo,Xh,Ql,qh,Wi,bn,Is,vs,Yh,vo,Zh,up,ir,nr,Mr,jl,dp,fp,zi,Fn,pp,Mo,Ls,Ue,Wo,Xo,Kh,sr,bo,tc,$h,kn,Jh,Qh,di,Ds,jh,uc,Eo,To,br,Ze,Sr,Er,Us,Xi,wo,Ao,ec,Ro,Li,fi,Fs,qo,Co,ic,nc,sc,Yo,Tr,Zo,wr,Ko,Ar,$o,Rr,dc,Jo,qi,Sn,mc,Bn,ln,zp,pi,Bs,Ee,Qo,jo,Gn,ta,ea,ia,mi,En,na,sa,ra,Lr,Tn,oa,aa,sd,la,Wn,Xn,rc,ru,ou,ca,au,rr,oc,gc,Di,Dr,xc,Ur,qn,ha,Fr,Hc,Vp,kc,Gp,Wp,Xp,qp,Yp,Zp,Kp,yc,be,e_,lu,wn,Gc=Me(()=>{hu=0,vc=1,uu=2,Mc=1,ua=2,Yi=3,on=0,ni=1,ke=2,cn=0,Vi=1,si=2,bc=3,Sc=4,du=5,Mn=100,fu=101,pu=102,mu=103,gu=104,xu=200,yu=201,_u=202,vu=203,Uo=204,Fo=205,Mu=206,bu=207,Su=208,Eu=209,Tu=210,wu=211,Au=212,Ru=213,Cu=214,da=0,fa=1,pa=2,On=3,ma=4,ga=5,xa=6,ya=7,Ec=0,Pu=1,Iu=2,hn=0,Lu=1,Du=2,Uu=3,_a=4,Fu=5,Nu=6,Bu=7,Tc=300,Yn=301,Zn=302,va=303,Ma=304,Nr=306,Ss=1e3,vn=1001,No=1002,oi=1003,Ou=1004,Br=1005,Xe=1006,ba=1007,Mi=1008,Ui=1009,wc=1010,Ac=1011,Os=1012,Sa=1013,An=1014,Fi=1015,zs=1016,Ea=1017,Ta=1018,Hs=1020,Rc=35902,Cc=35899,Pc=1021,Ic=1022,Ke=1023,Es=1026,ks=1027,wa=1028,Aa=1029,Lc=1030,Ra=1031,Ca=1033,Or=33776,zr=33777,Hr=33778,kr=33779,Pa=35840,Ia=35841,La=35842,Da=35843,Ua=36196,Fa=37492,Na=37496,Ba=37808,Oa=37809,za=37810,Ha=37811,ka=37812,Va=37813,Ga=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,Ka=37820,$a=37821,Ja=36492,Qa=36494,ja=36495,tl=36283,el=36284,il=36285,nl=36286,hr=2300,Bo=2301,Do=2302,ac=2400,lc=2401,cc=2402,zu=3200,Hu=3201,Dc=0,ku=1,un="",he="srgb",zn="srgb-linear",ur="linear",de="srgb",Nn=7680,hc=519,Vu=512,Gu=513,Wu=514,Uc=515,Xu=516,qu=517,Yu=518,Zu=519,Oo=35044,sl=35048,Fc="300 es",Ai=2e3,dr=2001,an=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ah=1234567,Ms=Math.PI/180,Ts=180/Math.PI;Te={DEG2RAD:Ms,RAD2DEG:Ts,generateUUID:ki,clamp:Jt,euclideanModulo:Nc,mapLinear:If,inverseLerp:Lf,lerp:ar,damp:Df,pingpong:Uf,smoothstep:Ff,smootherstep:Nf,randInt:Bf,randFloat:Of,randFloatSpread:zf,seededRandom:Hf,degToRad:kf,radToDeg:Vf,isPowerOfTwo:Gf,ceilPowerOfTwo:Wf,floorPowerOfTwo:Xf,setQuaternionFromProperEuler:qf,normalize:ce,denormalize:wi},ct=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_e=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,b=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let C=Math.sqrt(S),E=Math.atan2(C,p*b);m=Math.sin(m*E)/C,a=Math.sin(a*E)/C}let v=a*b;if(c=c*m+f*v,l=l*m+d*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=C,l*=C,h*=C,u*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(n/2),u=a(r/2),f=c(i/2),d=c(n/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-l)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+n*l-r*c,this._y=n*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-n*a,this._w=o*h-i*a-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+n*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=n,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*n+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=n*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+c*l+o*u-a*h,this.y=i+c*h+a*l-r*u,this.z=n+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=n*c-r*a,this.y=r*o-i*c,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new A,Rh=new _e,Ft=class s{constructor(t,e,i,n,r,o,a,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l)}set(t,e,i,n,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],x=n[0],m=n[3],p=n[6],b=n[1],S=n[4],v=n[7],C=n[2],E=n[5],R=n[8];return r[0]=o*x+a*b+c*C,r[3]=o*m+a*S+c*E,r[6]=o*p+a*v+c*R,r[1]=l*x+h*b+u*C,r[4]=l*m+h*S+u*E,r[7]=l*p+h*v+u*R,r[2]=f*x+d*b+g*C,r[5]=f*m+d*S+g*E,r[8]=f*p+d*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+n*r*l-n*o*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(n*l-h*i)*x,t[2]=(a*i-n*o)*x,t[3]=f*x,t[4]=(h*e-n*c)*x,t[5]=(n*r-a*e)*x,t[6]=d*x,t[7]=(i*c-l*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-n*l,n*c,-n*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Dl.makeScale(t,e)),this}rotate(t){return this.premultiply(Dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Ft;Ch={};Ph=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ih=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie=Yf();zo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ss===void 0&&(ss=fr("canvas")),ss.width=t.width,ss.height=t.height;let n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ss}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=rn(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(rn(e[i]/255)*255):e[i]=rn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zf=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ki(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(Ul(n[o].image)):r.push(Ul(n[o]))}else r=Ul(n);i.url=r}return e||(t.images[this.uuid]=i),i}};Kf=0,Fl=new A,ti=class s extends an{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vn,n=vn,r=Xe,o=Mi,a=Ke,c=Ui,l=s.DEFAULT_ANISOTROPY,h=un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ki(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ss:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ss:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ti.DEFAULT_IMAGE=null;ti.DEFAULT_MAPPING=Tc;ti.DEFAULT_ANISOTROPY=1;ue=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,v=(d+1)/2,C=(p+1)/2,E=(h+f)/4,R=(u+x)/4,I=(g+m)/4;return S>v&&S>C?S<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(S),n=E/i,r=R/i):v>C?v<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(v),i=E/n,r=I/n):C<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(C),i=R/r,n=I/r),this.set(i,n,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(f-h)/b,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends an{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let n={width:t,height:e,depth:i.depth},r=new ti(n);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:Xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isArrayTexture=this.textures[n].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new As(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gi=class extends Ho{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},pr=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ko=class extends ti{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=oi,this.minFilter=oi,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ei=class{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Si):Si.fromBufferAttribute(r,o),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),to.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),to.copy(i.boundingBox)),to.applyMatrix4(t.matrixWorld),this.union(to)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),eo.subVectors(this.max,Ks),rs.subVectors(t.a,Ks),os.subVectors(t.b,Ks),as.subVectors(t.c,Ks),pn.subVectors(os,rs),mn.subVectors(as,os),Ln.subVectors(rs,as);let e=[0,-pn.z,pn.y,0,-mn.z,mn.y,0,-Ln.z,Ln.y,pn.z,0,-pn.x,mn.z,0,-mn.x,Ln.z,0,-Ln.x,-pn.y,pn.x,0,-mn.y,mn.x,0,-Ln.y,Ln.x,0];return!Nl(e,rs,os,as,eo)||(e=[1,0,0,0,1,0,0,0,1],!Nl(e,rs,os,as,eo))?!1:(io.crossVectors(pn,mn),e=[io.x,io.y,io.z],Nl(e,rs,os,as,eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ji),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ji=[new A,new A,new A,new A,new A,new A,new A,new A],Si=new A,to=new ei,rs=new A,os=new A,as=new A,pn=new A,mn=new A,Ln=new A,Ks=new A,eo=new A,io=new A,Dn=new A;$f=new ei,$s=new A,Bl=new A,ii=class{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):$f.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);let e=$s.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector($s,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Bl)),this.expandByPoint($s.copy(t.center).sub(Bl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tn=new A,Ol=new A,no=new A,gn=new A,zl=new A,so=new A,Hl=new A,Ri=class{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(tn.copy(this.origin).addScaledVector(this.direction,e),tn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Ol.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),gn.copy(this.origin).sub(Ol);let r=t.distanceTo(e)*.5,o=-this.direction.dot(no),a=gn.dot(this.direction),c=-gn.dot(no),l=gn.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Ol).addScaledVector(no,f),d}intersectSphere(t,e){tn.subVectors(t.center,this.origin);let i=tn.dot(this.direction),n=tn.dot(tn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,n=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,n=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||a>n)||((a>i||i!==i)&&(i=a),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,tn)!==null}intersectTriangle(t,e,i,n,r){zl.subVectors(e,t),so.subVectors(i,t),Hl.crossVectors(zl,so);let o=this.direction.dot(Hl),a;if(o>0){if(n)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gn.subVectors(this.origin,t);let c=a*this.direction.dot(so.crossVectors(gn,so));if(c<0)return null;let l=a*this.direction.dot(zl.cross(gn));if(l<0||c+l>o)return null;let h=-a*gn.dot(Hl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Wt=class s{constructor(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,i,n,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,Qf)}lookAt(t,e,i){let n=this.elements;return hi.subVectors(t,e),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),xn.crossVectors(i,hi),xn.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),xn.crossVectors(i,hi)),xn.normalize(),ro.crossVectors(hi,xn),n[0]=xn.x,n[4]=ro.x,n[8]=hi.x,n[1]=xn.y,n[5]=ro.y,n[9]=hi.y,n[2]=xn.z,n[6]=ro.z,n[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],x=i[6],m=i[10],p=i[14],b=i[3],S=i[7],v=i[11],C=i[15],E=n[0],R=n[4],I=n[8],y=n[12],_=n[1],w=n[5],D=n[9],F=n[13],B=n[2],U=n[6],O=n[10],G=n[14],z=n[3],$=n[7],st=n[11],pt=n[15];return r[0]=o*E+a*_+c*B+l*z,r[4]=o*R+a*w+c*U+l*$,r[8]=o*I+a*D+c*O+l*st,r[12]=o*y+a*F+c*G+l*pt,r[1]=h*E+u*_+f*B+d*z,r[5]=h*R+u*w+f*U+d*$,r[9]=h*I+u*D+f*O+d*st,r[13]=h*y+u*F+f*G+d*pt,r[2]=g*E+x*_+m*B+p*z,r[6]=g*R+x*w+m*U+p*$,r[10]=g*I+x*D+m*O+p*st,r[14]=g*y+x*F+m*G+p*pt,r[3]=b*E+S*_+v*B+C*z,r[7]=b*R+S*w+v*U+C*$,r[11]=b*I+S*D+v*O+C*st,r[15]=b*y+S*F+v*G+C*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-n*l*u-r*a*f+i*l*f+n*a*d-i*c*d)+x*(+e*c*d-e*l*f+r*o*f-n*o*d+n*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+i*o*d+r*a*h-i*l*h)+p*(-n*a*h-e*c*u+e*a*f+n*o*u-i*o*f+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],b=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,S=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,v=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,C=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,E=e*b+i*S+n*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return t[0]=b*R,t[1]=(x*f*r-u*m*r-x*n*d+i*m*d+u*n*p-i*f*p)*R,t[2]=(a*m*r-x*c*r+x*n*l-i*m*l-a*n*p+i*c*p)*R,t[3]=(u*c*r-a*f*r-u*n*l+i*f*l+a*n*d-i*c*d)*R,t[4]=S*R,t[5]=(h*m*r-g*f*r+g*n*d-e*m*d-h*n*p+e*f*p)*R,t[6]=(g*c*r-o*m*r-g*n*l+e*m*l+o*n*p-e*c*p)*R,t[7]=(o*f*r-h*c*r+h*n*l-e*f*l-o*n*d+e*c*d)*R,t[8]=v*R,t[9]=(g*u*r-h*x*r-g*i*d+e*x*d+h*i*p-e*u*p)*R,t[10]=(o*x*r-g*a*r+g*i*l-e*x*l-o*i*p+e*a*p)*R,t[11]=(h*a*r-o*u*r-h*i*l+e*u*l+o*i*d-e*a*d)*R,t[12]=C*R,t[13]=(h*x*n-g*u*n+g*i*f-e*x*f-h*i*m+e*u*m)*R,t[14]=(g*a*n-o*x*n-g*i*c+e*x*c+o*i*m-e*a*m)*R,t[15]=(o*u*n-h*a*n+h*i*c-e*u*c-o*i*f+e*a*f)*R,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-n*c,l*c+n*a,0,l*a+n*c,h*a+i,h*c-n*o,0,l*c-n*a,h*c+n*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,b=c*l,S=c*h,v=c*u,C=i.x,E=i.y,R=i.z;return n[0]=(1-(x+p))*C,n[1]=(d+v)*C,n[2]=(g-S)*C,n[3]=0,n[4]=(d-v)*E,n[5]=(1-(f+p))*E,n[6]=(m+b)*E,n[7]=0,n[8]=(g+S)*R,n[9]=(m-b)*R,n[10]=(1-(f+x))*R,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=ls.set(n[0],n[1],n[2]).length(),o=ls.set(n[4],n[5],n[6]).length(),a=ls.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ei.copy(this);let l=1/r,h=1/o,u=1/a;return Ei.elements[0]*=l,Ei.elements[1]*=l,Ei.elements[2]*=l,Ei.elements[4]*=h,Ei.elements[5]*=h,Ei.elements[6]*=h,Ei.elements[8]*=u,Ei.elements[9]*=u,Ei.elements[10]*=u,e.setFromRotationMatrix(Ei),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,n,r,o,a=Ai,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Ai)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===dr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Ai,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Ai)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===dr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ls=new A,Ei=new Wt,Jf=new A(0,0,0),Qf=new A(1,1,1),xn=new A,ro=new A,hi=new A,Lh=new Wt,Dh=new _e,Ce=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],c=n[1],l=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ce.DEFAULT_ORDER="XYZ";Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jf=0,Uh=new A,cs=new _e,en=new Wt,oo=new A,Js=new A,tp=new A,ep=new _e,Fh=new A(1,0,0),Nh=new A(0,1,0),Bh=new A(0,0,1),Oh={type:"added"},ip={type:"removed"},hs={type:"childadded",child:null},kl={type:"childremoved",child:null},Fe=class s extends an{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new A,e=new Ce,i=new _e,n=new A(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Wt},normalMatrix:{value:new Ft}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(Fh,t)}rotateY(t){return this.rotateOnAxis(Nh,t)}rotateZ(t){return this.rotateOnAxis(Bh,t)}translateOnAxis(t,e){return Uh.copy(t).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fh,t)}translateY(t){return this.translateOnAxis(Nh,t)}translateZ(t){return this.translateOnAxis(Bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(en.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oo.copy(t):oo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?en.lookAt(Js,oo,this.up):en.lookAt(oo,Js,this.up),this.quaternion.setFromRotationMatrix(en),n&&(en.extractRotation(n.matrixWorld),cs.setFromRotationMatrix(en),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Oh),hs.child=t,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ip),kl.child=t,this.dispatchEvent(kl),kl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),en.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),en.multiply(t.parent.matrixWorld)),t.applyMatrix4(en),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Oh),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];n.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Fe.DEFAULT_UP=new A(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ti=new A,nn=new A,Vl=new A,sn=new A,us=new A,ds=new A,zh=new A,Gl=new A,Wl=new A,Xl=new A,ql=new ue,Yl=new ue,Zl=new ue,Hi=class s{constructor(t=new A,e=new A,i=new A){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ti.subVectors(t,e),n.cross(Ti);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ti.subVectors(n,e),nn.subVectors(i,e),Vl.subVectors(t,e);let o=Ti.dot(Ti),a=Ti.dot(nn),c=Ti.dot(Vl),l=nn.dot(nn),h=nn.dot(Vl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,sn)===null?!1:sn.x>=0&&sn.y>=0&&sn.x+sn.y<=1}static getInterpolation(t,e,i,n,r,o,a,c){return this.getBarycoord(t,e,i,n,sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,sn.x),c.addScaledVector(o,sn.y),c.addScaledVector(a,sn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,o){return ql.setScalar(0),Yl.setScalar(0),Zl.setScalar(0),ql.fromBufferAttribute(t,e),Yl.fromBufferAttribute(t,i),Zl.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(ql,r.x),o.addScaledVector(Yl,r.y),o.addScaledVector(Zl,r.z),o}static isFrontFacing(t,e,i,n){return Ti.subVectors(i,e),nn.subVectors(t,e),Ti.cross(nn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ti.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),Ti.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;us.subVectors(n,i),ds.subVectors(r,i),Gl.subVectors(t,i);let c=us.dot(Gl),l=ds.dot(Gl);if(c<=0&&l<=0)return e.copy(i);Wl.subVectors(t,n);let h=us.dot(Wl),u=ds.dot(Wl);if(h>=0&&u<=h)return e.copy(n);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(us,o);Xl.subVectors(t,r);let d=us.dot(Xl),g=ds.dot(Xl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(ds,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return zh.subVectors(r,n),a=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(zh,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(i).addScaledVector(us,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},ao={h:0,s:0,l:0};Lt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=he){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=ie.workingColorSpace){if(t=Nc(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Kl(o,r,t+1/3),this.g=Kl(o,r,t),this.b=Kl(o,r,t-1/3)}return ie.colorSpaceToWorking(this,n),this}setStyle(t,e=he){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=he){let i=Ju[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=rn(t.r),this.g=rn(t.g),this.b=rn(t.b),this}copyLinearToSRGB(t){return this.r=bs(t.r),this.g=bs(t.g),this.b=bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=he){return ie.workingToColorSpace(Ye.copy(this),t),Math.round(Jt(Ye.r*255,0,255))*65536+Math.round(Jt(Ye.g*255,0,255))*256+Math.round(Jt(Ye.b*255,0,255))}getHexString(t=he){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.workingToColorSpace(Ye.copy(this),e);let i=Ye.r,n=Ye.g,r=Ye.b,o=Math.max(i,n,r),a=Math.min(i,n,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.workingToColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=he){ie.workingToColorSpace(Ye.copy(this),t);let e=Ye.r,i=Ye.g,n=Ye.b;return t!==he?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(ao);let i=ar(yn.h,ao.h,e),n=ar(yn.s,ao.s,e),r=ar(yn.l,ao.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ye=new Lt;Lt.NAMES=Ju;np=0,Ci=class extends an{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=ki(),this.name="",this.type="Material",this.blending=Vi,this.side=on,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uo,this.blendDst=Fo,this.blendEquation=Mn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=On,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==on&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Uo&&(i.blendSrc=this.blendSrc),this.blendDst!==Fo&&(i.blendDst=this.blendDst),this.blendEquation!==Mn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==On&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},pe=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},De=new A,lo=new ct,sp=0,fe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Oo,this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oo&&(t.usage=this.usage),t}},mr=class extends fe{constructor(t,e,i){super(new Uint16Array(t),e,i)}},gr=class extends fe{constructor(t,e,i){super(new Uint32Array(t),e,i)}},te=class extends fe{constructor(t,e,i){super(new Float32Array(t),e,i)}},rp=0,vi=new Wt,$l=new Fe,fs=new A,ui=new ei,Qs=new ei,He=new A,le=class s extends an{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bc(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,i){return vi.makeTranslation(t,e,i),this.applyMatrix4(vi),this}scale(t,e,i){return vi.makeScale(t,e,i),this.applyMatrix4(vi),this}lookAt(t){return $l.lookAt(t),$l.updateMatrix(),this.applyMatrix4($l.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(He.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(He),He.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(He)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(He.addVectors(ui.min,Qs.min),ui.expandByPoint(He),He.addVectors(ui.max,Qs.max),ui.expandByPoint(He)):(ui.expandByPoint(Qs.min),ui.expandByPoint(Qs.max))}ui.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)He.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(He));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)He.fromBufferAttribute(a,l),c&&(fs.fromBufferAttribute(t,l),He.add(fs)),n=Math.max(n,i.distanceToSquared(He))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<i.count;I++)a[I]=new A,c[I]=new A;let l=new A,h=new A,u=new A,f=new ct,d=new ct,g=new ct,x=new A,m=new A;function p(I,y,_){l.fromBufferAttribute(i,I),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,_),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let w=1/(d.x*g.y-g.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(w),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(w),a[I].add(x),a[y].add(x),a[_].add(x),c[I].add(m),c[y].add(m),c[_].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,y=b.length;I<y;++I){let _=b[I],w=_.start,D=_.count;for(let F=w,B=w+D;F<B;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let S=new A,v=new A,C=new A,E=new A;function R(I){C.fromBufferAttribute(n,I),E.copy(C);let y=a[I];S.copy(y),S.sub(C.multiplyScalar(C.dot(y))).normalize(),v.crossVectors(E,y);let w=v.dot(c[I])<0?-1:1;o.setXYZW(I,S.x,S.y,S.z,w)}for(let I=0,y=b.length;I<y;++I){let _=b[I],w=_.start,D=_.count;for(let F=w,B=w+D;F<B;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new A,r=new A,o=new A,a=new A,c=new A,l=new A,h=new A,u=new A;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)He.fromBufferAttribute(t,e),He.normalize(),t.setXYZ(e,He.x,He.y,He.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new fe(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let c=n[a],l=t(c,i);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,i);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hh=new Wt,Un=new Ri,co=new ii,kh=new A,ho=new A,uo=new A,fo=new A,Jl=new A,po=new A,Vh=new A,mo=new A,Zt=class extends Fe{constructor(t=new le,e=new pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){po.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Jl.fromBufferAttribute(u,t),o?po.addScaledVector(Jl,h):po.addScaledVector(Jl.sub(e),h))}e.add(po)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),co.copy(i.boundingSphere),co.applyMatrix4(r),Un.copy(t.ray).recast(t.near),!(co.containsPoint(Un.origin)===!1&&(Un.intersectSphere(co,kh)===null||Un.origin.distanceToSquared(kh)>(t.far-t.near)**2))&&(Hh.copy(r).invert(),Un.copy(t.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&Un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Un)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,C=S;v<C;v+=3){let E=a.getX(v),R=a.getX(v+1),I=a.getX(v+2);n=go(this,p,t,i,l,h,u,E,R,I),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=a.getX(m),S=a.getX(m+1),v=a.getX(m+2);n=go(this,o,t,i,l,h,u,b,S,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],b=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let v=b,C=S;v<C;v+=3){let E=v,R=v+1,I=v+2;n=go(this,p,t,i,l,h,u,E,R,I),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let b=m,S=m+1,v=m+2;n=go(this,o,t,i,l,h,u,b,S,v),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};ne=class s extends le{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,n,o,2),g("x","z","y",1,-1,t,i,-e,n,o,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,p,b,S,v,C,E,R,I,y){let _=v/R,w=C/I,D=v/2,F=C/2,B=E/2,U=R+1,O=I+1,G=0,z=0,$=new A;for(let st=0;st<O;st++){let pt=st*w-F;for(let Pt=0;Pt<U;Pt++){let zt=Pt*_-D;$[x]=zt*b,$[m]=pt*S,$[p]=B,l.push($.x,$.y,$.z),$[x]=0,$[m]=0,$[p]=E>0?1:-1,h.push($.x,$.y,$.z),u.push(Pt/R),u.push(1-st/I),G+=1}}for(let st=0;st<I;st++)for(let pt=0;pt<R;pt++){let Pt=f+pt+U*st,zt=f+pt+U*(st+1),Qt=f+(pt+1)+U*(st+1),Yt=f+(pt+1)+U*st;c.push(Pt,zt,Yt),c.push(zt,Qt,Yt),z+=6}a.addGroup(d,z,y),d+=z,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};Qu={clone:Kn,merge:$e},lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Kn(t.uniforms),this.uniformsGroups=ap(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},xr=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_n=new A,Gh=new ct,Wh=new ct,We=class extends xr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ts*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ts*2*Math.atan(Math.tan(Ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_n.x,_n.y).multiplyScalar(-t/_n.z),_n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_n.x,_n.y).multiplyScalar(-t/_n.z)}getViewSize(t,e){return this.getViewBounds(t,Gh,Wh),e.subVectors(Wh,Gh)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ms*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*n/c,e-=o.offsetY*i/l,n*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ps=-90,ms=1,Vo=class extends Fe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(ps,ms,t,e);n.layers=this.layers,this.add(n);let r=new We(ps,ms,t,e);r.layers=this.layers,this.add(r);let o=new We(ps,ms,t,e);o.layers=this.layers,this.add(o);let a=new We(ps,ms,t,e);a.layers=this.layers,this.add(a);let c=new We(ps,ms,t,e);c.layers=this.layers,this.add(c);let l=new We(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,o),t.setRenderTarget(i,2,n),t.render(e,a),t.setRenderTarget(i,3,n),t.render(e,c),t.setRenderTarget(i,4,n),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},yr=class extends ti{constructor(t=[],e=Yn,i,n,r,o,a,c,l,h){super(t,e,i,n,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Go=class extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new yr(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ne(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:Kn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ni,blending:cn});r.uniforms.tEquirect.value=e;let o=new Zt(n,r),a=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Xe),new Vo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},ge=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return a!==null&&(a.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ge;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hn=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Lt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_r=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ce,this.environmentIntensity=1,this.environmentRotation=new Ce,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},vr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oo,this.updateRanges=[],this.version=0,this.uuid=ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},je=new A,Ps=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=wi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ce(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ce(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ce(e,this.array),i=ce(i,this.array),n=ce(n,this.array),r=ce(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new fe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ii=class extends Ci{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},js=new A,xs=new A,ys=new A,_s=new ct,tr=new ct,ju=new Wt,xo=new A,er=new A,yo=new A,Xh=new ct,Ql=new ct,qh=new ct,Wi=class extends Fe{constructor(t=new Ii){if(super(),this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new le;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new vr(e,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new Ps(i,3,0,!1)),gs.setAttribute("uv",new Ps(i,2,3,!1))}this.geometry=gs,this.material=t,this.center=new ct(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xs.setFromMatrixScale(this.matrixWorld),ju.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xs.multiplyScalar(-ys.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let o=this.center;_o(xo.set(-.5,-.5,0),ys,o,xs,n,r),_o(er.set(.5,-.5,0),ys,o,xs,n,r),_o(yo.set(.5,.5,0),ys,o,xs,n,r),Xh.set(0,0),Ql.set(1,0),qh.set(1,1);let a=t.ray.intersectTriangle(xo,er,yo,!1,js);if(a===null&&(_o(er.set(-.5,.5,0),ys,o,xs,n,r),Ql.set(0,1),a=t.ray.intersectTriangle(xo,yo,er,!1,js),a===null))return;let c=t.ray.origin.distanceTo(js);c<t.near||c>t.far||e.push({distance:c,point:js.clone(),uv:Hi.getInterpolation(js,xo,er,yo,Xh,Ql,qh,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};bn=class extends ti{constructor(t=null,e=1,i=1,n,r,o,a,c,l=oi,h=oi,u,f){super(null,o,a,c,l,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Is=class extends fe{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},vs=new Wt,Yh=new Wt,vo=[],Zh=new ei,up=new Wt,ir=new Zt,nr=new ii,Mr=class extends Zt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ei),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),Zh.copy(t.boundingBox).applyMatrix4(vs),this.boundingBox.union(Zh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,vs),nr.copy(t.boundingSphere).applyMatrix4(vs),this.boundingSphere.union(nr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nr.copy(this.boundingSphere),nr.applyMatrix4(i),t.ray.intersectsSphere(nr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,vs),Yh.multiplyMatrices(i,vs),ir.matrixWorld=Yh,ir.raycast(t,vo);for(let o=0,a=vo.length;o<a;o++){let c=vo[o];c.instanceId=r,c.object=this,e.push(c)}vo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(n*this.count),n,this.count,wa,Fi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=n*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},jl=new A,dp=new A,fp=new Ft,zi=class{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=jl.subVectors(i,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(jl),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||fp.getNormalMatrix(t),n=this.coplanarPoint(jl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fn=new ii,pp=new ct(.5,.5),Mo=new A,Ls=class{constructor(t=new zi,e=new zi,i=new zi,n=new zi,r=new zi,o=new zi){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ai,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],b=r[12],S=r[13],v=r[14],C=r[15];if(n[0].setComponents(l-o,d-h,p-g,C-b).normalize(),n[1].setComponents(l+o,d+h,p+g,C+b).normalize(),n[2].setComponents(l+a,d+u,p+x,C+S).normalize(),n[3].setComponents(l-a,d-u,p-x,C-S).normalize(),i)n[4].setComponents(c,f,m,v).normalize(),n[5].setComponents(l-c,d-f,p-m,C-v).normalize();else if(n[4].setComponents(l-c,d-f,p-m,C-v).normalize(),e===Ai)n[5].setComponents(l+c,d+f,p+m,C+v).normalize();else if(e===dr)n[5].setComponents(c,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fn)}intersectsSprite(t){Fn.center.set(0,0,0);let e=pp.distanceTo(t.center);return Fn.radius=.7071067811865476+e,Fn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Mo.x=n.normal.x>0?t.max.x:t.min.x,Mo.y=n.normal.y>0?t.max.y:t.min.y,Mo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ue=class extends Ci{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Wo=new A,Xo=new A,Kh=new Wt,sr=new Ri,bo=new ii,tc=new A,$h=new A,kn=class extends Fe{constructor(t=new le,e=new Ue){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Wo.fromBufferAttribute(e,n-1),Xo.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Wo.distanceTo(Xo);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),bo.copy(i.boundingSphere),bo.applyMatrix4(n),bo.radius+=r,t.ray.intersectsSphere(bo)===!1)return;Kh.copy(n).invert(),sr.copy(t.ray).applyMatrix4(Kh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=h.getX(x),b=h.getX(x+1),S=So(this,t,sr,c,p,b,x);S&&e.push(S)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=So(this,t,sr,c,x,m,g-1);p&&e.push(p)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=d,m=g-1;x<m;x+=l){let p=So(this,t,sr,c,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){let x=So(this,t,sr,c,g-1,d,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Jh=new A,Qh=new A,di=class extends kn{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Jh.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Jh.distanceTo(Qh);t.setAttribute("lineDistance",new te(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ds=class extends Ci{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jh=new Wt,uc=new Ri,Eo=new ii,To=new A,br=class extends Fe{constructor(t=new le,e=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eo.copy(i.boundingSphere),Eo.applyMatrix4(n),Eo.radius+=r,t.ray.intersectsSphere(Eo)===!1)return;jh.copy(n).invert(),uc.copy(t.ray).applyMatrix4(jh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let g=f,x=d;g<x;g++){let m=l.getX(g);To.fromBufferAttribute(u,m),tu(To,m,c,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let g=f,x=d;g<x;g++)To.fromBufferAttribute(u,g),tu(To,g,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ze=class extends ti{constructor(t,e,i,n,r,o,a,c,l){super(t,e,i,n,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sr=class extends ti{constructor(t,e,i=An,n,r,o,a=oi,c=oi,l,h=Es,u=1){if(h!==Es&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Er=class extends ti{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class s extends le{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new A,h=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xi=class s extends le{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=i/2,p=0;b(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function b(){let v=new A,C=new A,E=0,R=(e-t)/i;for(let I=0;I<=r;I++){let y=[],_=I/r,w=_*(e-t)+t;for(let D=0;D<=n;D++){let F=D/n,B=F*c+a,U=Math.sin(B),O=Math.cos(B);C.x=w*U,C.y=-_*i+m,C.z=w*O,u.push(C.x,C.y,C.z),v.set(U,R,O).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-_),y.push(g++)}x.push(y)}for(let I=0;I<n;I++)for(let y=0;y<r;y++){let _=x[y][I],w=x[y+1][I],D=x[y+1][I+1],F=x[y][I+1];(t>0||y!==0)&&(h.push(_,w,F),E+=3),(e>0||y!==r-1)&&(h.push(w,D,F),E+=3)}l.addGroup(p,E,0),p+=E}function S(v){let C=g,E=new ct,R=new A,I=0,y=v===!0?t:e,_=v===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*_,0),f.push(0,_,0),d.push(.5,.5),g++;let w=g;for(let D=0;D<=n;D++){let B=D/n*c+a,U=Math.cos(B),O=Math.sin(B);R.x=y*O,R.y=m*_,R.z=y*U,u.push(R.x,R.y,R.z),f.push(0,_,0),E.x=U*.5+.5,E.y=O*.5*_+.5,d.push(E.x,E.y),g++}for(let D=0;D<n;D++){let F=C+D,B=w+D;v===!0?h.push(B,B+1,F):h.push(B+1,B,F),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},wo=new A,Ao=new A,ec=new A,Ro=new Hi,Li=class extends le{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(Ms*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:m,c:p}=Ro;if(x.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ro.getNormal(ec),u[0]=`${Math.round(x.x*n)},${Math.round(x.y*n)},${Math.round(x.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(p.x*n)},${Math.round(p.y*n)},${Math.round(p.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){let S=(b+1)%3,v=u[b],C=u[S],E=Ro[h[b]],R=Ro[h[S]],I=`${v}_${C}`,y=`${C}_${v}`;y in f&&f[y]?(ec.dot(f[y].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(R.x,R.y,R.z)),f[y]=null):I in f||(f[I]={index0:l[b],index1:l[S],normal:ec.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];wo.fromBufferAttribute(a,x),Ao.fromBufferAttribute(a,m),d.push(wo.x,wo.y,wo.z),d.push(Ao.x,Ao.y,Ao.z)}this.setAttribute("position",new te(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(n=Math.floor(a+(c-a)/2),l=i[n]-o,l<0)a=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===o)return n/(r-1);let h=i[n],f=i[n+1]-h,d=(o-h)/f;return(n+d)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let o=this.getPoint(n),a=this.getPoint(r),c=e||(o.isVector2?new ct:new A);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new A,n=[],r=[],o=[],a=new A,c=new Wt;for(let d=0;d<=t;d++){let g=d/t;n[d]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],a),o[0].crossVectors(n[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(n[d-1],n[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Jt(n[d-1].dot(n[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(n[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,n[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(n[g],d*g)),o[g].crossVectors(n[g],r[g])}return{tangents:n,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Fs=class extends fi{constructor(t=0,e=0,i=1,n=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(o?r=0:r=n),this.aClockwise===!0&&!o&&(r===n?r=-n:r=r-n);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qo=class extends Fs{constructor(t,e,i,n,r,o){super(t,e,i,i,n,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Co=new A,ic=new zc,nc=new zc,sc=new zc,Yo=class extends fi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new A){let i=e,n=this.points,r=n.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=n[(a-1)%r]:(Co.subVectors(n[0],n[1]).add(n[0]),l=Co);let u=n[a%r],f=n[(a+1)%r];if(this.closed||a+2<r?h=n[(a+2)%r]:(Co.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Co),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ic.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),nc.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),sc.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ic.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),nc.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),sc.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(ic.calc(c),nc.calc(c),sc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new A().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Tr=class extends fi{constructor(t=new ct,e=new ct,i=new ct,n=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(t,n.x,r.x,o.x,a.x),cr(t,n.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends fi{constructor(t=new A,e=new A,i=new A,n=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(cr(t,n.x,r.x,o.x,a.x),cr(t,n.y,r.y,o.y,a.y),cr(t,n.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wr=class extends fi{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ko=class extends fi{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ar=class extends fi{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,n.x,r.x,o.x),lr(t,n.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends fi{constructor(t=new A,e=new A,i=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new A){let i=e,n=this.v0,r=this.v1,o=this.v2;return i.set(lr(t,n.x,r.x,o.x),lr(t,n.y,r.y,o.y),lr(t,n.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rr=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,n=this.points,r=(n.length-1)*t,o=Math.floor(r),a=r-o,c=n[o===0?o:o-1],l=n[o],h=n[o>n.length-2?n.length-1:o+1],u=n[o>n.length-3?n.length-1:o+2];return i.set(eu(a,c.x,l.x,h.x,u.x),eu(a,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new ct().fromArray(n))}return this}},dc=Object.freeze({__proto__:null,ArcCurve:qo,CatmullRomCurve3:Yo,CubicBezierCurve:Tr,CubicBezierCurve3:Zo,EllipseCurve:Fs,LineCurve:wr,LineCurve3:Ko,QuadraticBezierCurve:Ar,QuadraticBezierCurve3:$o,SplineCurve:Rr}),Jo=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let o=n[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let o=r[n],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new dc[n.type]().fromJSON(n))}return this}},qi=class extends Jo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wr(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Ar(this.currentPoint.clone(),new ct(t,e),new ct(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,o){let a=new Tr(this.currentPoint.clone(),new ct(t,e),new ct(i,n),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Rr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,n,r,o),this}absarc(t,e,i,n,r,o){return this.absellipse(t,e,i,i,n,r,o),this}ellipse(t,e,i,n,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,n,r,o,a,c),this}absellipse(t,e,i,n,r,o,a,c){let l=new Fs(t,e,i,n,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Sn=class extends qi{constructor(t){super(t),this.uuid=ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new qi().fromJSON(n))}return this}};mc=class{static triangulate(t,e,i=2){return bp(t,e,i)}},Bn=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];nu(t),su(i,t);let o=t.length;e.forEach(nu);for(let c=0;c<e.length;c++)n.push(o),o+=e[c].length,su(i,e[c]);let a=mc.triangulate(i,n);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};ln=class s extends le{constructor(t=new Sn([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(n,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:zp,S,v=!1,C,E,R,I;p&&(S=p.getSpacedPoints(h),v=!0,f=!1,C=p.computeFrenetFrames(h,!1),E=new A,R=new A,I=new A),f||(m=0,d=0,g=0,x=0);let y=a.extractPoints(l),_=y.shape,w=y.holes;if(!Bn.isClockWise(_)){_=_.reverse();for(let it=0,Q=w.length;it<Q;it++){let J=w[it];Bn.isClockWise(J)&&(w[it]=J.reverse())}}function F(it){let J=10000000000000001e-36,K=it[0];for(let ut=1;ut<=it.length;ut++){let nt=ut%it.length,dt=it[nt],kt=dt.x-K.x,Ht=dt.y-K.y,P=kt*kt+Ht*Ht,M=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(K.x),Math.abs(K.y)),V=J*M*M;if(P<=V){it.splice(nt,1),ut--;continue}K=dt}}F(_),w.forEach(F);let B=w.length,U=_;for(let it=0;it<B;it++){let Q=w[it];_=_.concat(Q)}function O(it,Q,J){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,J)}let G=_.length;function z(it,Q,J){let K,ut,nt,dt=it.x-Q.x,kt=it.y-Q.y,Ht=J.x-it.x,P=J.y-it.y,M=dt*dt+kt*kt,V=dt*P-kt*Ht;if(Math.abs(V)>Number.EPSILON){let q=Math.sqrt(M),et=Math.sqrt(Ht*Ht+P*P),Y=Q.x-kt/q,Rt=Q.y+dt/q,ht=J.x-P/et,Tt=J.y+Ht/et,wt=((ht-Y)*P-(Tt-Rt)*Ht)/(dt*P-kt*Ht);K=Y+dt*wt-it.x,ut=Rt+kt*wt-it.y;let rt=K*K+ut*ut;if(rt<=2)return new ct(K,ut);nt=Math.sqrt(rt/2)}else{let q=!1;dt>Number.EPSILON?Ht>Number.EPSILON&&(q=!0):dt<-Number.EPSILON?Ht<-Number.EPSILON&&(q=!0):Math.sign(kt)===Math.sign(P)&&(q=!0),q?(K=-kt,ut=dt,nt=Math.sqrt(M)):(K=dt,ut=kt,nt=Math.sqrt(M/2))}return new ct(K/nt,ut/nt)}let $=[];for(let it=0,Q=U.length,J=Q-1,K=it+1;it<Q;it++,J++,K++)J===Q&&(J=0),K===Q&&(K=0),$[it]=z(U[it],U[J],U[K]);let st=[],pt,Pt=$.concat();for(let it=0,Q=B;it<Q;it++){let J=w[it];pt=[];for(let K=0,ut=J.length,nt=ut-1,dt=K+1;K<ut;K++,nt++,dt++)nt===ut&&(nt=0),dt===ut&&(dt=0),pt[K]=z(J[K],J[nt],J[dt]);st.push(pt),Pt=Pt.concat(pt)}let zt;if(m===0)zt=Bn.triangulateShape(U,w);else{let it=[],Q=[];for(let J=0;J<m;J++){let K=J/m,ut=d*Math.cos(K*Math.PI/2),nt=g*Math.sin(K*Math.PI/2)+x;for(let dt=0,kt=U.length;dt<kt;dt++){let Ht=O(U[dt],$[dt],nt);bt(Ht.x,Ht.y,-ut),K===0&&it.push(Ht)}for(let dt=0,kt=B;dt<kt;dt++){let Ht=w[dt];pt=st[dt];let P=[];for(let M=0,V=Ht.length;M<V;M++){let q=O(Ht[M],pt[M],nt);bt(q.x,q.y,-ut),K===0&&P.push(q)}K===0&&Q.push(P)}}zt=Bn.triangulateShape(it,Q)}let Qt=zt.length,Yt=g+x;for(let it=0;it<G;it++){let Q=f?O(_[it],Pt[it],Yt):_[it];v?(R.copy(C.normals[0]).multiplyScalar(Q.x),E.copy(C.binormals[0]).multiplyScalar(Q.y),I.copy(S[0]).add(R).add(E),bt(I.x,I.y,I.z)):bt(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<G;Q++){let J=f?O(_[Q],Pt[Q],Yt):_[Q];v?(R.copy(C.normals[it]).multiplyScalar(J.x),E.copy(C.binormals[it]).multiplyScalar(J.y),I.copy(S[it]).add(R).add(E),bt(I.x,I.y,I.z)):bt(J.x,J.y,u/h*it)}for(let it=m-1;it>=0;it--){let Q=it/m,J=d*Math.cos(Q*Math.PI/2),K=g*Math.sin(Q*Math.PI/2)+x;for(let ut=0,nt=U.length;ut<nt;ut++){let dt=O(U[ut],$[ut],K);bt(dt.x,dt.y,u+J)}for(let ut=0,nt=w.length;ut<nt;ut++){let dt=w[ut];pt=st[ut];for(let kt=0,Ht=dt.length;kt<Ht;kt++){let P=O(dt[kt],pt[kt],K);v?bt(P.x,P.y+S[h-1].y,S[h-1].x+J):bt(P.x,P.y,u+J)}}}Z(),tt();function Z(){let it=n.length/3;if(f){let Q=0,J=G*Q;for(let K=0;K<Qt;K++){let ut=zt[K];vt(ut[2]+J,ut[1]+J,ut[0]+J)}Q=h+m*2,J=G*Q;for(let K=0;K<Qt;K++){let ut=zt[K];vt(ut[0]+J,ut[1]+J,ut[2]+J)}}else{for(let Q=0;Q<Qt;Q++){let J=zt[Q];vt(J[2],J[1],J[0])}for(let Q=0;Q<Qt;Q++){let J=zt[Q];vt(J[0]+G*h,J[1]+G*h,J[2]+G*h)}}i.addGroup(it,n.length/3-it,0)}function tt(){let it=n.length/3,Q=0;mt(U,Q),Q+=U.length;for(let J=0,K=w.length;J<K;J++){let ut=w[J];mt(ut,Q),Q+=ut.length}i.addGroup(it,n.length/3-it,1)}function mt(it,Q){let J=it.length;for(;--J>=0;){let K=J,ut=J-1;ut<0&&(ut=it.length-1);for(let nt=0,dt=h+m*2;nt<dt;nt++){let kt=G*nt,Ht=G*(nt+1),P=Q+K+kt,M=Q+ut+kt,V=Q+ut+Ht,q=Q+K+Ht;Nt(P,M,V,q)}}}function bt(it,Q,J){c.push(it),c.push(Q),c.push(J)}function vt(it,Q,J){oe(it),oe(Q),oe(J);let K=n.length/3,ut=b.generateTopUV(i,n,K-3,K-2,K-1);L(ut[0]),L(ut[1]),L(ut[2])}function Nt(it,Q,J,K){oe(it),oe(Q),oe(K),oe(Q),oe(J),oe(K);let ut=n.length/3,nt=b.generateSideWallUV(i,n,ut-6,ut-3,ut-2,ut-1);L(nt[0]),L(nt[1]),L(nt[3]),L(nt[1]),L(nt[2]),L(nt[3])}function oe(it){n.push(c[it*3+0]),n.push(c[it*3+1]),n.push(c[it*3+2])}function L(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Hp(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new dc[n.type]().fromJSON(n)),new s(i,t.options)}},zp={generateTopUV:function(s,t,e,i,n){let r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[n*3],h=t[n*3+1];return[new ct(r,o),new ct(a,c),new ct(l,h)]},generateSideWallUV:function(s,t,e,i,n,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[n*3],d=t[n*3+1],g=t[n*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ct(o,1-c),new ct(l,1-u),new ct(f,1-g),new ct(x,1-p)]:[new ct(a,1-c),new ct(h,1-u),new ct(d,1-g),new ct(m,1-p)]}};pi=class s extends le{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(n),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let b=p*f-o;for(let S=0;S<l;S++){let v=S*u-r;g.push(v,-b,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){let S=b+l*p,v=b+l*(p+1),C=b+1+l*(p+1),E=b+1+l*p;d.push(S,v,E),d.push(v,C,E)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Bs=class s extends le{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let o=[],a=[],c=[],l=[],h=new A,u=new A,f=new A;for(let d=0;d<=i;d++)for(let g=0;g<=n;g++){let x=g/n*r,m=d/i*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/n),l.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=n;g++){let x=(n+1)*d+g-1,m=(n+1)*(d-1)+g-1,p=(n+1)*(d-1)+g,b=(n+1)*d+g;o.push(x,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Ee=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ce,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},jo=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Gn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends Gn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ac,endingEnd:ac}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],c=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case lc:r=t,a=2*e-i;break;case cc:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case lc:o=t,c=2*i-e;break;case cc:o=1,c=i+n[1]-n[0];break;default:o=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,b=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*x+.5*g,v=d*m-d*x;for(let C=0;C!==a;++C)r[C]=p*o[h+C]+b*o[l+C]+S*o[c+C]+v*o[u+C];return r}},ea=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},ia=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},mi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(n!==void 0&&kp(n))for(let a=0,c=n.length;a!==c;++a){let l=n[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Do,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(n)c=!0;else{let u=a*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,c=o*i,l=0;l!==i;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Bo;En=class extends mi{constructor(t,e,i){super(t,e,i)}};En.prototype.ValueTypeName="bool";En.prototype.ValueBufferType=Array;En.prototype.DefaultInterpolation=hr;En.prototype.InterpolantFactoryMethodLinear=void 0;En.prototype.InterpolantFactoryMethodSmooth=void 0;na=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};na.prototype.ValueTypeName="color";sa=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};sa.prototype.ValueTypeName="number";ra=class extends Gn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-e)/(n-e),l=t*a;for(let h=l+a;l!==h;l+=4)_e.slerpFlat(r,0,o,l-a,o,l,c);return r}},Lr=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Lr.prototype.ValueTypeName="quaternion";Lr.prototype.InterpolantFactoryMethodSmooth=void 0;Tn=class extends mi{constructor(t,e,i){super(t,e,i)}};Tn.prototype.ValueTypeName="string";Tn.prototype.ValueBufferType=Array;Tn.prototype.DefaultInterpolation=hr;Tn.prototype.InterpolantFactoryMethodLinear=void 0;Tn.prototype.InterpolantFactoryMethodSmooth=void 0;oa=class extends mi{constructor(t,e,i,n){super(t,e,i,n)}};oa.prototype.ValueTypeName="vector";aa=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},sd=new aa,la=class{constructor(t){this.manager=t!==void 0?t:sd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";Wn=class extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xn=class extends Wn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},rc=new Wt,ru=new A,ou=new A,ca=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ls,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),rc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},au=new Wt,rr=new A,oc=new A,gc=class extends ca{constructor(){super(new We(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),i.position.copy(rr),oc.copy(i.position),oc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(oc),i.updateMatrixWorld(),n.makeTranslation(-rr.x,-rr.y,-rr.z),au.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(au,i.coordinateSystem,i.reversedDepth)}},Di=class extends Wn{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Dr=class extends xr{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},xc=class extends ca{constructor(){super(new Dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ur=class extends Wn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new xc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},qn=class extends Wn{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}},ha=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},Fr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}},Hc="\\[\\]\\.:\\/",Vp=new RegExp("["+Hc+"]","g"),kc="[^"+Hc+"]",Gp="[^"+Hc.replace("\\.","")+"]",Wp=/((?:WC+[\/:])*)/.source.replace("WC",kc),Xp=/(WCOD+)?/.source.replace("WCOD",Gp),qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kc),Yp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kc),Zp=new RegExp("^"+Wp+Xp+qp+Yp+"$"),Kp=["material","materials","bones","map"],yc=class{constructor(t,e,i){let n=i||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},be=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vp,"")}static parseTrackName(t){let e=Zp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Kp.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=i(a.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[n];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=yc;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];e_=new Float32Array(1),lu=new Wt,wn=class{constructor(t,e,i=0,n=1/0){this.ray=new Ri(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lu),this}intersectObject(t,e=!0,i=[]){return _c(t,this,i,e),i.sort(cu),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)_c(t[n],this,i,e);return i.sort(cu),i}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180")});function Rd(){let s=null,t=!1,e=null,i=null;function n(r,o){e(r,o),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function em(s){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=s.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:n,remove:r,update:o}}function Ng(s,t,e,i,n,r,o){let a=new Lt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(S){let v=S.isScene===!0?S.background:null;return v&&v.isTexture&&(v=(S.backgroundBlurriness>0?e:t).get(v)),v}function x(S){let v=!1,C=g(S);C===null?p(a,c):C&&C.isColor&&(p(C,1),v=!0);let E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,v){let C=g(v);C&&(C.isCubeTexture||C.mapping===Nr)?(h===void 0&&(h=new Zt(new ne(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Kn(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,R,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),$n.copy(v.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fg.makeRotationFromEuler($n)),h.material.toneMapped=ie.getTransfer(C.colorSpace)!==de,(u!==C||f!==C.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(l===void 0&&(l=new Zt(new pi(2,2),new Pi({name:"BackgroundMaterial",uniforms:Kn(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=C,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ie.getTransfer(C.colorSpace)!==de,C.matrixAutoUpdate===!0&&C.updateMatrix(),l.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||f!==C.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,u=C,f=C.version,d=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,v){S.getRGB(rl,Oc(s)),i.buffers.color.setClear(rl.r,rl.g,rl.b,v,o)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,v=1){a.set(S),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:b}}function Bg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(_,w,D,F,B){let U=!1,O=u(F,D,w);r!==O&&(r=O,l(r.object)),U=d(_,F,D,B),U&&g(_,F,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(_,w,D,F),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,w,D){let F=D.wireframe===!0,B=i[_.id];B===void 0&&(B={},i[_.id]=B);let U=B[w.id];U===void 0&&(U={},B[w.id]=U);let O=U[F];return O===void 0&&(O=f(c()),U[F]=O),O}function f(_){let w=[],D=[],F=[];for(let B=0;B<e;B++)w[B]=0,D[B]=0,F[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:F,object:_,attributes:{},index:null}}function d(_,w,D,F){let B=r.attributes,U=w.attributes,O=0,G=D.getAttributes();for(let z in G)if(G[z].location>=0){let st=B[z],pt=U[z];if(pt===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(pt=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(pt=_.instanceColor)),st===void 0||st.attribute!==pt||pt&&st.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==F}function g(_,w,D,F){let B={},U=w.attributes,O=0,G=D.getAttributes();for(let z in G)if(G[z].location>=0){let st=U[z];st===void 0&&(z==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),z==="instanceColor"&&_.instanceColor&&(st=_.instanceColor));let pt={};pt.attribute=st,st&&st.data&&(pt.data=st.data),B[z]=pt,O++}r.attributes=B,r.attributesNum=O,r.index=F}function x(){let _=r.newAttributes;for(let w=0,D=_.length;w<D;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){let D=r.newAttributes,F=r.enabledAttributes,B=r.attributeDivisors;D[_]=1,F[_]===0&&(s.enableVertexAttribArray(_),F[_]=1),B[_]!==w&&(s.vertexAttribDivisor(_,w),B[_]=w)}function b(){let _=r.newAttributes,w=r.enabledAttributes;for(let D=0,F=w.length;D<F;D++)w[D]!==_[D]&&(s.disableVertexAttribArray(D),w[D]=0)}function S(_,w,D,F,B,U,O){O===!0?s.vertexAttribIPointer(_,w,D,B,U):s.vertexAttribPointer(_,w,D,F,B,U)}function v(_,w,D,F){x();let B=F.attributes,U=D.getAttributes(),O=w.defaultAttributeValues;for(let G in U){let z=U[G];if(z.location>=0){let $=B[G];if($===void 0&&(G==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),G==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){let st=$.normalized,pt=$.itemSize,Pt=t.get($);if(Pt===void 0)continue;let zt=Pt.buffer,Qt=Pt.type,Yt=Pt.bytesPerElement,Z=Qt===s.INT||Qt===s.UNSIGNED_INT||$.gpuType===Sa;if($.isInterleavedBufferAttribute){let tt=$.data,mt=tt.stride,bt=$.offset;if(tt.isInstancedInterleavedBuffer){for(let vt=0;vt<z.locationSize;vt++)p(z.location+vt,tt.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let vt=0;vt<z.locationSize;vt++)m(z.location+vt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let vt=0;vt<z.locationSize;vt++)S(z.location+vt,pt/z.locationSize,Qt,st,mt*Yt,(bt+pt/z.locationSize*vt)*Yt,Z)}else{if($.isInstancedBufferAttribute){for(let tt=0;tt<z.locationSize;tt++)p(z.location+tt,$.meshPerAttribute);_.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let tt=0;tt<z.locationSize;tt++)m(z.location+tt);s.bindBuffer(s.ARRAY_BUFFER,zt);for(let tt=0;tt<z.locationSize;tt++)S(z.location+tt,pt/z.locationSize,Qt,st,pt*Yt,pt/z.locationSize*tt*Yt,Z)}}else if(O!==void 0){let st=O[G];if(st!==void 0)switch(st.length){case 2:s.vertexAttrib2fv(z.location,st);break;case 3:s.vertexAttrib3fv(z.location,st);break;case 4:s.vertexAttrib4fv(z.location,st);break;default:s.vertexAttrib1fv(z.location,st)}}}}b()}function C(){I();for(let _ in i){let w=i[_];for(let D in w){let F=w[D];for(let B in F)h(F[B].object),delete F[B];delete w[D]}delete i[_]}}function E(_){if(i[_.id]===void 0)return;let w=i[_.id];for(let D in w){let F=w[D];for(let B in F)h(F[B].object),delete F[B];delete w[D]}delete i[_.id]}function R(_){for(let w in i){let D=i[w];if(D[_.id]===void 0)continue;let F=D[_.id];for(let B in F)h(F[B].object),delete F[B];delete D[_.id]}}function I(){y(),o=!0,r!==n&&(r=n,l(r.object))}function y(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:I,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Og(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,i,1)}}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(R){return!(R!==Ke&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let I=R===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Ui&&i.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fi&&!I)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Hg(s){let t=this,e=null,i=0,n=!1,r=!1,o=new zi,a=new Ft,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):l();else{let b=r?0:i,S=b*4,v=p.clippingState||null;c.value=v,v=h(g,f,S,d);for(let C=0;C!==S;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,b=f.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,v=d;S!==x;++S,v+=4)o.copy(u[S]).applyMatrix4(b,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(s){let t=new WeakMap;function e(o,a){return a===va?o.mapping=Yn:a===Ma&&(o.mapping=Zn),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===Ma)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Go(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",n),e(l.texture,o.mapping)}else return null}}return o}function n(o){let a=o.target;a.removeEventListener("dispose",n);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}function Gg(s){let t=[],e=[],i=[],n=s,r=s-Gs+1+rd.length;for(let o=0;o<r;o++){let a=Math.pow(2,n);e.push(a);let c=1/a;o>s-Gs?c=rd[o-s+Gs-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,b=new Float32Array(x*g*d),S=new Float32Array(m*g*d),v=new Float32Array(p*g*d);for(let E=0;E<d;E++){let R=E%3*2/3-1,I=E>2?0:-1,y=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];b.set(y,x*g*E),S.set(f,m*g*E);let _=[E,E,E,E,E,E];v.set(_,p*g*E)}let C=new le;C.setAttribute("position",new fe(b,x)),C.setAttribute("uv",new fe(S,m)),C.setAttribute("faceIndex",new fe(v,p)),t.push(C),n>Gs&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ld(s,t,e){let i=new Gi(s,t,e);return i.texture.mapping=Nr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ol(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Wg(s,t,e){let i=new Float32Array(jn),n=new A(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:sh(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function cd(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sh(),fragmentShader:`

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
		`,blending:cn,depthTest:!1,depthWrite:!1})}function hd(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:cn,depthTest:!1,depthWrite:!1})}function sh(){return`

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
	`}function Xg(s){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===va||c===Ma,h=c===Yn||c===Zn;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ll(s)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&n(d)?(e===null&&(e=new ll(s)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function n(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function qg(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ws("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Yg(s,t,e,i){let n={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete n[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return n[f.id]===!0||(f.addEventListener("dispose",o),n[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],s.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let b=d.array;x=d.version;for(let S=0,v=b.length;S<v;S+=3){let C=b[S+0],E=b[S+1],R=b[S+2];f.push(C,E,E,R,R,C)}}else if(g!==void 0){let b=g.array;x=g.version;for(let S=0,v=b.length/3-1;S<v;S+=3){let C=S+0,E=S+1,R=S+2;f.push(C,E,E,R,R,C)}}else return;let m=new(Bc(f)?gr:mr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Zg(s,t,e){let i;function n(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){s.drawElements(i,d,r,f*o),e.update(d,i,1)}function l(f,d,g){g!==0&&(s.drawElementsInstanced(i,d,r,f*o,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*x[b];e.update(p,i,1)}}this.setMode=n,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Kg(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function $g(s,t,e){let i=new WeakMap,n=new ue;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let y=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let v=a.attributes.position.count*S,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),R=new pr(E,v,C,u);R.type=Fi,R.needsUpdate=!0;let I=S*4;for(let _=0;_<u;_++){let w=m[_],D=p[_],F=b[_],B=v*C*4*_;for(let U=0;U<w.count;U++){let O=U*I;d===!0&&(n.fromBufferAttribute(w,U),E[B+O+0]=n.x,E[B+O+1]=n.y,E[B+O+2]=n.z,E[B+O+3]=0),g===!0&&(n.fromBufferAttribute(D,U),E[B+O+4]=n.x,E[B+O+5]=n.y,E[B+O+6]=n.z,E[B+O+7]=0),x===!0&&(n.fromBufferAttribute(F,U),E[B+O+8]=n.x,E[B+O+9]=n.y,E[B+O+10]=n.z,E[B+O+11]=F.itemSize===4?n.w:1)}}f={count:u,texture:R,size:new ct(v,C)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Jg(s,t,e,i){let n=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(n.get(u)!==l&&(t.update(u),n.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),n.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),n.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;n.get(f)!==l&&(f.update(),n.set(f,l))}return u}function o(){n=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}function Xs(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=dd[n];if(r===void 0&&(r=new Float32Array(n),dd[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function hl(s,t){let e=fd[t];e===void 0&&(e=new Int32Array(t),fd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Qg(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function tx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function ex(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function ix(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;gd.set(i),s.uniformMatrix2fv(this.addr,!1,gd),Be(e,i)}}function nx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;md.set(i),s.uniformMatrix3fv(this.addr,!1,md),Be(e,i)}}function sx(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Ne(e,i))return;pd.set(i),s.uniformMatrix4fv(this.addr,!1,pd),Be(e,i)}}function rx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function ox(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function ax(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function lx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function cx(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function hx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function ux(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function dx(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function fx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(ud.compareFunction=Uc,r=ud):r=Cd,e.setTexture2D(t||r,n)}function px(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Id,n)}function mx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Ld,n)}function gx(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Pd,n)}function xx(s){switch(s){case 5126:return Qg;case 35664:return jg;case 35665:return tx;case 35666:return ex;case 35674:return ix;case 35675:return nx;case 35676:return sx;case 5124:case 35670:return rx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return lx;case 5125:return cx;case 36294:return hx;case 36295:return ux;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function yx(s,t){s.uniform1fv(this.addr,t)}function _x(s,t){let e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function vx(s,t){let e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function Mx(s,t){let e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function bx(s,t){let e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Sx(s,t){let e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ex(s,t){let e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Tx(s,t){s.uniform1iv(this.addr,t)}function wx(s,t){s.uniform2iv(this.addr,t)}function Ax(s,t){s.uniform3iv(this.addr,t)}function Rx(s,t){s.uniform4iv(this.addr,t)}function Cx(s,t){s.uniform1uiv(this.addr,t)}function Px(s,t){s.uniform2uiv(this.addr,t)}function Ix(s,t){s.uniform3uiv(this.addr,t)}function Lx(s,t){s.uniform4uiv(this.addr,t)}function Dx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2D(t[o]||Cd,r[o])}function Ux(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Id,r[o])}function Fx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTextureCube(t[o]||Ld,r[o])}function Nx(s,t,e){let i=this.cache,n=t.length,r=hl(e,n);Ne(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Pd,r[o])}function Bx(s){switch(s){case 5126:return yx;case 35664:return _x;case 35665:return vx;case 35666:return Mx;case 35674:return bx;case 35675:return Sx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return wx;case 35668:case 35672:return Ax;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Ux;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Nx}}function xd(s,t){s.seq.push(t),s.map[t.id]=t}function Ox(s,t,e){let i=s.name,n=i.length;for(Kc.lastIndex=0;;){let r=Kc.exec(i),o=Kc.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===n){xd(e,l===void 0?new $c(a,s,t):new Jc(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Qc(a),xd(e,u)),e=u}}}function yd(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}function kx(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function Vx(s){ie._getMatrix(_d,ie.workingColorSpace,s);let t=`mat3( ${_d.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(s)){case ur:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function vd(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kx(s.getShaderSource(t),a)}else return r}function Gx(s,t){let e=Vx(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wx(s,t){let e;switch(t){case Lu:e="Linear";break;case Du:e="Reinhard";break;case Uu:e="Cineon";break;case _a:e="ACESFilmic";break;case Nu:e="AgX";break;case Bu:e="Neutral";break;case Fu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Xx(){ie.getLuminanceCoefficients(al);let s=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vr).join(`
`)}function Yx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Vr(s){return s!==""}function Md(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function bd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function jc(s){return s.replace(Kx,Jx)}function Jx(s,t){let e=Kt[t];if(e===void 0){let i=$x.get(t);if(i!==void 0)e=Kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return jc(e)}function Sd(s){return s.replace(Qx,jx)}function jx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Ed(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function ty(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Mc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ua?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Yi&&(t="SHADOWMAP_TYPE_VSM"),t}function ey(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Yn:case Zn:t="ENVMAP_TYPE_CUBE";break;case Nr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function iy(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Zn:t="ENVMAP_MODE_REFRACTION";break}return t}function ny(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Pu:t="ENVMAP_BLENDING_MIX";break;case Iu:t="ENVMAP_BLENDING_ADD";break}return t}function sy(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ry(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=ty(e),l=ey(e),h=iy(e),u=ny(e),f=sy(e),d=qx(e),g=Yx(r),x=n.createProgram(),m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Vr).join(`
`),p.length>0&&(p+=`
`)):(m=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vr).join(`
`),p=[Ed(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hn?"#define TONE_MAPPING":"",e.toneMapping!==hn?Kt.tonemapping_pars_fragment:"",e.toneMapping!==hn?Wx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,Gx("linearToOutputTexel",e.outputColorSpace),Xx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Vr).join(`
`)),o=jc(o),o=Md(o,e),o=bd(o,e),a=jc(a),a=Md(a,e),a=bd(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=b+m+o,v=b+p+a,C=yd(n,n.VERTEX_SHADER,S),E=yd(n,n.FRAGMENT_SHADER,v);n.attachShader(x,C),n.attachShader(x,E),e.index0AttributeName!==void 0?n.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(x,0,"position"),n.linkProgram(x);function R(w){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(x)||"",F=n.getShaderInfoLog(C)||"",B=n.getShaderInfoLog(E)||"",U=D.trim(),O=F.trim(),G=B.trim(),z=!0,$=!0;if(n.getProgramParameter(x,n.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,x,C,E);else{let st=vd(n,C,"vertex"),pt=vd(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(x,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+st+`
`+pt)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||G==="")&&($=!1);$&&(w.diagnostics={runnable:z,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(C),n.deleteShader(E),I=new Ws(n,x),y=Zx(n,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=n.getProgramParameter(x,zx)),_},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}function ay(s,t,e,i,n,r,o){let a=new Rs,c=new th,l=new Set,h=[],u=n.logarithmicDepthBuffer,f=n.vertexTextures,d=n.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,_,w,D,F){let B=D.fog,U=F.geometry,O=y.isMeshStandardMaterial?D.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||O),z=G&&G.mapping===Nr?G.image.height:null,$=g[y.type];y.precision!==null&&(d=n.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let st=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,pt=st!==void 0?st.length:0,Pt=0;U.morphAttributes.position!==void 0&&(Pt=1),U.morphAttributes.normal!==void 0&&(Pt=2),U.morphAttributes.color!==void 0&&(Pt=3);let zt,Qt,Yt,Z;if($){let ae=Zi[$];zt=ae.vertexShader,Qt=ae.fragmentShader}else zt=y.vertexShader,Qt=y.fragmentShader,c.update(y),Yt=c.getVertexShaderID(y),Z=c.getFragmentShaderID(y);let tt=s.getRenderTarget(),mt=s.state.buffers.depth.getReversed(),bt=F.isInstancedMesh===!0,vt=F.isBatchedMesh===!0,Nt=!!y.map,oe=!!y.matcap,L=!!G,it=!!y.aoMap,Q=!!y.lightMap,J=!!y.bumpMap,K=!!y.normalMap,ut=!!y.displacementMap,nt=!!y.emissiveMap,dt=!!y.metalnessMap,kt=!!y.roughnessMap,Ht=y.anisotropy>0,P=y.clearcoat>0,M=y.dispersion>0,V=y.iridescence>0,q=y.sheen>0,et=y.transmission>0,Y=Ht&&!!y.anisotropyMap,Rt=P&&!!y.clearcoatMap,ht=P&&!!y.clearcoatNormalMap,Tt=P&&!!y.clearcoatRoughnessMap,wt=V&&!!y.iridescenceMap,rt=V&&!!y.iridescenceThicknessMap,_t=q&&!!y.sheenColorMap,Bt=q&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,xt=!!y.specularColorMap,qt=!!y.specularIntensityMap,N=et&&!!y.transmissionMap,lt=et&&!!y.thicknessMap,ft=!!y.gradientMap,St=!!y.alphaMap,ot=y.alphaTest>0,j=!!y.alphaHash,At=!!y.extensions,Vt=hn;y.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=s.toneMapping);let ye={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:zt,fragmentShader:Qt,defines:y.defines,customVertexShaderID:Yt,customFragmentShaderID:Z,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:vt,batchingColor:vt&&F._colorsTexture!==null,instancing:bt,instancingColor:bt&&F.instanceColor!==null,instancingMorph:bt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?s.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:zn,alphaToCoverage:!!y.alphaToCoverage,map:Nt,matcap:oe,envMap:L,envMapMode:L&&G.mapping,envMapCubeUVHeight:z,aoMap:it,lightMap:Q,bumpMap:J,normalMap:K,displacementMap:f&&ut,emissiveMap:nt,normalMapObjectSpace:K&&y.normalMapType===ku,normalMapTangentSpace:K&&y.normalMapType===Dc,metalnessMap:dt,roughnessMap:kt,anisotropy:Ht,anisotropyMap:Y,clearcoat:P,clearcoatMap:Rt,clearcoatNormalMap:ht,clearcoatRoughnessMap:Tt,dispersion:M,iridescence:V,iridescenceMap:wt,iridescenceThicknessMap:rt,sheen:q,sheenColorMap:_t,sheenRoughnessMap:Bt,specularMap:Ct,specularColorMap:xt,specularIntensityMap:qt,transmission:et,transmissionMap:N,thicknessMap:lt,gradientMap:ft,opaque:y.transparent===!1&&y.blending===Vi&&y.alphaToCoverage===!1,alphaMap:St,alphaTest:ot,alphaHash:j,combine:y.combine,mapUv:Nt&&x(y.map.channel),aoMapUv:it&&x(y.aoMap.channel),lightMapUv:Q&&x(y.lightMap.channel),bumpMapUv:J&&x(y.bumpMap.channel),normalMapUv:K&&x(y.normalMap.channel),displacementMapUv:ut&&x(y.displacementMap.channel),emissiveMapUv:nt&&x(y.emissiveMap.channel),metalnessMapUv:dt&&x(y.metalnessMap.channel),roughnessMapUv:kt&&x(y.roughnessMap.channel),anisotropyMapUv:Y&&x(y.anisotropyMap.channel),clearcoatMapUv:Rt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Tt&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Bt&&x(y.sheenRoughnessMap.channel),specularMapUv:Ct&&x(y.specularMap.channel),specularColorMapUv:xt&&x(y.specularColorMap.channel),specularIntensityMapUv:qt&&x(y.specularIntensityMap.channel),transmissionMapUv:N&&x(y.transmissionMap.channel),thicknessMapUv:lt&&x(y.thicknessMap.channel),alphaMapUv:St&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(K||Ht),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!U.attributes.uv&&(Nt||St),fog:!!B,useFog:y.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:F.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Pt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Nt&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===de,decodeVideoTextureEmissive:nt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===de,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===ni,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:At&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&y.extensions.multiDraw===!0||vt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function p(y){let _=[];if(y.shaderID?_.push(y.shaderID):(_.push(y.customVertexShaderID),_.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)_.push(w),_.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(b(_,y),S(_,y),_.push(s.outputColorSpace)),_.push(y.customProgramCacheKey),_.join()}function b(y,_){y.push(_.precision),y.push(_.outputColorSpace),y.push(_.envMapMode),y.push(_.envMapCubeUVHeight),y.push(_.mapUv),y.push(_.alphaMapUv),y.push(_.lightMapUv),y.push(_.aoMapUv),y.push(_.bumpMapUv),y.push(_.normalMapUv),y.push(_.displacementMapUv),y.push(_.emissiveMapUv),y.push(_.metalnessMapUv),y.push(_.roughnessMapUv),y.push(_.anisotropyMapUv),y.push(_.clearcoatMapUv),y.push(_.clearcoatNormalMapUv),y.push(_.clearcoatRoughnessMapUv),y.push(_.iridescenceMapUv),y.push(_.iridescenceThicknessMapUv),y.push(_.sheenColorMapUv),y.push(_.sheenRoughnessMapUv),y.push(_.specularMapUv),y.push(_.specularColorMapUv),y.push(_.specularIntensityMapUv),y.push(_.transmissionMapUv),y.push(_.thicknessMapUv),y.push(_.combine),y.push(_.fogExp2),y.push(_.sizeAttenuation),y.push(_.morphTargetsCount),y.push(_.morphAttributeCount),y.push(_.numDirLights),y.push(_.numPointLights),y.push(_.numSpotLights),y.push(_.numSpotLightMaps),y.push(_.numHemiLights),y.push(_.numRectAreaLights),y.push(_.numDirLightShadows),y.push(_.numPointLightShadows),y.push(_.numSpotLightShadows),y.push(_.numSpotLightShadowsWithMaps),y.push(_.numLightProbes),y.push(_.shadowMapType),y.push(_.toneMapping),y.push(_.numClippingPlanes),y.push(_.numClipIntersection),y.push(_.depthPacking)}function S(y,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),_.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),y.push(a.mask)}function v(y){let _=g[y.type],w;if(_){let D=Zi[_];w=Qu.clone(D.uniforms)}else w=y.uniforms;return w}function C(y,_){let w;for(let D=0,F=h.length;D<F;D++){let B=h[D];if(B.cacheKey===_){w=B,++w.usedTimes;break}}return w===void 0&&(w=new ry(s,_,y,r),h.push(w)),w}function E(y){if(--y.usedTimes===0){let _=h.indexOf(y);h[_]=h[h.length-1],h.pop(),y.destroy()}}function R(y){c.remove(y)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function ly(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function cy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function wd(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(u,f,d,g,x,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.push(p):d.transparent===!0?n.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?i.unshift(p):d.transparent===!0?n.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||cy),i.length>1&&i.sort(f||Td),n.length>1&&n.sort(f||Td)}function h(){for(let u=t,f=s.length;u<f;u++){let d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:a,unshift:c,finish:h,sort:l}}function hy(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new wd,s.set(i,[o])):n>=r.length?(o=new wd,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function uy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Lt};break;case"SpotLight":e={position:new A,direction:new A,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new A,halfWidth:new A,halfHeight:new A};break}return s[t.id]=e,e}}}function dy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}function py(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function my(s){let t=new uy,e=dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new A);let n=new A,r=new Wt,o=new Wt;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,b=0,S=0,v=0,C=0,E=0,R=0;l.sort(py);for(let y=0,_=l.length;y<_;y++){let w=l[y],D=w.color,F=w.intensity,B=w.distance,U=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=D.r*F,u+=D.g*F,f+=D.b*F;else if(w.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(w.sh.coefficients[O],F);R++}else if(w.isDirectionalLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let G=w.shadow,z=e.get(w);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=U,i.directionalShadowMatrix[d]=w.shadow.matrix,b++}i.directional[d]=O,d++}else if(w.isSpotLight){let O=t.get(w);O.position.setFromMatrixPosition(w.matrixWorld),O.color.copy(D).multiplyScalar(F),O.distance=B,O.coneCos=Math.cos(w.angle),O.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),O.decay=w.decay,i.spot[x]=O;let G=w.shadow;if(w.map&&(i.spotLightMap[C]=w.map,C++,G.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[x]=G.matrix,w.castShadow){let z=e.get(w);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,i.spotShadow[x]=z,i.spotShadowMap[x]=U,v++}x++}else if(w.isRectAreaLight){let O=t.get(w);O.color.copy(D).multiplyScalar(F),O.halfWidth.set(w.width*.5,0,0),O.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=O,m++}else if(w.isPointLight){let O=t.get(w);if(O.color.copy(w.color).multiplyScalar(w.intensity),O.distance=w.distance,O.decay=w.decay,w.castShadow){let G=w.shadow,z=e.get(w);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=w.shadow.matrix,S++}i.point[g]=O,g++}else if(w.isHemisphereLight){let O=t.get(w);O.skyColor.copy(w.color).multiplyScalar(F),O.groundColor.copy(w.groundColor).multiplyScalar(F),i.hemi[p]=O,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=gt.LTC_FLOAT_1,i.rectAreaLTC2=gt.LTC_FLOAT_2):(i.rectAreaLTC1=gt.LTC_HALF_1,i.rectAreaLTC2=gt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.directionalLength!==d||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==b||I.numPointShadows!==S||I.numSpotShadows!==v||I.numSpotMaps!==C||I.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=v+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,I.directionalLength=d,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=b,I.numPointShadows=S,I.numSpotShadows=v,I.numSpotMaps=C,I.numLightProbes=R,i.version=fy++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let S=l[p];if(S.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),u++}else if(S.isSpotLight){let v=i.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(S.matrixWorld),n.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(n),v.direction.transformDirection(m),d++}else if(S.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let v=i.point[f];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function Ad(s){let t=new my(s),e=[],i=[];function n(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gy(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Ad(s),t.set(n,[a])):r>=o.length?(a=new Ad(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}function _y(s,t,e){let i=new Ls,n=new ct,r=new ct,o=new ue,a=new Qo({depthPacking:Hu}),c=new jo,l={},h=e.maxTextureSize,u={[on]:ni,[ni]:on,[ke]:ke},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:xy,fragmentShader:yy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new le;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Zt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mc;let p=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let y=s.getRenderTarget(),_=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),D=s.state;D.setBlending(cn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let F=p!==Yi&&this.type===Yi,B=p===Yi&&this.type!==Yi;for(let U=0,O=E.length;U<O;U++){let G=E[U],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;n.copy(z.mapSize);let $=z.getFrameExtents();if(n.multiply($),r.copy(z.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/$.x),n.x=r.x*$.x,z.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/$.y),n.y=r.y*$.y,z.mapSize.y=r.y)),z.map===null||F===!0||B===!0){let pt=this.type!==Yi?{minFilter:oi,magFilter:oi}:{};z.map!==null&&z.map.dispose(),z.map=new Gi(n.x,n.y,pt),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let st=z.getViewportCount();for(let pt=0;pt<st;pt++){let Pt=z.getViewport(pt);o.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),D.viewport(o),z.updateMatrices(G,pt),i=z.getFrustum(),v(R,I,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===Yi&&b(z,I),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(y,_,w)};function b(E,R){let I=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Gi(n.x,n.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(R,null,I,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(R,null,I,d,x,null)}function S(E,R,I,y){let _=null,w=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)_=w;else if(_=I.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let D=_.uuid,F=R.uuid,B=l[D];B===void 0&&(B={},l[D]=B);let U=B[F];U===void 0&&(U=_.clone(),B[F]=U,R.addEventListener("dispose",C)),_=U}if(_.visible=R.visible,_.wireframe=R.wireframe,y===Yi?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let D=s.properties.get(_);D.light=I}return _}function v(E,R,I,y,_){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&_===Yi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let F=t.update(E),B=E.material;if(Array.isArray(B)){let U=F.groups;for(let O=0,G=U.length;O<G;O++){let z=U[O],$=B[z.materialIndex];if($&&$.visible){let st=S(E,$,y,_);E.onBeforeShadow(s,E,R,I,F,st,z),s.renderBufferDirect(I,null,F,st,E,z),E.onAfterShadow(s,E,R,I,F,st,z)}}}else if(B.visible){let U=S(E,B,y,_);E.onBeforeShadow(s,E,R,I,F,U,null),s.renderBufferDirect(I,null,F,U,E,null),E.onAfterShadow(s,E,R,I,F,U,null)}}let D=E.children;for(let F=0,B=D.length;F<B;F++)v(D[F],R,I,y,_)}function C(E){E.target.removeEventListener("dispose",C);for(let I in l){let y=l[I],_=E.target.uuid;_ in y&&(y[_].dispose(),delete y[_])}}}function My(s,t){function e(){let N=!1,lt=new ue,ft=null,St=new ue(0,0,0,0);return{setMask:function(ot){ft!==ot&&!N&&(s.colorMask(ot,ot,ot,ot),ft=ot)},setLocked:function(ot){N=ot},setClear:function(ot,j,At,Vt,ye){ye===!0&&(ot*=Vt,j*=Vt,At*=Vt),lt.set(ot,j,At,Vt),St.equals(lt)===!1&&(s.clearColor(ot,j,At,Vt),St.copy(lt))},reset:function(){N=!1,ft=null,St.set(-1,0,0,0)}}}function i(){let N=!1,lt=!1,ft=null,St=null,ot=null;return{setReversed:function(j){if(lt!==j){let At=t.get("EXT_clip_control");j?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),lt=j;let Vt=ot;ot=null,this.setClear(Vt)}},getReversed:function(){return lt},setTest:function(j){j?tt(s.DEPTH_TEST):mt(s.DEPTH_TEST)},setMask:function(j){ft!==j&&!N&&(s.depthMask(j),ft=j)},setFunc:function(j){if(lt&&(j=vy[j]),St!==j){switch(j){case da:s.depthFunc(s.NEVER);break;case fa:s.depthFunc(s.ALWAYS);break;case pa:s.depthFunc(s.LESS);break;case On:s.depthFunc(s.LEQUAL);break;case ma:s.depthFunc(s.EQUAL);break;case ga:s.depthFunc(s.GEQUAL);break;case xa:s.depthFunc(s.GREATER);break;case ya:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}St=j}},setLocked:function(j){N=j},setClear:function(j){ot!==j&&(lt&&(j=1-j),s.clearDepth(j),ot=j)},reset:function(){N=!1,ft=null,St=null,ot=null,lt=!1}}}function n(){let N=!1,lt=null,ft=null,St=null,ot=null,j=null,At=null,Vt=null,ye=null;return{setTest:function(ae){N||(ae?tt(s.STENCIL_TEST):mt(s.STENCIL_TEST))},setMask:function(ae){lt!==ae&&!N&&(s.stencilMask(ae),lt=ae)},setFunc:function(ae,Qi,Oi){(ft!==ae||St!==Qi||ot!==Oi)&&(s.stencilFunc(ae,Qi,Oi),ft=ae,St=Qi,ot=Oi)},setOp:function(ae,Qi,Oi){(j!==ae||At!==Qi||Vt!==Oi)&&(s.stencilOp(ae,Qi,Oi),j=ae,At=Qi,Vt=Oi)},setLocked:function(ae){N=ae},setClear:function(ae){ye!==ae&&(s.clearStencil(ae),ye=ae)},reset:function(){N=!1,lt=null,ft=null,St=null,ot=null,j=null,At=null,Vt=null,ye=null}}}let r=new e,o=new i,a=new n,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,C=null,E=null,R=new Lt(0,0,0),I=0,y=!1,_=null,w=null,D=null,F=null,B=null,U=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,z=s.getParameter(s.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=G>=2);let $=null,st={},pt=s.getParameter(s.SCISSOR_BOX),Pt=s.getParameter(s.VIEWPORT),zt=new ue().fromArray(pt),Qt=new ue().fromArray(Pt);function Yt(N,lt,ft,St){let ot=new Uint8Array(4),j=s.createTexture();s.bindTexture(N,j),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<ft;At++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,St,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(lt+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return j}let Z={};Z[s.TEXTURE_2D]=Yt(s.TEXTURE_2D,s.TEXTURE_2D,1),Z[s.TEXTURE_CUBE_MAP]=Yt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[s.TEXTURE_2D_ARRAY]=Yt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Z[s.TEXTURE_3D]=Yt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(s.DEPTH_TEST),o.setFunc(On),J(!1),K(vc),tt(s.CULL_FACE),it(cn);function tt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function mt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function bt(N,lt){return u[N]!==lt?(s.bindFramebuffer(N,lt),u[N]=lt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function vt(N,lt){let ft=d,St=!1;if(N){ft=f.get(lt),ft===void 0&&(ft=[],f.set(lt,ft));let ot=N.textures;if(ft.length!==ot.length||ft[0]!==s.COLOR_ATTACHMENT0){for(let j=0,At=ot.length;j<At;j++)ft[j]=s.COLOR_ATTACHMENT0+j;ft.length=ot.length,St=!0}}else ft[0]!==s.BACK&&(ft[0]=s.BACK,St=!0);St&&s.drawBuffers(ft)}function Nt(N){return g!==N?(s.useProgram(N),g=N,!0):!1}let oe={[Mn]:s.FUNC_ADD,[fu]:s.FUNC_SUBTRACT,[pu]:s.FUNC_REVERSE_SUBTRACT};oe[mu]=s.MIN,oe[gu]=s.MAX;let L={[xu]:s.ZERO,[yu]:s.ONE,[_u]:s.SRC_COLOR,[Uo]:s.SRC_ALPHA,[Tu]:s.SRC_ALPHA_SATURATE,[Su]:s.DST_COLOR,[Mu]:s.DST_ALPHA,[vu]:s.ONE_MINUS_SRC_COLOR,[Fo]:s.ONE_MINUS_SRC_ALPHA,[Eu]:s.ONE_MINUS_DST_COLOR,[bu]:s.ONE_MINUS_DST_ALPHA,[wu]:s.CONSTANT_COLOR,[Au]:s.ONE_MINUS_CONSTANT_COLOR,[Ru]:s.CONSTANT_ALPHA,[Cu]:s.ONE_MINUS_CONSTANT_ALPHA};function it(N,lt,ft,St,ot,j,At,Vt,ye,ae){if(N===cn){x===!0&&(mt(s.BLEND),x=!1);return}if(x===!1&&(tt(s.BLEND),x=!0),N!==du){if(N!==m||ae!==y){if((p!==Mn||v!==Mn)&&(s.blendEquation(s.FUNC_ADD),p=Mn,v=Mn),ae)switch(N){case Vi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFunc(s.ONE,s.ONE);break;case bc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Sc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Vi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case bc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Sc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}b=null,S=null,C=null,E=null,R.set(0,0,0),I=0,m=N,y=ae}return}ot=ot||lt,j=j||ft,At=At||St,(lt!==p||ot!==v)&&(s.blendEquationSeparate(oe[lt],oe[ot]),p=lt,v=ot),(ft!==b||St!==S||j!==C||At!==E)&&(s.blendFuncSeparate(L[ft],L[St],L[j],L[At]),b=ft,S=St,C=j,E=At),(Vt.equals(R)===!1||ye!==I)&&(s.blendColor(Vt.r,Vt.g,Vt.b,ye),R.copy(Vt),I=ye),m=N,y=!1}function Q(N,lt){N.side===ke?mt(s.CULL_FACE):tt(s.CULL_FACE);let ft=N.side===ni;lt&&(ft=!ft),J(ft),N.blending===Vi&&N.transparent===!1?it(cn):it(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let St=N.stencilWrite;a.setTest(St),St&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),nt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(s.SAMPLE_ALPHA_TO_COVERAGE):mt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(N){_!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),_=N)}function K(N){N!==hu?(tt(s.CULL_FACE),N!==w&&(N===vc?s.cullFace(s.BACK):N===uu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):mt(s.CULL_FACE),w=N}function ut(N){N!==D&&(O&&s.lineWidth(N),D=N)}function nt(N,lt,ft){N?(tt(s.POLYGON_OFFSET_FILL),(F!==lt||B!==ft)&&(s.polygonOffset(lt,ft),F=lt,B=ft)):mt(s.POLYGON_OFFSET_FILL)}function dt(N){N?tt(s.SCISSOR_TEST):mt(s.SCISSOR_TEST)}function kt(N){N===void 0&&(N=s.TEXTURE0+U-1),$!==N&&(s.activeTexture(N),$=N)}function Ht(N,lt,ft){ft===void 0&&($===null?ft=s.TEXTURE0+U-1:ft=$);let St=st[ft];St===void 0&&(St={type:void 0,texture:void 0},st[ft]=St),(St.type!==N||St.texture!==lt)&&($!==ft&&(s.activeTexture(ft),$=ft),s.bindTexture(N,lt||Z[N]),St.type=N,St.texture=lt)}function P(){let N=st[$];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{s.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{s.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function q(){try{s.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function et(){try{s.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{s.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(){try{s.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Tt(){try{s.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function wt(){try{s.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{s.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(N){zt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),zt.copy(N))}function Bt(N){Qt.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),Qt.copy(N))}function Ct(N,lt){let ft=l.get(lt);ft===void 0&&(ft=new WeakMap,l.set(lt,ft));let St=ft.get(N);St===void 0&&(St=s.getUniformBlockIndex(lt,N.name),ft.set(N,St))}function xt(N,lt){let St=l.get(lt).get(N);c.get(lt)!==St&&(s.uniformBlockBinding(lt,St,N.__bindingPointIndex),c.set(lt,St))}function qt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},$=null,st={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,b=null,S=null,v=null,C=null,E=null,R=new Lt(0,0,0),I=0,y=!1,_=null,w=null,D=null,F=null,B=null,zt.set(0,0,s.canvas.width,s.canvas.height),Qt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:mt,bindFramebuffer:bt,drawBuffers:vt,useProgram:Nt,setBlending:it,setMaterial:Q,setFlipSided:J,setCullFace:K,setLineWidth:ut,setPolygonOffset:nt,setScissorTest:dt,activeTexture:kt,bindTexture:Ht,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:V,texImage2D:wt,texImage3D:rt,updateUBOMapping:Ct,uniformBlockBinding:xt,texStorage2D:ht,texStorage3D:Tt,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:Rt,scissor:_t,viewport:Bt,reset:qt}}function by(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return d?new OffscreenCanvas(P,M):fr("canvas")}function x(P,M,V){let q=1,et=Ht(P);if((et.width>V||et.height>V)&&(q=V/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Y=Math.floor(q*et.width),Rt=Math.floor(q*et.height);u===void 0&&(u=g(Y,Rt));let ht=M?g(Y,Rt):u;return ht.width=Y,ht.height=Rt,ht.getContext("2d").drawImage(P,0,0,Y,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Rt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(P,M,V,q,et=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Y=M;if(M===s.RED&&(V===s.FLOAT&&(Y=s.R32F),V===s.HALF_FLOAT&&(Y=s.R16F),V===s.UNSIGNED_BYTE&&(Y=s.R8)),M===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.R8UI),V===s.UNSIGNED_SHORT&&(Y=s.R16UI),V===s.UNSIGNED_INT&&(Y=s.R32UI),V===s.BYTE&&(Y=s.R8I),V===s.SHORT&&(Y=s.R16I),V===s.INT&&(Y=s.R32I)),M===s.RG&&(V===s.FLOAT&&(Y=s.RG32F),V===s.HALF_FLOAT&&(Y=s.RG16F),V===s.UNSIGNED_BYTE&&(Y=s.RG8)),M===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RG8UI),V===s.UNSIGNED_SHORT&&(Y=s.RG16UI),V===s.UNSIGNED_INT&&(Y=s.RG32UI),V===s.BYTE&&(Y=s.RG8I),V===s.SHORT&&(Y=s.RG16I),V===s.INT&&(Y=s.RG32I)),M===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),V===s.UNSIGNED_INT&&(Y=s.RGB32UI),V===s.BYTE&&(Y=s.RGB8I),V===s.SHORT&&(Y=s.RGB16I),V===s.INT&&(Y=s.RGB32I)),M===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),V===s.UNSIGNED_INT&&(Y=s.RGBA32UI),V===s.BYTE&&(Y=s.RGBA8I),V===s.SHORT&&(Y=s.RGBA16I),V===s.INT&&(Y=s.RGBA32I)),M===s.RGB&&(V===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),M===s.RGBA){let Rt=et?ur:ie.getTransfer(q);V===s.FLOAT&&(Y=s.RGBA32F),V===s.HALF_FLOAT&&(Y=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Y=Rt===de?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(P,M){let V;return P?M===null||M===An||M===Hs?V=s.DEPTH24_STENCIL8:M===Fi?V=s.DEPTH32F_STENCIL8:M===Os&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===An||M===Hs?V=s.DEPTH_COMPONENT24:M===Fi?V=s.DEPTH_COMPONENT32F:M===Os&&(V=s.DEPTH_COMPONENT16),V}function C(P,M){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==oi&&P.minFilter!==Xe?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function E(P){let M=P.target;M.removeEventListener("dispose",E),I(M),M.isVideoTexture&&h.delete(M)}function R(P){let M=P.target;M.removeEventListener("dispose",R),_(M)}function I(P){let M=i.get(P);if(M.__webglInit===void 0)return;let V=P.source,q=f.get(V);if(q){let et=q[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(P),Object.keys(q).length===0&&f.delete(V)}i.remove(P)}function y(P){let M=i.get(P);s.deleteTexture(M.__webglTexture);let V=P.source,q=f.get(V);delete q[M.__cacheKey],o.memory.textures--}function _(P){let M=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let et=0;et<M.__webglFramebuffer[q].length;et++)s.deleteFramebuffer(M.__webglFramebuffer[q][et]);else s.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)s.deleteFramebuffer(M.__webglFramebuffer[q]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let V=P.textures;for(let q=0,et=V.length;q<et;q++){let Y=i.get(V[q]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(V[q])}i.remove(P)}let w=0;function D(){w=0}function F(){let P=w;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),w+=1,P}function B(P){let M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function U(P,M){let V=i.get(P);if(P.isVideoTexture&&dt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&V.__version!==P.version){let q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(V,P,M);return}}else P.isExternalTexture&&(V.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+M)}function O(P,M){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Z(V,P,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+M)}function G(P,M){let V=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){Z(V,P,M);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+M)}function z(P,M){let V=i.get(P);if(P.version>0&&V.__version!==P.version){tt(V,P,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+M)}let $={[Ss]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[No]:s.MIRRORED_REPEAT},st={[oi]:s.NEAREST,[Ou]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[Xe]:s.LINEAR,[ba]:s.LINEAR_MIPMAP_NEAREST,[Mi]:s.LINEAR_MIPMAP_LINEAR},pt={[Vu]:s.NEVER,[Zu]:s.ALWAYS,[Gu]:s.LESS,[Uc]:s.LEQUAL,[Wu]:s.EQUAL,[Yu]:s.GEQUAL,[Xu]:s.GREATER,[qu]:s.NOTEQUAL};function Pt(P,M){if(M.type===Fi&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Xe||M.magFilter===ba||M.magFilter===Br||M.magFilter===Mi||M.minFilter===Xe||M.minFilter===ba||M.minFilter===Br||M.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,$[M.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,$[M.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,$[M.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,st[M.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,st[M.minFilter]),M.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,pt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===oi||M.minFilter!==Br&&M.minFilter!==Mi||M.type===Fi&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function zt(P,M){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",E));let q=M.source,et=f.get(q);et===void 0&&(et={},f.set(q,et));let Y=B(M);if(Y!==P.__cacheKey){et[Y]===void 0&&(et[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),et[Y].usedTimes++;let Rt=et[P.__cacheKey];Rt!==void 0&&(et[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(M)),P.__cacheKey=Y,P.__webglTexture=et[Y].texture}return V}function Qt(P,M,V){return Math.floor(Math.floor(P/V)/M)}function Yt(P,M,V,q){let Y=P.updateRanges;if(Y.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,M.width,M.height,V,q,M.data);else{Y.sort((rt,_t)=>rt.start-_t.start);let Rt=0;for(let rt=1;rt<Y.length;rt++){let _t=Y[Rt],Bt=Y[rt],Ct=_t.start+_t.count,xt=Qt(Bt.start,M.width,4),qt=Qt(_t.start,M.width,4);Bt.start<=Ct+1&&xt===qt&&Qt(Bt.start+Bt.count-1,M.width,4)===xt?_t.count=Math.max(_t.count,Bt.start+Bt.count-_t.start):(++Rt,Y[Rt]=Bt)}Y.length=Rt+1;let ht=s.getParameter(s.UNPACK_ROW_LENGTH),Tt=s.getParameter(s.UNPACK_SKIP_PIXELS),wt=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,M.width);for(let rt=0,_t=Y.length;rt<_t;rt++){let Bt=Y[rt],Ct=Math.floor(Bt.start/4),xt=Math.ceil(Bt.count/4),qt=Ct%M.width,N=Math.floor(Ct/M.width),lt=xt,ft=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,qt),s.pixelStorei(s.UNPACK_SKIP_ROWS,N),e.texSubImage2D(s.TEXTURE_2D,0,qt,N,lt,ft,V,q,M.data)}P.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,ht),s.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),s.pixelStorei(s.UNPACK_SKIP_ROWS,wt)}}function Z(P,M,V){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);let et=zt(P,M),Y=M.source;e.bindTexture(q,P.__webglTexture,s.TEXTURE0+V);let Rt=i.get(Y);if(Y.version!==Rt.__version||et===!0){e.activeTexture(s.TEXTURE0+V);let ht=ie.getPrimaries(ie.workingColorSpace),Tt=M.colorSpace===un?null:ie.getPrimaries(M.colorSpace),wt=M.colorSpace===un||ht===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let rt=x(M.image,!1,n.maxTextureSize);rt=kt(M,rt);let _t=r.convert(M.format,M.colorSpace),Bt=r.convert(M.type),Ct=S(M.internalFormat,_t,Bt,M.colorSpace,M.isVideoTexture);Pt(q,M);let xt,qt=M.mipmaps,N=M.isVideoTexture!==!0,lt=Rt.__version===void 0||et===!0,ft=Y.dataReady,St=C(M,rt);if(M.isDepthTexture)Ct=v(M.format===ks,M.type),lt&&(N?e.texStorage2D(s.TEXTURE_2D,1,Ct,rt.width,rt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,_t,Bt,null));else if(M.isDataTexture)if(qt.length>0){N&&lt&&e.texStorage2D(s.TEXTURE_2D,St,Ct,qt[0].width,qt[0].height);for(let ot=0,j=qt.length;ot<j;ot++)xt=qt[ot],N?ft&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(s.TEXTURE_2D,ot,Ct,xt.width,xt.height,0,_t,Bt,xt.data);M.generateMipmaps=!1}else N?(lt&&e.texStorage2D(s.TEXTURE_2D,St,Ct,rt.width,rt.height),ft&&Yt(M,rt,_t,Bt)):e.texImage2D(s.TEXTURE_2D,0,Ct,rt.width,rt.height,0,_t,Bt,rt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,qt[0].width,qt[0].height,rt.depth);for(let ot=0,j=qt.length;ot<j;ot++)if(xt=qt[ot],M.format!==Ke)if(_t!==null)if(N){if(ft)if(M.layerUpdates.size>0){let At=Vc(xt.width,xt.height,M.format,M.type);for(let Vt of M.layerUpdates){let ye=xt.data.subarray(Vt*At/xt.data.BYTES_PER_ELEMENT,(Vt+1)*At/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,Vt,xt.width,xt.height,1,_t,ye)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,_t,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,Ct,xt.width,xt.height,rt.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?ft&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,xt.width,xt.height,rt.depth,_t,Bt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,Ct,xt.width,xt.height,rt.depth,0,_t,Bt,xt.data)}else{N&&lt&&e.texStorage2D(s.TEXTURE_2D,St,Ct,qt[0].width,qt[0].height);for(let ot=0,j=qt.length;ot<j;ot++)xt=qt[ot],M.format!==Ke?_t!==null?N?ft&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,Ct,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?ft&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,xt.width,xt.height,_t,Bt,xt.data):e.texImage2D(s.TEXTURE_2D,ot,Ct,xt.width,xt.height,0,_t,Bt,xt.data)}else if(M.isDataArrayTexture)if(N){if(lt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,St,Ct,rt.width,rt.height,rt.depth),ft)if(M.layerUpdates.size>0){let ot=Vc(rt.width,rt.height,M.format,M.type);for(let j of M.layerUpdates){let At=rt.data.subarray(j*ot/rt.data.BYTES_PER_ELEMENT,(j+1)*ot/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,j,rt.width,rt.height,1,_t,Bt,At)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,_t,Bt,rt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,rt.width,rt.height,rt.depth,0,_t,Bt,rt.data);else if(M.isData3DTexture)N?(lt&&e.texStorage3D(s.TEXTURE_3D,St,Ct,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,_t,Bt,rt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,rt.width,rt.height,rt.depth,0,_t,Bt,rt.data);else if(M.isFramebufferTexture){if(lt)if(N)e.texStorage2D(s.TEXTURE_2D,St,Ct,rt.width,rt.height);else{let ot=rt.width,j=rt.height;for(let At=0;At<St;At++)e.texImage2D(s.TEXTURE_2D,At,Ct,ot,j,0,_t,Bt,null),ot>>=1,j>>=1}}else if(qt.length>0){if(N&&lt){let ot=Ht(qt[0]);e.texStorage2D(s.TEXTURE_2D,St,Ct,ot.width,ot.height)}for(let ot=0,j=qt.length;ot<j;ot++)xt=qt[ot],N?ft&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,_t,Bt,xt):e.texImage2D(s.TEXTURE_2D,ot,Ct,_t,Bt,xt);M.generateMipmaps=!1}else if(N){if(lt){let ot=Ht(rt);e.texStorage2D(s.TEXTURE_2D,St,Ct,ot.width,ot.height)}ft&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Bt,rt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,_t,Bt,rt);m(M)&&p(q),Rt.__version=Y.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function tt(P,M,V){if(M.image.length!==6)return;let q=zt(P,M),et=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+V);let Y=i.get(et);if(et.version!==Y.__version||q===!0){e.activeTexture(s.TEXTURE0+V);let Rt=ie.getPrimaries(ie.workingColorSpace),ht=M.colorSpace===un?null:ie.getPrimaries(M.colorSpace),Tt=M.colorSpace===un||Rt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);let wt=M.isCompressedTexture||M.image[0].isCompressedTexture,rt=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++)!wt&&!rt?_t[j]=x(M.image[j],!0,n.maxCubemapSize):_t[j]=rt?M.image[j].image:M.image[j],_t[j]=kt(M,_t[j]);let Bt=_t[0],Ct=r.convert(M.format,M.colorSpace),xt=r.convert(M.type),qt=S(M.internalFormat,Ct,xt,M.colorSpace),N=M.isVideoTexture!==!0,lt=Y.__version===void 0||q===!0,ft=et.dataReady,St=C(M,Bt);Pt(s.TEXTURE_CUBE_MAP,M);let ot;if(wt){N&&lt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,St,qt,Bt.width,Bt.height);for(let j=0;j<6;j++){ot=_t[j].mipmaps;for(let At=0;At<ot.length;At++){let Vt=ot[At];M.format!==Ke?Ct!==null?N?ft&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Vt.width,Vt.height,Ct,Vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,0,0,Vt.width,Vt.height,Ct,xt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At,qt,Vt.width,Vt.height,0,Ct,xt,Vt.data)}}}else{if(ot=M.mipmaps,N&&lt){ot.length>0&&St++;let j=Ht(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,St,qt,j.width,j.height)}for(let j=0;j<6;j++)if(rt){N?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,Ct,xt,_t[j].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,_t[j].width,_t[j].height,0,Ct,xt,_t[j].data);for(let At=0;At<ot.length;At++){let ye=ot[At].image[j].image;N?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,ye.width,ye.height,Ct,xt,ye.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,qt,ye.width,ye.height,0,Ct,xt,ye.data)}}else{N?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Ct,xt,_t[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,qt,Ct,xt,_t[j]);for(let At=0;At<ot.length;At++){let Vt=ot[At];N?ft&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,0,0,Ct,xt,Vt.image[j]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+j,At+1,qt,Ct,xt,Vt.image[j])}}}m(M)&&p(s.TEXTURE_CUBE_MAP),Y.__version=et.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function mt(P,M,V,q,et,Y){let Rt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),Tt=S(V.internalFormat,Rt,ht,V.colorSpace),wt=i.get(M),rt=i.get(V);if(rt.__renderTarget=M,!wt.__hasExternalTextures){let _t=Math.max(1,M.width>>Y),Bt=Math.max(1,M.height>>Y);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,Tt,_t,Bt,M.depth,0,Rt,ht,null):e.texImage2D(et,Y,Tt,_t,Bt,0,Rt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),nt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,et,rt.__webglTexture,0,ut(M)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,et,rt.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(P,M,V){if(s.bindRenderbuffer(s.RENDERBUFFER,P),M.depthBuffer){let q=M.depthTexture,et=q&&q.isDepthTexture?q.type:null,Y=v(M.stencilBuffer,et),Rt=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=ut(M);nt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Y,M.width,M.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Y,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Y,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,P)}else{let q=M.textures;for(let et=0;et<q.length;et++){let Y=q[et],Rt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),Tt=S(Y.internalFormat,Rt,ht,Y.colorSpace),wt=ut(M);V&&nt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,Tt,M.width,M.height):nt(M)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,Tt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function vt(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=i.get(M.depthTexture);q.__renderTarget=M,(!q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),U(M.depthTexture,0);let et=q.__webglTexture,Y=ut(M);if(M.depthTexture.format===Es)nt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,et,0);else if(M.depthTexture.format===ks)nt(M)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Nt(P){let M=i.get(P),V=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){let q=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),q){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=q}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let q=P.texture.mipmaps;q&&q.length>0?vt(M.__webglFramebuffer[0],P):vt(M.__webglFramebuffer,P)}else if(V){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]===void 0)M.__webglDepthbuffer[q]=s.createRenderbuffer(),bt(M.__webglDepthbuffer[q],P,!1);else{let et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Y)}}else{let q=P.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),bt(M.__webglDepthbuffer,P,!1);else{let et=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,Y)}}e.bindFramebuffer(s.FRAMEBUFFER,null)}function oe(P,M,V){let q=i.get(P);M!==void 0&&mt(q.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Nt(P)}function L(P){let M=P.texture,V=i.get(P),q=i.get(M);P.addEventListener("dispose",R);let et=P.textures,Y=P.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let Tt=0;Tt<M.mipmaps.length;Tt++)V.__webglFramebuffer[ht][Tt]=s.createFramebuffer()}else V.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<M.mipmaps.length;ht++)V.__webglFramebuffer[ht]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let ht=0,Tt=et.length;ht<Tt;ht++){let wt=i.get(et[ht]);wt.__webglTexture===void 0&&(wt.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&nt(P)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<et.length;ht++){let Tt=et[ht];V.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);let wt=r.convert(Tt.format,Tt.colorSpace),rt=r.convert(Tt.type),_t=S(Tt.internalFormat,wt,rt,Tt.colorSpace,P.isXRRenderTarget===!0),Bt=ut(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Bt,_t,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),bt(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Pt(s.TEXTURE_CUBE_MAP,M);for(let ht=0;ht<6;ht++)if(M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)mt(V.__webglFramebuffer[ht][Tt],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Tt);else mt(V.__webglFramebuffer[ht],P,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let ht=0,Tt=et.length;ht<Tt;ht++){let wt=et[ht],rt=i.get(wt),_t=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(_t=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(_t,rt.__webglTexture),Pt(_t,wt),mt(V.__webglFramebuffer,P,wt,s.COLOR_ATTACHMENT0+ht,_t,0),m(wt)&&p(_t)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,q.__webglTexture),Pt(ht,M),M.mipmaps&&M.mipmaps.length>0)for(let Tt=0;Tt<M.mipmaps.length;Tt++)mt(V.__webglFramebuffer[Tt],P,M,s.COLOR_ATTACHMENT0,ht,Tt);else mt(V.__webglFramebuffer,P,M,s.COLOR_ATTACHMENT0,ht,0);m(M)&&p(ht),e.unbindTexture()}P.depthBuffer&&Nt(P)}function it(P){let M=P.textures;for(let V=0,q=M.length;V<q;V++){let et=M[V];if(m(et)){let Y=b(P),Rt=i.get(et).__webglTexture;e.bindTexture(Y,Rt),p(Y),e.unbindTexture()}}}let Q=[],J=[];function K(P){if(P.samples>0){if(nt(P)===!1){let M=P.textures,V=P.width,q=P.height,et=s.COLOR_BUFFER_BIT,Y=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(P),ht=M.length>1;if(ht)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer);let Tt=P.texture.mipmaps;Tt&&Tt.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let rt=i.get(M[wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,rt,0)}s.blitFramebuffer(0,0,V,q,0,0,V,q,et,s.NEAREST),c===!0&&(Q.length=0,J.length=0,Q.push(s.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Q.push(Y),J.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,J)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[wt]);let rt=i.get(M[wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,rt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){let M=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function ut(P){return Math.min(n.maxSamples,P.samples)}function nt(P){let M=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function dt(P){let M=o.render.frame;h.get(P)!==M&&(h.set(P,M),P.update())}function kt(P,M){let V=P.colorSpace,q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==zn&&V!==un&&(ie.getTransfer(V)===de?(q!==Ke||et!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),M}function Ht(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=oe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Nt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=nt}function Sy(s,t){function e(i,n=un){let r,o=ie.getTransfer(n);if(i===Ui)return s.UNSIGNED_BYTE;if(i===Ea)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ta)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Rc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Cc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===wc)return s.BYTE;if(i===Ac)return s.SHORT;if(i===Os)return s.UNSIGNED_SHORT;if(i===Sa)return s.INT;if(i===An)return s.UNSIGNED_INT;if(i===Fi)return s.FLOAT;if(i===zs)return s.HALF_FLOAT;if(i===Pc)return s.ALPHA;if(i===Ic)return s.RGB;if(i===Ke)return s.RGBA;if(i===Es)return s.DEPTH_COMPONENT;if(i===ks)return s.DEPTH_STENCIL;if(i===wa)return s.RED;if(i===Aa)return s.RED_INTEGER;if(i===Lc)return s.RG;if(i===Ra)return s.RG_INTEGER;if(i===Ca)return s.RGBA_INTEGER;if(i===Or||i===zr||i===Hr||i===kr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pa||i===Ia||i===La||i===Da)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===La)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Da)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ua||i===Fa||i===Na)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ua||i===Fa)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Na)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ba||i===Oa||i===za||i===Ha||i===ka||i===Va||i===Ga||i===Wa||i===Xa||i===qa||i===Ya||i===Za||i===Ka||i===$a)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ba)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ha)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ka)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Va)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ga)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Wa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qa)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ya)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Za)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ka)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$a)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===Qa||i===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ja)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tl||i===el||i===il||i===nl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}function Ay(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Oc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,S,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===ni&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===ni&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let b=t.get(p),S=b.envMap,v=b.envMapRotation;S&&(m.envMap.value=S,Jn.copy(v),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),m.envMapRotation.value.setFromMatrix4(wy.makeRotationFromEuler(Jn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ni&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Ry(s,t,e,i){let n={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,S){let v=S.program;i.uniformBlockBinding(b,v)}function l(b,S){let v=n[b.id];v===void 0&&(g(b),v=h(b),n[b.id]=v,b.addEventListener("dispose",m));let C=S.program;i.updateUBOMapping(b,C);let E=t.render.frame;r[b.id]!==E&&(f(b),r[b.id]=E)}function h(b){let S=u();b.__bindingPointIndex=S;let v=s.createBuffer(),C=b.__size,E=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,S,v),v}function u(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){let S=n[b.id],v=b.uniforms,C=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let E=0,R=v.length;E<R;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let y=0,_=I.length;y<_;y++){let w=I[y];if(d(w,E,y,C)===!0){let D=w.__offset,F=Array.isArray(w.value)?w.value:[w.value],B=0;for(let U=0;U<F.length;U++){let O=F[U],G=x(O);typeof O=="number"||typeof O=="boolean"?(w.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+B,w.__data)):O.isMatrix3?(w.__data[0]=O.elements[0],w.__data[1]=O.elements[1],w.__data[2]=O.elements[2],w.__data[3]=0,w.__data[4]=O.elements[3],w.__data[5]=O.elements[4],w.__data[6]=O.elements[5],w.__data[7]=0,w.__data[8]=O.elements[6],w.__data[9]=O.elements[7],w.__data[10]=O.elements[8],w.__data[11]=0):(O.toArray(w.__data,B),B+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(b,S,v,C){let E=b.value,R=S+"_"+v;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{let I=C[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(b){let S=b.uniforms,v=0,C=16;for(let R=0,I=S.length;R<I;R++){let y=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,w=y.length;_<w;_++){let D=y[_],F=Array.isArray(D.value)?D.value:[D.value];for(let B=0,U=F.length;B<U;B++){let O=F[B],G=x(O),z=v%C,$=z%G.boundary,st=z+$;v+=$,st!==0&&C-st<G.storage&&(v+=C-st),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=G.storage}}}let E=v%C;return E>0&&(v+=C-E),b.__size=v,b.__cache={},this}function x(b){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=48,S.storage=48):b.isMatrix4?(S.boundary=64,S.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),S}function m(b){let S=b.target;S.removeEventListener("dispose",m);let v=o.indexOf(S.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(n[S.id]),delete n[S.id],delete r[S.id]}function p(){for(let b in n)s.deleteBuffer(n[b]);o=[],n={},r={}}return{bind:c,update:l,dispose:p}}var im,nm,sm,rm,om,am,lm,cm,hm,um,dm,fm,pm,mm,gm,xm,ym,_m,vm,Mm,bm,Sm,Em,Tm,wm,Am,Rm,Cm,Pm,Im,Lm,Dm,Um,Fm,Nm,Bm,Om,zm,Hm,km,Vm,Gm,Wm,Xm,qm,Ym,Zm,Km,$m,Jm,Qm,jm,t0,e0,i0,n0,s0,r0,o0,a0,l0,c0,h0,u0,d0,f0,p0,m0,g0,x0,y0,_0,v0,M0,b0,S0,E0,T0,w0,A0,R0,C0,P0,I0,L0,D0,U0,F0,N0,B0,O0,z0,H0,k0,V0,G0,W0,X0,q0,Y0,Z0,K0,$0,J0,Q0,j0,tg,eg,ig,ng,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,mg,gg,xg,yg,_g,vg,Mg,bg,Sg,Eg,Tg,wg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ug,Kt,gt,Zi,rl,$n,Fg,Gs,rd,jn,Wc,od,Xc,qc,Yc,Zc,Qn,Vs,ad,Vg,ll,Cd,ud,Pd,Id,Ld,dd,fd,pd,md,gd,$c,Jc,Qc,Kc,Ws,zx,Hx,_d,al,Kx,$x,Qx,oy,th,eh,fy,xy,yy,vy,Ey,Ty,ih,nh,Jn,wy,cl,Ve=Me(()=>{Gc();Gc();im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,am=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,wm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Am=`vec3 transformedNormal = objectNormal;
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
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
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
}`,Wm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ym=`uniform bool receiveShadow;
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$m=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,t0=`struct PhysicalMaterial {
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
}`,e0=`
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
#endif`,i0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,y0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,P0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,N0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H0=`float getShadowMask() {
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
}`,k0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ag=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,yg=`#define LAMBERT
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
}`,_g=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,bg=`#define NORMAL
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
}`,Sg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,wg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Kt={alphahash_fragment:im,alphahash_pars_fragment:nm,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:om,alphatest_pars_fragment:am,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:ym,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:Mm,color_pars_fragment:bm,color_pars_vertex:Sm,color_vertex:Em,common:Tm,cube_uv_reflection_fragment:wm,defaultnormal_vertex:Am,displacementmap_pars_vertex:Rm,displacementmap_vertex:Cm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Lm,colorspace_pars_fragment:Dm,envmap_fragment:Um,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Nm,envmap_pars_vertex:Bm,envmap_physical_pars_fragment:Zm,envmap_vertex:Om,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:km,fog_pars_fragment:Vm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Wm,lights_lambert_fragment:Xm,lights_lambert_pars_fragment:qm,lights_pars_begin:Ym,lights_toon_fragment:Km,lights_toon_pars_fragment:$m,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:jm,lights_physical_pars_fragment:t0,lights_fragment_begin:e0,lights_fragment_maps:i0,lights_fragment_end:n0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:a0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:y0,normal_fragment_begin:_0,normal_fragment_maps:v0,normal_pars_fragment:M0,normal_pars_vertex:b0,normal_vertex:S0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:P0,premultiplied_alpha_fragment:I0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:N0,shadowmap_pars_fragment:B0,shadowmap_pars_vertex:O0,shadowmap_vertex:z0,shadowmask_pars_fragment:H0,skinbase_vertex:k0,skinning_pars_vertex:V0,skinning_vertex:G0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:K0,transmission_pars_fragment:$0,uv_pars_fragment:J0,uv_pars_vertex:Q0,uv_vertex:j0,worldpos_vertex:tg,background_vert:eg,background_frag:ig,backgroundCube_vert:ng,backgroundCube_frag:sg,cube_vert:rg,cube_frag:og,depth_vert:ag,depth_frag:lg,distanceRGBA_vert:cg,distanceRGBA_frag:hg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:fg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:yg,meshmatcap_vert:_g,meshmatcap_frag:vg,meshnormal_vert:Mg,meshnormal_frag:bg,meshphong_vert:Sg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:wg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Pg,shadow_vert:Ig,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ug},gt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Zi={basic:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:$e([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:$e([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:$e([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:$e([gt.points,gt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:$e([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:$e([gt.common,gt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:$e([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:$e([gt.sprite,gt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:$e([gt.common,gt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:$e([gt.lights,gt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Zi.physical={uniforms:$e([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};rl={r:0,b:0,g:0},$n=new Ce,Fg=new Wt;Gs=4,rd=[.125,.215,.35,.446,.526,.582],jn=20,Wc=new Dr,od=new Lt,Xc=null,qc=0,Yc=0,Zc=!1,Qn=(1+Math.sqrt(5))/2,Vs=1/Qn,ad=[new A(-Qn,Vs,0),new A(Qn,Vs,0),new A(-Vs,0,Qn),new A(Vs,0,Qn),new A(0,Qn,-Vs),new A(0,Qn,Vs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Vg=new A,ll=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Vg}=r;Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,n,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Xc,qc,Yc),this._renderer.xr.enabled=Zc,t.scissorTest=!1,ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Yn||t.mapping===Zn?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Xc=this._renderer.getRenderTarget(),qc=this._renderer.getActiveCubeFace(),Yc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:zs,format:Ke,colorSpace:zn,depthBuffer:!1},n=ld(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ld(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gg(r)),this._blurMaterial=Wg(r,t,e)}return n}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,Wc)}_sceneToCubeUV(t,e,i,n,r){let c=new We(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(od),u.toneMapping=hn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(n),u.clearDepth(),u.setRenderTarget(null));let x=new pe({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),m=new Zt(new ne,x),p=!1,b=t.background;b?b.isColor&&(x.color.copy(b),t.background=null,p=!0):(x.color.copy(od),p=!0);for(let S=0;S<6;S++){let v=S%3;v===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[S],r.y,r.z)):v===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[S]));let C=this._cubeSize;ol(n,v*C,S>2?C:0,C,C),u.setRenderTarget(n),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=b}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Yn||t.mapping===Zn;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cd());let r=n?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ol(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Wc)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ad[(n-r-1)%ad.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,n,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,n,"latitudinal",r),this._halfBlur(o,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[n],l),f=l.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*jn-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):jn;m>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${jn}`);let p=[],b=0;for(let R=0;R<jn;++R){let I=R/x,y=Math.exp(-I*I/2);p.push(y),R===0?b+=y:R<m&&(b+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;let v=this._sizeLods[n],C=3*v*(n>S-Gs?n-S+Gs:0),E=4*(this._cubeSize-v);ol(e,C,E,3*v,2*v),c.setRenderTarget(e),c.render(u,Wc)}};Cd=new ti,ud=new Sr(1,1),Pd=new pr,Id=new ko,Ld=new yr,dd=[],fd=[],pd=new Float32Array(16),md=new Float32Array(9),gd=new Float32Array(4);$c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=xx(e.type)}},Jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Bx(e.type)}},Qc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},Kc=/(\w+)(\])?(\[|\.)?/g;Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),o=t.getUniformLocation(e,r.name);Ox(r,o,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};zx=37297,Hx=0;_d=new Ft;al=new A;Kx=/^[ \t]*#include +<([\w\d./]+)>/gm;$x=new Map;Qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oy=0,th=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(n)===!1&&(o.add(n),n.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new eh(t),e.set(t,i)),i}},eh=class{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}};fy=0;xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;vy={[da]:fa,[pa]:xa,[ma]:ya,[On]:ga,[fa]:da,[xa]:pa,[ya]:ma,[ga]:On};Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`,ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Er(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Pi({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nh=class extends an{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new ih,p={},b=e.getContextAttributes(),S=null,v=null,C=[],E=[],R=new ct,I=null,y=new We;y.viewport=new ue;let _=new We;_.viewport=new ue;let w=[y,_],D=new ha,F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=C[Z];return tt===void 0&&(tt=new Cs,C[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=C[Z];return tt===void 0&&(tt=new Cs,C[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=C[Z];return tt===void 0&&(tt=new Cs,C[Z]=tt),tt.getHandSpace()};function U(Z){let tt=E.indexOf(Z.inputSource);if(tt===-1)return;let mt=C[tt];mt!==void 0&&(mt.update(Z.inputSource,Z.frame,l||o),mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){n.removeEventListener("select",U),n.removeEventListener("selectstart",U),n.removeEventListener("selectend",U),n.removeEventListener("squeeze",U),n.removeEventListener("squeezestart",U),n.removeEventListener("squeezeend",U),n.removeEventListener("end",O),n.removeEventListener("inputsourceschange",G);for(let Z=0;Z<C.length;Z++){let tt=E[Z];tt!==null&&(E[Z]=null,C[Z].disconnect(tt))}F=null,B=null,m.reset();for(let Z in p)delete p[Z];t.setRenderTarget(S),d=null,f=null,u=null,n=null,v=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(S=t.getRenderTarget(),n.addEventListener("select",U),n.addEventListener("selectstart",U),n.addEventListener("selectend",U),n.addEventListener("squeeze",U),n.addEventListener("squeezestart",U),n.addEventListener("squeezeend",U),n.addEventListener("end",O),n.addEventListener("inputsourceschange",G),b.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,bt=null,vt=null;b.depth&&(vt=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=b.stencil?ks:Es,bt=b.stencil?Hs:An);let Nt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Nt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Gi(f.textureWidth,f.textureHeight,{format:Ke,type:Ui,depthTexture:new Sr(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let mt={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new Gi(d.framebufferWidth,d.framebufferHeight,{format:Ke,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await n.requestReferenceSpace(a),Yt.setContext(n),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Z){for(let tt=0;tt<Z.removed.length;tt++){let mt=Z.removed[tt],bt=E.indexOf(mt);bt>=0&&(E[bt]=null,C[bt].disconnect(mt))}for(let tt=0;tt<Z.added.length;tt++){let mt=Z.added[tt],bt=E.indexOf(mt);if(bt===-1){for(let Nt=0;Nt<C.length;Nt++)if(Nt>=E.length){E.push(mt),bt=Nt;break}else if(E[Nt]===null){E[Nt]=mt,bt=Nt;break}if(bt===-1)break}let vt=C[bt];vt&&vt.connect(mt)}}let z=new A,$=new A;function st(Z,tt,mt){z.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(mt.matrixWorld);let bt=z.distanceTo($),vt=tt.projectionMatrix.elements,Nt=mt.projectionMatrix.elements,oe=vt[14]/(vt[10]-1),L=vt[14]/(vt[10]+1),it=(vt[9]+1)/vt[5],Q=(vt[9]-1)/vt[5],J=(vt[8]-1)/vt[0],K=(Nt[8]+1)/Nt[0],ut=oe*J,nt=oe*K,dt=bt/(-J+K),kt=dt*-J;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(kt),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),vt[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let Ht=oe+dt,P=L+dt,M=ut-kt,V=nt+(bt-kt),q=it*L/P*Ht,et=Q*L/P*Ht;Z.projectionMatrix.makePerspective(M,V,q,et,Ht,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function pt(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let tt=Z.near,mt=Z.far;m.texture!==null&&(m.depthNear>0&&(tt=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),D.near=_.near=y.near=tt,D.far=_.far=y.far=mt,(F!==D.near||B!==D.far)&&(n.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,B=D.far),D.layers.mask=Z.layers.mask|6,y.layers.mask=D.layers.mask&3,_.layers.mask=D.layers.mask&5;let bt=Z.parent,vt=D.cameras;pt(D,bt);for(let Nt=0;Nt<vt.length;Nt++)pt(vt[Nt],bt);vt.length===2?st(D,y,_):D.projectionMatrix.copy(y.projectionMatrix),Pt(Z,D,bt)};function Pt(Z,tt,mt){mt===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ts*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Z){c=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(Z){return p[Z]};let zt=null;function Qt(Z,tt){if(h=tt.getViewerPose(l||o),g=tt,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let bt=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,bt=!0);for(let L=0;L<mt.length;L++){let it=mt[L],Q=null;if(d!==null)Q=d.getViewport(it);else{let K=u.getViewSubImage(f,it);Q=K.viewport,L===0&&(t.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(v))}let J=w[L];J===void 0&&(J=new We,J.layers.enable(L),J.viewport=new ue,w[L]=J),J.matrix.fromArray(it.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(it.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Q.x,Q.y,Q.width,Q.height),L===0&&(D.matrix.copy(J.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),bt===!0&&D.cameras.push(J)}let vt=n.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let L=u.getDepthInformation(mt[0]);L&&L.isValid&&L.texture&&m.init(L,n.renderState)}if(vt&&vt.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let L=0;L<mt.length;L++){let it=mt[L].camera;if(it){let Q=p[it];Q||(Q=new Er,p[it]=Q);let J=u.getCameraImage(it);Q.sourceTexture=J}}}}for(let mt=0;mt<C.length;mt++){let bt=E[mt],vt=C[mt];bt!==null&&vt!==void 0&&vt.update(bt,tt,l||o)}zt&&zt(Z,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Yt=new Rd;Yt.setAnimationLoop(Qt),this.setAnimationLoop=function(Z){zt=Z},this.dispose=function(){}}},Jn=new Ce,wy=new Wt;cl=class{constructor(t={}){let{canvas:e=Ku(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,b=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,C=!1;this._outputColorSpace=he;let E=0,R=0,I=null,y=-1,_=null,w=new ue,D=new ue,F=null,B=new Lt(0),U=0,O=e.width,G=e.height,z=1,$=null,st=null,pt=new ue(0,0,O,G),Pt=new ue(0,0,O,G),zt=!1,Qt=new Ls,Yt=!1,Z=!1,tt=new Wt,mt=new A,bt=new ue,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nt=!1;function oe(){return I===null?z:1}let L=i;function it(T,H){return e.getContext(T,H)}try{let T={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ot,!1),L===null){let H="webgl2";if(L=it(H,T),L===null)throw it(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,J,K,ut,nt,dt,kt,Ht,P,M,V,q,et,Y,Rt,ht,Tt,wt,rt,_t,Bt,Ct,xt,qt;function N(){Q=new qg(L),Q.init(),Ct=new Sy(L,Q),J=new zg(L,Q,t,Ct),K=new My(L,Q),J.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),ut=new Kg(L),nt=new ly,dt=new by(L,Q,K,nt,J,Ct,ut),kt=new kg(v),Ht=new Xg(v),P=new em(L),xt=new Bg(L,P),M=new Yg(L,P,ut,xt),V=new Jg(L,M,P,ut),rt=new $g(L,J,dt),ht=new Hg(nt),q=new ay(v,kt,Ht,Q,J,xt,ht),et=new Ay(v,nt),Y=new hy,Rt=new gy(Q),wt=new Ng(v,kt,Ht,K,V,d,c),Tt=new _y(v,V,J),qt=new Ry(L,ut,J,K),_t=new Og(L,Q,ut),Bt=new Zg(L,Q,ut),ut.programs=q.programs,v.capabilities=J,v.extensions=Q,v.properties=nt,v.renderLists=Y,v.shadowMap=Tt,v.state=K,v.info=ut}N();let lt=new nh(v,L);this.xr=lt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(T){T!==void 0&&(z=T,this.setSize(O,G,!1))},this.getSize=function(T){return T.set(O,G)},this.setSize=function(T,H,W=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,G=H,e.width=Math.floor(T*z),e.height=Math.floor(H*z),W===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(O*z,G*z).floor()},this.setDrawingBufferSize=function(T,H,W){O=T,G=H,z=W,e.width=Math.floor(T*W),e.height=Math.floor(H*W),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,H,W,X){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,H,W,X),K.viewport(w.copy(pt).multiplyScalar(z).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,H,W,X){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,H,W,X),K.scissor(D.copy(Pt).multiplyScalar(z).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(T){K.setScissorTest(zt=T)},this.setOpaqueSort=function(T){$=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,W=!0){let X=0;if(T){let k=!1;if(I!==null){let at=I.texture.format;k=at===Ca||at===Ra||at===Aa}if(k){let at=I.texture.type,yt=at===Ui||at===An||at===Os||at===Hs||at===Ea||at===Ta,Et=wt.getClearColor(),Mt=wt.getClearAlpha(),Ut=Et.r,Ot=Et.g,It=Et.b;yt?(g[0]=Ut,g[1]=Ot,g[2]=It,g[3]=Mt,L.clearBufferuiv(L.COLOR,0,g)):(x[0]=Ut,x[1]=Ot,x[2]=It,x[3]=Mt,L.clearBufferiv(L.COLOR,0,x))}else X|=L.COLOR_BUFFER_BIT}H&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),wt.dispose(),Y.dispose(),Rt.dispose(),nt.dispose(),kt.dispose(),Ht.dispose(),V.dispose(),xt.dispose(),qt.dispose(),q.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Oi),lt.removeEventListener("sessionend",Mh),Pn.stop()};function ft(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=ut.autoReset,H=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,k=Tt.type;N(),ut.autoReset=T,Tt.enabled=H,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=k}function ot(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function j(T){let H=T.target;H.removeEventListener("dispose",j),At(H)}function At(T){Vt(T),nt.remove(T)}function Vt(T){let H=nt.get(T).programs;H!==void 0&&(H.forEach(function(W){q.releaseProgram(W)}),T.isShaderMaterial&&q.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,W,X,k,at){H===null&&(H=vt);let yt=k.isMesh&&k.matrixWorld.determinant()<0,Et=Ef(T,H,W,X,k);K.setMaterial(X,yt);let Mt=W.index,Ut=1;if(X.wireframe===!0){if(Mt=M.getWireframeAttribute(W),Mt===void 0)return;Ut=2}let Ot=W.drawRange,It=W.attributes.position,jt=Ot.start*Ut,me=(Ot.start+Ot.count)*Ut;at!==null&&(jt=Math.max(jt,at.start*Ut),me=Math.min(me,(at.start+at.count)*Ut)),Mt!==null?(jt=Math.max(jt,0),me=Math.min(me,Mt.count)):It!=null&&(jt=Math.max(jt,0),me=Math.min(me,It.count));let Ie=me-jt;if(Ie<0||Ie===1/0)return;xt.setup(k,X,Et,W,Mt);let ve,xe=_t;if(Mt!==null&&(ve=P.get(Mt),xe=Bt,xe.setIndex(ve)),k.isMesh)X.wireframe===!0?(K.setLineWidth(X.wireframeLinewidth*oe()),xe.setMode(L.LINES)):xe.setMode(L.TRIANGLES);else if(k.isLine){let Dt=X.linewidth;Dt===void 0&&(Dt=1),K.setLineWidth(Dt*oe()),k.isLineSegments?xe.setMode(L.LINES):k.isLineLoop?xe.setMode(L.LINE_LOOP):xe.setMode(L.LINE_STRIP)}else k.isPoints?xe.setMode(L.POINTS):k.isSprite&&xe.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Dt=k._multiDrawStarts,we=k._multiDrawCounts,se=k._multiDrawCount,li=Mt?P.get(Mt).bytesPerElement:1,ns=nt.get(X).currentProgram.getUniforms();for(let ci=0;ci<se;ci++)ns.setValue(L,"_gl_DrawID",ci),xe.render(Dt[ci]/li,we[ci])}else if(k.isInstancedMesh)xe.renderInstances(jt,Ie,k.count);else if(W.isInstancedBufferGeometry){let Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,we=Math.min(W.instanceCount,Dt);xe.renderInstances(jt,Ie,we)}else xe.render(jt,Ie)};function ye(T,H,W){T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=ni,T.needsUpdate=!0,jr(T,H,W),T.side=on,T.needsUpdate=!0,jr(T,H,W),T.side=ke):jr(T,H,W)}this.compile=function(T,H,W=null){W===null&&(W=T),p=Rt.get(W),p.init(H),S.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(H.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let at=k.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let Et=at[yt];ye(Et,W,k),X.add(Et)}else ye(at,W,k),X.add(at)}),p=S.pop(),X},this.compileAsync=function(T,H,W=null){let X=this.compile(T,H,W);return new Promise(k=>{function at(){if(X.forEach(function(yt){nt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){k(T);return}setTimeout(at,10)}Q.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let ae=null;function Qi(T){ae&&ae(T)}function Oi(){Pn.stop()}function Mh(){Pn.start()}let Pn=new Rd;Pn.setAnimationLoop(Qi),typeof self<"u"&&Pn.setContext(self),this.setAnimationLoop=function(T){ae=T,lt.setAnimationLoop(T),T===null?Pn.stop():Pn.start()},lt.addEventListener("sessionstart",Oi),lt.addEventListener("sessionend",Mh),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(H),H=lt.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,H,I),p=Rt.get(T,S.length),p.init(H),S.push(p),tt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Qt.setFromProjectionMatrix(tt,Ai,H.reversedDepth),Z=this.localClippingEnabled,Yt=ht.init(this.clippingPlanes,Z),m=Y.get(T,b.length),m.init(),b.push(m),lt.enabled===!0&&lt.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&Pl(at,H,-1/0,v.sortObjects)}Pl(T,H,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort($,st),Nt=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Nt&&wt.addToRenderList(m,T),this.info.render.frame++,Yt===!0&&ht.beginShadows();let W=p.state.shadowsArray;Tt.render(W,T,H),Yt===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,k=m.transmissive;if(p.setupLights(),H.isArrayCamera){let at=H.cameras;if(k.length>0)for(let yt=0,Et=at.length;yt<Et;yt++){let Mt=at[yt];Sh(X,k,T,Mt)}Nt&&wt.render(T);for(let yt=0,Et=at.length;yt<Et;yt++){let Mt=at[yt];bh(m,T,Mt,Mt.viewport)}}else k.length>0&&Sh(X,k,T,H),Nt&&wt.render(T),bh(m,T,H);I!==null&&R===0&&(dt.updateMultisampleRenderTarget(I),dt.updateRenderTargetMipmap(I)),T.isScene===!0&&T.onAfterRender(v,T,H),xt.resetDefaultState(),y=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],Yt===!0&&ht.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Pl(T,H,W,X){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Qt.intersectsSprite(T)){X&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);let yt=V.update(T),Et=T.material;Et.visible&&m.push(T,yt,Et,W,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Qt.intersectsObject(T))){let yt=V.update(T),Et=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),bt.copy(yt.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(Et)){let Mt=yt.groups;for(let Ut=0,Ot=Mt.length;Ut<Ot;Ut++){let It=Mt[Ut],jt=Et[It.materialIndex];jt&&jt.visible&&m.push(T,yt,jt,W,bt.z,It)}}else Et.visible&&m.push(T,yt,Et,W,bt.z,null)}}let at=T.children;for(let yt=0,Et=at.length;yt<Et;yt++)Pl(at[yt],H,W,X)}function bh(T,H,W,X){let k=T.opaque,at=T.transmissive,yt=T.transparent;p.setupLightsView(W),Yt===!0&&ht.setGlobalState(v.clippingPlanes,W),X&&K.viewport(w.copy(X)),k.length>0&&Qr(k,H,W),at.length>0&&Qr(at,H,W),yt.length>0&&Qr(yt,H,W),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Sh(T,H,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Gi(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?zs:Ui,minFilter:Mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let at=p.state.transmissionRenderTarget[X.id],yt=X.viewport||w;at.setSize(yt.z*v.transmissionResolutionScale,yt.w*v.transmissionResolutionScale);let Et=v.getRenderTarget(),Mt=v.getActiveCubeFace(),Ut=v.getActiveMipmapLevel();v.setRenderTarget(at),v.getClearColor(B),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Nt&&wt.render(W);let Ot=v.toneMapping;v.toneMapping=hn;let It=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Yt===!0&&ht.setGlobalState(v.clippingPlanes,X),Qr(T,W,X),dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at),Q.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let me=0,Ie=H.length;me<Ie;me++){let ve=H[me],xe=ve.object,Dt=ve.geometry,we=ve.material,se=ve.group;if(we.side===ke&&xe.layers.test(X.layers)){let li=we.side;we.side=ni,we.needsUpdate=!0,Eh(xe,W,X,Dt,we,se),we.side=li,we.needsUpdate=!0,jt=!0}}jt===!0&&(dt.updateMultisampleRenderTarget(at),dt.updateRenderTargetMipmap(at))}v.setRenderTarget(Et,Mt,Ut),v.setClearColor(B,U),It!==void 0&&(X.viewport=It),v.toneMapping=Ot}function Qr(T,H,W){let X=H.isScene===!0?H.overrideMaterial:null;for(let k=0,at=T.length;k<at;k++){let yt=T[k],Et=yt.object,Mt=yt.geometry,Ut=yt.group,Ot=yt.material;Ot.allowOverride===!0&&X!==null&&(Ot=X),Et.layers.test(W.layers)&&Eh(Et,H,W,Mt,Ot,Ut)}}function Eh(T,H,W,X,k,at){T.onBeforeRender(v,H,W,X,k,at),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(v,H,W,X,T,at),k.transparent===!0&&k.side===ke&&k.forceSinglePass===!1?(k.side=ni,k.needsUpdate=!0,v.renderBufferDirect(W,H,X,k,T,at),k.side=on,k.needsUpdate=!0,v.renderBufferDirect(W,H,X,k,T,at),k.side=ke):v.renderBufferDirect(W,H,X,k,T,at),T.onAfterRender(v,H,W,X,k,at)}function jr(T,H,W){H.isScene!==!0&&(H=vt);let X=nt.get(T),k=p.state.lights,at=p.state.shadowsArray,yt=k.state.version,Et=q.getParameters(T,k.state,at,H,W),Mt=q.getProgramCacheKey(Et),Ut=X.programs;X.environment=T.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(T.isMeshStandardMaterial?Ht:kt).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Ut===void 0&&(T.addEventListener("dispose",j),Ut=new Map,X.programs=Ut);let Ot=Ut.get(Mt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===yt)return wh(T,Et),Ot}else Et.uniforms=q.getUniforms(T),T.onBeforeCompile(Et,v),Ot=q.acquireProgram(Et,Mt),Ut.set(Mt,Ot),X.uniforms=Et.uniforms;let It=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=ht.uniform),wh(T,Et),X.needsLights=wf(T),X.lightsStateVersion=yt,X.needsLights&&(It.ambientLightColor.value=k.state.ambient,It.lightProbe.value=k.state.probe,It.directionalLights.value=k.state.directional,It.directionalLightShadows.value=k.state.directionalShadow,It.spotLights.value=k.state.spot,It.spotLightShadows.value=k.state.spotShadow,It.rectAreaLights.value=k.state.rectArea,It.ltc_1.value=k.state.rectAreaLTC1,It.ltc_2.value=k.state.rectAreaLTC2,It.pointLights.value=k.state.point,It.pointLightShadows.value=k.state.pointShadow,It.hemisphereLights.value=k.state.hemi,It.directionalShadowMap.value=k.state.directionalShadowMap,It.directionalShadowMatrix.value=k.state.directionalShadowMatrix,It.spotShadowMap.value=k.state.spotShadowMap,It.spotLightMatrix.value=k.state.spotLightMatrix,It.spotLightMap.value=k.state.spotLightMap,It.pointShadowMap.value=k.state.pointShadowMap,It.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function Th(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=Ws.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function wh(T,H){let W=nt.get(T);W.outputColorSpace=H.outputColorSpace,W.batching=H.batching,W.batchingColor=H.batchingColor,W.instancing=H.instancing,W.instancingColor=H.instancingColor,W.instancingMorph=H.instancingMorph,W.skinning=H.skinning,W.morphTargets=H.morphTargets,W.morphNormals=H.morphNormals,W.morphColors=H.morphColors,W.morphTargetsCount=H.morphTargetsCount,W.numClippingPlanes=H.numClippingPlanes,W.numIntersection=H.numClipIntersection,W.vertexAlphas=H.vertexAlphas,W.vertexTangents=H.vertexTangents,W.toneMapping=H.toneMapping}function Ef(T,H,W,X,k){H.isScene!==!0&&(H=vt),dt.resetTextureUnits();let at=H.fog,yt=X.isMeshStandardMaterial?H.environment:null,Et=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:zn,Mt=(X.isMeshStandardMaterial?Ht:kt).get(X.envMap||yt),Ut=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),It=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,me=!!W.morphAttributes.color,Ie=hn;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ie=v.toneMapping);let ve=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,xe=ve!==void 0?ve.length:0,Dt=nt.get(X),we=p.state.lights;if(Yt===!0&&(Z===!0||T!==_)){let Qe=T===_&&X.id===y;ht.setState(X,T,Qe)}let se=!1;X.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==we.state.version||Dt.outputColorSpace!==Et||k.isBatchedMesh&&Dt.batching===!1||!k.isBatchedMesh&&Dt.batching===!0||k.isBatchedMesh&&Dt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Dt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Dt.instancing===!1||!k.isInstancedMesh&&Dt.instancing===!0||k.isSkinnedMesh&&Dt.skinning===!1||!k.isSkinnedMesh&&Dt.skinning===!0||k.isInstancedMesh&&Dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Dt.instancingMorph===!1&&k.morphTexture!==null||Dt.envMap!==Mt||X.fog===!0&&Dt.fog!==at||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ht.numPlanes||Dt.numIntersection!==ht.numIntersection)||Dt.vertexAlphas!==Ut||Dt.vertexTangents!==Ot||Dt.morphTargets!==It||Dt.morphNormals!==jt||Dt.morphColors!==me||Dt.toneMapping!==Ie||Dt.morphTargetsCount!==xe)&&(se=!0):(se=!0,Dt.__version=X.version);let li=Dt.currentProgram;se===!0&&(li=jr(X,H,k));let ns=!1,ci=!1,Zs=!1,Ae=li.getUniforms(),yi=Dt.uniforms;if(K.useProgram(li.program)&&(ns=!0,ci=!0,Zs=!0),X.id!==y&&(y=X.id,ci=!0),ns||_!==T){K.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ae.setValue(L,"projectionMatrix",T.projectionMatrix),Ae.setValue(L,"viewMatrix",T.matrixWorldInverse);let ri=Ae.map.cameraPosition;ri!==void 0&&ri.setValue(L,mt.setFromMatrixPosition(T.matrixWorld)),J.logarithmicDepthBuffer&&Ae.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ae.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,ci=!0,Zs=!0)}if(k.isSkinnedMesh){Ae.setOptional(L,k,"bindMatrix"),Ae.setOptional(L,k,"bindMatrixInverse");let Qe=k.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ae.setValue(L,"boneTexture",Qe.boneTexture,dt))}k.isBatchedMesh&&(Ae.setOptional(L,k,"batchingTexture"),Ae.setValue(L,"batchingTexture",k._matricesTexture,dt),Ae.setOptional(L,k,"batchingIdTexture"),Ae.setValue(L,"batchingIdTexture",k._indirectTexture,dt),Ae.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&Ae.setValue(L,"batchingColorTexture",k._colorsTexture,dt));let _i=W.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&rt.update(k,W,li),(ci||Dt.receiveShadow!==k.receiveShadow)&&(Dt.receiveShadow=k.receiveShadow,Ae.setValue(L,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(yi.envMap.value=Mt,yi.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(yi.envMapIntensity.value=H.environmentIntensity),ci&&(Ae.setValue(L,"toneMappingExposure",v.toneMappingExposure),Dt.needsLights&&Tf(yi,Zs),at&&X.fog===!0&&et.refreshFogUniforms(yi,at),et.refreshMaterialUniforms(yi,X,z,G,p.state.transmissionRenderTarget[T.id]),Ws.upload(L,Th(Dt),yi,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ws.upload(L,Th(Dt),yi,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ae.setValue(L,"center",k.center),Ae.setValue(L,"modelViewMatrix",k.modelViewMatrix),Ae.setValue(L,"normalMatrix",k.normalMatrix),Ae.setValue(L,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Qe=X.uniformsGroups;for(let ri=0,Il=Qe.length;ri<Il;ri++){let In=Qe[ri];qt.update(In,li),qt.bind(In,li)}}return li}function Tf(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function wf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(T,H,W){let X=nt.get(T);X.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),nt.get(T.texture).__webglTexture=H,nt.get(T.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let W=nt.get(T);W.__webglFramebuffer=H,W.__useDefaultFramebuffer=H===void 0};let Af=L.createFramebuffer();this.setRenderTarget=function(T,H=0,W=0){I=T,E=H,R=W;let X=!0,k=null,at=!1,yt=!1;if(T){let Mt=nt.get(T);if(Mt.__useDefaultFramebuffer!==void 0)K.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Mt.__webglFramebuffer===void 0)dt.setupRenderTarget(T);else if(Mt.__hasExternalTextures)dt.rebindTextures(T,nt.get(T.texture).__webglTexture,nt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let It=T.depthTexture;if(Mt.__boundDepthTexture!==It){if(It!==null&&nt.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(T)}}let Ut=T.texture;(Ut.isData3DTexture||Ut.isDataArrayTexture||Ut.isCompressedArrayTexture)&&(yt=!0);let Ot=nt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ot[H])?k=Ot[H][W]:k=Ot[H],at=!0):T.samples>0&&dt.useMultisampledRTT(T)===!1?k=nt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ot)?k=Ot[W]:k=Ot,w.copy(T.viewport),D.copy(T.scissor),F=T.scissorTest}else w.copy(pt).multiplyScalar(z).floor(),D.copy(Pt).multiplyScalar(z).floor(),F=zt;if(W!==0&&(k=Af),K.bindFramebuffer(L.FRAMEBUFFER,k)&&X&&K.drawBuffers(T,k),K.viewport(w),K.scissor(D),K.setScissorTest(F),at){let Mt=nt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt.__webglTexture,W)}else if(yt){let Mt=H;for(let Ut=0;Ut<T.textures.length;Ut++){let Ot=nt.get(T.textures[Ut]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ut,Ot.__webglTexture,W,Mt)}}else if(T!==null&&W!==0){let Mt=nt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Mt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(T,H,W,X,k,at,yt,Et=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt){K.bindFramebuffer(L.FRAMEBUFFER,Mt);try{let Ut=T.textures[Et],Ot=Ut.format,It=Ut.type;if(!J.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-X&&W>=0&&W<=T.height-k&&(T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(H,W,X,k,Ct.convert(Ot),Ct.convert(It),at))}finally{let Ut=I!==null?nt.get(I).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(T,H,W,X,k,at,yt,Et=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=nt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&yt!==void 0&&(Mt=Mt[yt]),Mt)if(H>=0&&H<=T.width-X&&W>=0&&W<=T.height-k){K.bindFramebuffer(L.FRAMEBUFFER,Mt);let Ut=T.textures[Et],Ot=Ut.format,It=Ut.type;if(!J.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),T.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Et),L.readPixels(H,W,X,k,Ct.convert(Ot),Ct.convert(It),0);let me=I!==null?nt.get(I).__webglFramebuffer:null;K.bindFramebuffer(L.FRAMEBUFFER,me);let Ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await $u(L,Ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(jt),L.deleteSync(Ie),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,W=0){let X=Math.pow(2,-W),k=Math.floor(T.image.width*X),at=Math.floor(T.image.height*X),yt=H!==null?H.x:0,Et=H!==null?H.y:0;dt.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,yt,Et,k,at),K.unbindTexture()};let Rf=L.createFramebuffer(),Cf=L.createFramebuffer();this.copyTextureToTexture=function(T,H,W=null,X=null,k=0,at=null){at===null&&(k!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),at=k,k=0):at=0);let yt,Et,Mt,Ut,Ot,It,jt,me,Ie,ve=T.isCompressedTexture?T.mipmaps[at]:T.image;if(W!==null)yt=W.max.x-W.min.x,Et=W.max.y-W.min.y,Mt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Ot=W.min.y,It=W.isBox3?W.min.z:0;else{let _i=Math.pow(2,-k);yt=Math.floor(ve.width*_i),Et=Math.floor(ve.height*_i),T.isDataArrayTexture?Mt=ve.depth:T.isData3DTexture?Mt=Math.floor(ve.depth*_i):Mt=1,Ut=0,Ot=0,It=0}X!==null?(jt=X.x,me=X.y,Ie=X.z):(jt=0,me=0,Ie=0);let xe=Ct.convert(H.format),Dt=Ct.convert(H.type),we;H.isData3DTexture?(dt.setTexture3D(H,0),we=L.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(dt.setTexture2DArray(H,0),we=L.TEXTURE_2D_ARRAY):(dt.setTexture2D(H,0),we=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,H.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,H.unpackAlignment);let se=L.getParameter(L.UNPACK_ROW_LENGTH),li=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ns=L.getParameter(L.UNPACK_SKIP_PIXELS),ci=L.getParameter(L.UNPACK_SKIP_ROWS),Zs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ve.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ve.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ot),L.pixelStorei(L.UNPACK_SKIP_IMAGES,It);let Ae=T.isDataArrayTexture||T.isData3DTexture,yi=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let _i=nt.get(T),Qe=nt.get(H),ri=nt.get(_i.__renderTarget),Il=nt.get(Qe.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,ri.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Il.__webglFramebuffer);for(let In=0;In<Mt;In++)Ae&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nt.get(T).__webglTexture,k,It+In),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,nt.get(H).__webglTexture,at,Ie+In)),L.blitFramebuffer(Ut,Ot,yt,Et,jt,me,yt,Et,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||T.isRenderTargetTexture||nt.has(T)){let _i=nt.get(T),Qe=nt.get(H);K.bindFramebuffer(L.READ_FRAMEBUFFER,Rf),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Cf);for(let ri=0;ri<Mt;ri++)Ae?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_i.__webglTexture,k,It+ri):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,_i.__webglTexture,k),yi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,at,Ie+ri):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,at),k!==0?L.blitFramebuffer(Ut,Ot,yt,Et,jt,me,yt,Et,L.COLOR_BUFFER_BIT,L.NEAREST):yi?L.copyTexSubImage3D(we,at,jt,me,Ie+ri,Ut,Ot,yt,Et):L.copyTexSubImage2D(we,at,jt,me,Ut,Ot,yt,Et);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else yi?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(we,at,jt,me,Ie,yt,Et,Mt,xe,Dt,ve.data):H.isCompressedArrayTexture?L.compressedTexSubImage3D(we,at,jt,me,Ie,yt,Et,Mt,xe,ve.data):L.texSubImage3D(we,at,jt,me,Ie,yt,Et,Mt,xe,Dt,ve):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,at,jt,me,yt,Et,xe,Dt,ve.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,at,jt,me,ve.width,ve.height,xe,ve.data):L.texSubImage2D(L.TEXTURE_2D,at,jt,me,yt,Et,xe,Dt,ve);L.pixelStorei(L.UNPACK_ROW_LENGTH,se),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,li),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ns),L.pixelStorei(L.UNPACK_SKIP_ROWS,ci),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Zs),at===0&&H.generateMipmaps&&L.generateMipmap(we),K.unbindTexture()},this.initRenderTarget=function(T){nt.get(T).__webglFramebuffer===void 0&&dt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?dt.setTextureCube(T,0):T.isData3DTexture?dt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?dt.setTexture2DArray(T,0):dt.setTexture2D(T,0),K.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,K.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}});function xi(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new le,l=0;for(let h=0;h<s.length;++h){let u=s[h],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=Dd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[h].length;++x)d.push(o[h][x][f]);let g=Dd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Dd(s){let t,e,i,n=-1,r=0;for(let l=0;l<s.length;++l){let h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new fe(o,e,i),c=0;for(let l=0;l<s.length;++l){let h=s[l];if(h.isInterleavedBufferAttribute){let u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let x=h.getComponent(f,g);a.setComponent(f+u,g,x)}}else o.set(h.array,c);c+=h.count*e}return n!==void 0&&(a.gpuType=n),a}var qs=Me(()=>{Ve()});function Fd(s){s.spawn.copy(Ud[0]),s.spawnYaw=-.35,s.exit={minX:-13.5,maxX:-10.5,minZ:-63.5,maxZ:-61.5,y:6},s.route=Ud.map(y=>y.clone()),s.navigationNodes=[];let t=[[-10,16,10,62],[-16,22,-34,6],[-22,-8,-64,-38]],e=[[1.5,35,0,"LOBBY GUARD"],[-1.5,25,0,"LUGGAGE HALL"],[-5,24,0,"ROOM 905"],[17,0,3,"ROOM 908"],[11,-10,3,"EAST PATROL"],[13.8,-24,3,"BANQUET APPROACH"],[5,-28,3,"BANQUET GUARD"],[-10.5,-41,6,"UPPER PATROL"],[-17,-54,6,"ROOM 914"],[-12,-59,6,"EXIT GUARD"],[-5,34,0,"ROOM 903"],[5,34,0,"ROOM 904"],[7,-12,3,"ROOM 909"],[17,-24,3,"ROOM 912"],[-17,-44,6,"ROOM 913"],[-13.5,-51.5,6,"UPPER REINFORCEMENT"]];s.enemySpecs=e.map(([y,_,w,D],F)=>({id:`H-${String(F+1).padStart(2,"0")}`,x:y,z:_,floor:w,name:D,zone:t[w/3],heading:Math.PI,accuracy:.63+F%3*.035,reaction:.95,elevated:w>0,elite:F===9,aggression:1})),s.materials.concrete.color.setHex(5593442),s.materials.concreteLight.color.setHex(7829367);let i={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},n=y=>new Ee({color:y,roughness:.9,...i});s.materials.carpet=n(16777215),s.materials.ceiling=n(14473164),s.materials.linen=n(14999505),s.materials.duvet=n(5729405),s.materials.brass=n(10983287),s.materials.roomRug=n(4469821),s.materials.wood=new Ee({color:3419180,roughness:.8,...i}),s.materials.coverWood=n(5851196),s.materials.coverStone=n(11906978),s.materials.hotelCover=new Ee({color:16777215,roughness:.85,vertexColors:!0,...i}),s.materials.exit=new pe({color:11067848,toneMapped:!1});let r=document.createElement("canvas");r.width=r.height=256;let o=r.getContext("2d");o.fillStyle="#39242c",o.fillRect(0,0,256,256),o.strokeStyle="#785d58",o.lineWidth=3;for(let[y,_]of[[128,128],[0,0],[256,0],[0,256],[256,256]])o.beginPath(),o.moveTo(y,_-60),o.lineTo(y+38,_),o.lineTo(y,_+60),o.lineTo(y-38,_),o.closePath(),o.stroke(),o.fillStyle="#ad9080",o.fillRect(y-3,_-3,6,6);o.fillStyle="#47313a";for(let y=0;y<256;y+=8)o.fillRect(y,0,1,256);let a=new Ze(r);a.colorSpace=he,a.wrapS=a.wrapT=Ss,a.anisotropy=4,s.materials.carpet.map=a;let c=document.createElement("canvas");c.width=256,c.height=144;let l=c.getContext("2d");l.fillStyle="#192e41",l.fillRect(0,0,256,144),l.fillStyle="#9f9690",l.fillRect(0,78,256,66),l.fillStyle="#536e7a",l.beginPath(),l.moveTo(0,100),l.lineTo(80,38),l.lineTo(147,97),l.lineTo(212,54),l.lineTo(256,99),l.lineTo(256,144),l.lineTo(0,144),l.closePath(),l.fill(),l.fillStyle="#eadbb7",l.fillRect(193,23,15,15),l.fillRect(16,124,65,2);let h=new Ze(c);h.colorSpace=he,s.materials.tvScreen=new pe({map:h,color:11845320,toneMapped:!1});let u=new Map,f=(y,_,w,D,F,B,U)=>{u.has(U)||u.set(U,[]),u.get(U).push([y,F+B/2,_,w,B,D])},d=(y,_,w,D,F,B,U,O="concrete",G=0,z=0)=>s.addBox({name:y,x:_,z:w,w:D,d:F,y:B,h:U,material:O,edge:"edgeCool",contact:G,reach:z}),g=(y,_,w,D,F,B=0,U=3.6)=>d(y,_,w,D,F,B,U,"concrete",B===0||B===3||B===6?.6:0,.26),x=(y,_,w,D,F,B=0,U=1.22)=>{let O=U>1.8,G=D>=F,z=G?D:F,$=d(y,_,w,D,F,B,U,"hotelCover",1);$.userData.coverKind=O?"hotel-divider":"hotel-sideboard";let st=new Lt(5851196),pt=new Lt(O?9606282:7961712),Pt=new Lt(O?5851196:11906978),zt=G?[st,st,Pt,st,pt,pt]:[pt,pt,Pt,st,st,st],Qt=$.geometry.attributes.position.count,Yt=new Float32Array(Qt*3);for(let mt=0;mt<Qt;mt++)zt[Math.floor(mt/4)].toArray(Yt,mt*3);$.geometry.setAttribute("color",new fe(Yt,3));let Z=(mt,bt,vt,Nt,oe,L="coverWood")=>{f(_+(G?mt:bt),w+(G?bt:mt),G?vt:.018,G?.018:vt,oe,Nt,L)},tt=(G?F:D)/2;for(let mt of[-1,1]){let bt=mt*(tt+.004);Z(0,bt,z,.07,B),Z(0,bt,z,O?.09:.055,B+U-(O?.09:.055),O?"coverWood":"coverStone");for(let Nt of[-1,1])Z(Nt*(z/2-.035),bt,.07,U,B);let vt=O?Math.max(2,Math.round(z/.9)):2;for(let Nt=1;Nt<vt;Nt++)Z(-z/2+z*Nt/vt,bt,.025,U-.1,B+.05);for(let Nt=0;Nt<vt;Nt++){let oe=-z/2+z*(Nt+.5)/vt;Z(oe,bt+mt*.012,.14,.018,B+(O?1.14:.76),"brass")}}return $},m=(y,_,w,D,F)=>{let B=d("hotel-ceiling",y,_,w,D,F,.18,"ceiling");B.castShadow=!1},p=(y,_,w)=>s.navigationNodes.push($t(y,_,w)),b=(y,_,w,D,F)=>{let U=s.addBox({x:y,z:_,w,d:D,y:F+.004,h:.008,material:"carpet",edge:null,collide:!1,bullet:!1,shadow:!1}).geometry.attributes.uv;for(let O=0;O<U.count;O++)U.setXY(O,U.getX(O)*w/1.15,U.getY(O)*D/1.15);if(D>w)for(let O of[-1,1])f(y+O*(w/2-.09),_,.035,D,F+.014,.006,"brass");else for(let O of[-1,1])f(y,_+O*(D/2-.09),w,.035,F+.014,.006,"brass")},S=[],v=(y,_,w,D=!0)=>{if(s.addBox({x:y,z:w,y:_,w:1.7,d:.28,h:.055,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),S.push([y,_,w]),D){let F=new Di(15786703,15,15,2);F.position.set(y,_-1,w),s.root.add(F)}},C=(y,_,w,D=1)=>{let F=y+D*1.1;d("hotel-bed-base",F,_+.6,2.1,2.85,w,.35,"wood",1),d("hotel-mattress",F,_+.6,2.12,2.85,w+.35,.25,"linen"),d("hotel-headboard",F,_+2.18,2.4,.13,w,1.25,"wood",1),f(F,_+.2,2.14,2,w+.6,.12,"duvet"),f(F,_-.35,2.15,.32,w+.725,.02,"brass");for(let B of[-.51,.51])f(F+B,_+1.55,.86,.55,w+.6,.15,"linen");for(let B of[-1.5,1.5])d("guest-bedside-table",F+B,_+1.75,.55,.65,w,.53,"wood",1),f(F+B,_+1.75,.21,.2,w+.53,.04,"brass"),f(F+B,_+1.75,.05,.05,w+.57,.25,"brass"),f(F+B,_+1.75,.3,.3,w+.82,.25,"light");d("guest-wardrobe",y-D*1.65,_-2.05,1.15,1.45,w,2.4,"wood",1);for(let B of[-.28,.28])f(y-D*1.65+B,_-1.31,.018,.025,w+.9,.42,"brass");d("guest-tv-cabinet",F,_-2.55,2.15,.52,w,.65,"wood",1),d("guest-television",F,_-2.76,1.92,.1,w+1,1.12,"dark"),f(F,_-2.699,1.79,.012,w+1.065,.99,"tvScreen"),f(F+.55,_-2.48,.08,.22,w+.65,.022,"dark"),d("guest-desk",y-D*1.45,_+2.4,1.55,.65,w,.76,"wood",1),f(y-D*1.45,_+2.4,1.6,.68,w+.76,.04,"brass"),f(y-D*1.45,_+2.4,.35,.25,w+.8,.02,"linen"),f(y,_,5.5,5.5,w+.014,.008,"roomRug");for(let B of[-2.83,2.83])f(y,_+B,5.7,.13,w+3.35,.16,"brass")},E=(y,_,w,D,F)=>{let B=_+y*3;D>0&&d("guest-room-floor",B,w,6,6,0,D,"floor"),g("guest-room-back",_+y*6,w,.35,6,D),g("guest-room-divider",B,w-3,6,.35,D),g("guest-room-divider",B,w+3,6,.35,D),g("guest-door-lintel",_,w,.35,2.8,D+2.6,1),m(B,w,6,6,D+3.6),C(B,w,D,y),s.addSign(String(F),"GUEST SUITE",$t(_-y*.2,D+2.95,w),[1.7,.42],y>0?-Math.PI/2:Math.PI/2),s.addAccent(_-y*.19,D+1.25,w+1.4,.025,2.4,.035,"redSoft"),p(_+y*2,D,w),p(_-y*.7,D,w),p(_+y*.7,D,w)},R=(y,_,w,D,F,B=[])=>{let U=w;for(let O of[...B].sort((G,z)=>G-z)){let G=O-1.4;G>U&&g(y,_,(U+G)/2,.35,G-U,F),U=O+1.4}U<D&&g(y,_,(U+D)/2,.35,D-U,F)};d("floor",0,0,52,132,-.5,.5,"floor"),g("starting-suite-west",-4.5,57,.35,10),g("starting-suite-east",4.5,57,.35,10),g("starting-suite-south",0,62,9.35,.35),g("starting-suite-north",-1.9,52,5.2,.35),g("starting-suite-north",3.9,52,1.2,.35),g("starting-suite-lintel",2,52,2.6,.35,2.6,1),g("suite-vestibule-partition",-1.65,54,5.7,.35),m(0,57,9,10,3.6),C(-1,57,0,-1),b(2.5,57.5,1.2,8.5,0),s.addSign("900","GUEST SUITE",$t(.1,2.9,51.78),[1.6,.42],Math.PI),v(0,3.25,57),p(2,0,52.5),p(2,0,55),p(2,0,58),m(0,33,6,38,3.6),m(3,14,12,8,3.6),R("lobby-west-wall",-3,10,52,0,[24,34,44]),R("lobby-east-wall",3,18,52,0,[24,34,44]),g("lobby-turn-north",3,10,12,.35),g("lobby-turn-south",9,18,12,.35),g("lobby-turn-east",15,14,.35,8);for(let[y,_]of[44,34,24].entries())E(-1,-3,_,0,901+y*2),E(1,3,_,0,902+y*2);b(0,33,2.5,38,0),b(6,14,12,2.5,0),x("lobby-sight-breaker",-1.2,38,3,.7,0,2.3),x("lobby-sight-breaker",1.2,28,3,.7,0,2.3);for(let[y,_]of[[-2.1,48],[-2.1,45],[2.1,32],[2.1,23],[-2.1,16],[10,16.6]])x("luggage-cart",y,_,1.2,.85);d("east-gallery-floor",12,-14,8,40,0,3,"floor"),d("banquet-floor",0,-30,32,8,0,3,"floor"),d("upper-gallery-floor",-12,-51,8,26,0,6,"floor"),d("upper-stairwell-floor",-12,-34,8,8,0,3,"floor");for(let y=0;y<15;y++){let _=(y+1)*.2,w=8/15;d(`hotel-east-step-${y}`,12,14-(y+.5)*w,4.8,w+.012,0,_,"concreteLight"),d(`hotel-upper-step-${y}`,-12,-30-(y+.5)*w,4.8,w+.012,3,_,"concreteLight"),s.addAccent(12,_+.008,14-y*w,4.5,.01,.03,"redSoft"),s.addAccent(-12,3+_+.008,-30-y*w,4.5,.01,.03,"redSoft")}g("east-stair-west",9,10,.35,8,0,6.6),g("east-stair-east",15,10,.35,8,0,6.6),m(12,10,6,8,6.6),R("east-gallery-west",9,-27,6,3,[0,-12,-24]),R("east-gallery-east",15,-33,6,3,[0,-12,-24]);for(let[y,_]of[0,-12,-24].entries())E(-1,9,_,3,907+y*2),E(1,15,_,3,908+y*2);m(12,-13.5,6,39,6.6),m(3,-30,24,6,6.6),g("banquet-south",-3,-27,24,.35,3),g("banquet-north",3,-33,24,.35,3),g("banquet-west",-15,-28.5,.35,3,3),b(12,-14,2.5,40,3),b(0,-28.5,30,2.5,3),x("east-sight-breaker",10.7,-4,3,.7,3,2.3),x("east-sight-breaker",13.3,-16,3,.7,3,2.3),x("banquet-partition",2,-31.5,.7,3.8,3,2.35);for(let[y,_]of[[9.9,3],[14.1,-9],[14.1,-22],[10,-32],[-3,-32],[-8,-32]])x("hotel-console",y,_,1.2,.8,3);g("upper-stair-west",-15,-34,.35,8,3,6.6),g("upper-stair-east",-9,-36,.35,4,3,6.6),m(-12,-34,6,8,9.6),R("upper-west-wall",-15,-64,-38,6,[-44,-54]),R("upper-east-wall",-9,-64,-38,6),E(-1,-15,-44,6,913),E(-1,-15,-54,6,914),g("exit-end-wall",-12,-64,6.35,.35,6),m(-12,-51,6,26,9.6),b(-12,-51,2.5,25,6),x("upper-sight-breaker",-13.7,-46,3.4,.7,6,2.3),x("upper-sight-breaker",-10.3,-55,3.4,.7,6,2.3);for(let[y,_]of[[-14.1,-40],[-9.9,-50],[-14.1,-60]])x("luggage-cart",y,_,1.2,.85,6);d("exit-door",-12,-63.72,2.8,.1,6,2.6,"dark"),s.addAccent(-12,9.45,-63.57,2.8,.08,.04,"exit"),s.addAccent(-12,6.02,-62.5,2.8,.025,1.7,"exit"),s.addSign("SAFE EXIT","REACH THE DOOR",$t(-12,9,-63.55),[4.5,1.05]);for(let[y,_]of[48,40,32,24,16].entries())v(0,3.25,_,y%2===0);for(let[y,_]of[4,-4,-12,-20,-28].entries())v(12,6.25,_,y%2===0);v(0,6.25,-29),v(-12,9.25,-33);for(let[y,_]of[-40,-48,-56,-62].entries())v(-12,9.25,_,y%2===0);{let y=document.createElement("canvas");y.width=128,y.height=64;let _=y.getContext("2d"),w=_.createRadialGradient(64,32,0,64,32,64);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.22,"rgba(255,255,255,0.5)"),w.addColorStop(.55,"rgba(255,255,255,0.13)"),w.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=w,_.fillRect(0,0,128,64);let D=new Ze(y);D.colorSpace=he;let F=S.map(([U,O,G])=>{let z=new pi(3.6,1.8);return z.rotateX(Math.PI/2),z.translate(U,O-.012,G),z}),B=new Zt(xi(F),new pe({map:D,color:16770760,transparent:!0,opacity:.55,blending:si,depthWrite:!1,side:ke,toneMapped:!1,fog:!1}));B.name="hotel-lamp-halo",B.renderOrder=1,s.root.add(B)}s.scene.add(new Xn(13688043,3158072,2)),s.scene.add(new qn(14010814,1.2)),s.scene.fog=new Hn(1381661,.012),s.scene.background=new Lt(1381661),s.addSign("HOTEL","09 / GUEST CORRIDORS",$t(0,2.5,10.23),[5,1.2]),s.addSign("STAIRS","UP / EXIT ROUTE",$t(14.78,2.7,14),[3.6,.9],-Math.PI/2),s.addSign("EXIT <","WEST STAIR",$t(12,5.5,-32.75),[5,1.2]),s.addSign("BANQUET","WEST WING",$t(0,5.5,-27.23),[5,1.2],Math.PI),s.addSign("STAIRS","UP / SAFE EXIT",$t(-14.75,5.6,-28),[3.5,.9],Math.PI/2);for(let y of[48,38,28])for(let _ of[-2.77,2.77])d("wall-panel",_,y,.025,3.8,.3,1.8,"wood");s.route.forEach(y=>{I(y)&&p(y.x,y.y,y.z)});for(let y of[44,34,24])p(0,0,y);for(let y of[0,-12,-24])p(12,3,y);p(-14,6,-44),p(-12,6,-44),p(-14,6,-54);for(let[y,_]of u){let w=new Mr(new ne(1,1,1),s.materials[y],_.length),D=new Wt,F=new _e;_.forEach(([B,U,O,G,z,$],st)=>w.setMatrixAt(st,D.compose($t(B,U,O),F,$t(G,z,$)))),w.name=`hotel-detail-${y}`,w.receiveShadow=!0,s.root.add(w)}function I(y){return!(y.y===0&&y.z<14||y.y===3&&y.x===-12&&y.z<-29)}}var $t,Ud,Nd=Me(()=>{Ve();qs();$t=(s,t,e)=>new A(s,t,e),Ud=[$t(-2.7,0,60),$t(0,0,60.5),$t(2,0,60.5),$t(2,0,58),$t(2,0,54.5),$t(2,0,51),$t(1.8,0,44),$t(1.8,0,35),$t(-1.8,0,33),$t(-1.8,0,24),$t(0,0,20),$t(0,0,14),$t(12,0,14.5),$t(12,3,5),$t(13.8,3,2),$t(13.8,3,-7),$t(10.2,3,-10),$t(10.2,3,-20),$t(12,3,-24),$t(12,3,-28),$t(2,3,-28),$t(-12,3,-28),$t(-12,3,-29),$t(-12,6,-39),$t(-10,6,-42),$t(-10,6,-49),$t(-14,6,-51),$t(-14,6,-58),$t(-12,6,-62.5)]});function Rn(s,t,e,i=.19,n=!1){if(e.lengthSq()<1e-12)return 1;let r=1;for(let o of s.colliders){if(n&&!o.bullet)continue;let a=0,c=r;for(let[l,h,u]of[["x","minX","maxX"],["y","minY","maxY"],["z","minZ","maxZ"]]){let f=o[h]-i,d=o[u]+i;if(Math.abs(e[l])<1e-9){if(t[l]<f||t[l]>d){a=2;break}}else{let g=(f-t[l])/e[l],x=(d-t[l])/e[l];if(g>x&&([g,x]=[x,g]),a=Math.max(a,g),c=Math.min(c,x),a>c)break}}a<=c&&c>=0&&a<=r&&(r=Math.max(0,a-.004))}return r}function Bd(s,t,e,i,n=.52){let r=e.clone().multiplyScalar(i*n);return r.y=-Math.abs(i)*.06,r.multiplyScalar(Rn(s,t,r))}function Od(s,t){return new A(s.z-t.z,0,t.x-s.x).normalize()}function ul(s,t,e,i){let n=e.clone().multiplyScalar(i*.52);n.y=-Math.abs(i)*.03+.66*(Math.cos(i*.55)-1);let r=Rn(s,t,n),o=i*r;return n.copy(e).multiplyScalar(o*.52),n.y=-Math.abs(o)*.03+.66*(Math.cos(o*.55)-1),n}var Gr=Me(()=>{Ve()});function dn(s,t,e=.3,i=1.8){return Math.abs(s.walkableTop(t.x,t.z,e,t.y+.02)-t.y)>.03?!1:!s.colliders.some(n=>{if(!s.verticalOverlap(n,t.y,i,.02))return!1;let r=Math.max(n.minX,Math.min(n.maxX,t.x)),o=Math.max(n.minZ,Math.min(n.maxZ,t.z));return(t.x-r)**2+(t.z-o)**2<e*e})}function Ki(s,t,e,i=.3){let n=Math.max(1,Math.ceil(t.distanceTo(e)/.2)),r=new A;for(let o=0;o<=n;o++)if(r.lerpVectors(t,e,o/n),!dn(s,r,i))return!1;return!0}function zd(s,t,e,i,n=.3,r=null){let o=null,a=l=>l.x>=i[0]&&l.x<=i[1]&&l.z>=i[2]&&l.z<=i[3],c=(l,h)=>l.clone().add(new A(0,h,0));for(let l of s.colliders){if(r?.has(l))continue;let h=l.maxY-t.y,u=l.maxX-l.minX,f=l.maxZ-l.minZ;if(!l.bullet||l.minY>t.y+.03||h<1||h>3.3||u>8||f>8||/step|railing/.test(l.name))continue;let d=new A((l.minX+l.maxX)/2,t.y,(l.minZ+l.maxZ)/2);if(d.distanceTo(t)>9)continue;let g=d.clone().sub(e);g.y=0,g.normalize();for(let[x,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let p=new A(x,0,m),b=new A(-m,0,x);if(p.dot(g)<.2)continue;let S=x?u/2:f/2,v=x?f/2:u/2,C=d.clone().addScaledVector(p,S+n+.055);if(!a(C)||!dn(s,C,n))continue;let E=s.lineOfSight(c(C,1.85),e)||s.lineOfSight(c(C,1.15),e);if(!s.lineOfSight(c(C,E?1.07:1.85),e)&&!s.lineOfSight(c(C,E?.37:1.15),e))for(let R of[-1,1])for(let I of[-.1,n+.35]){let y=C.clone().addScaledVector(b,R*(v+I));if(!a(y)||!dn(s,y,n))continue;let _=Od(y,e),w=Math.sign(_.dot(b)*R),D=ul(s,c(y,1.66),_,w);if(Math.abs(D.dot(_))<.42)continue;let F=c(y,1.66).add(D),B=D.dot(_)/.52,U=c(y,1-Math.abs(B)*.03+.24*Math.cos(B*.55)).addScaledVector(_,B*.52-.42*Math.sin(B*.55));if(!s.lineOfSight(F,e)||!s.lineOfSight(U,e)||!Ki(s,C,y,n))continue;let O=y.clone().addScaledVector(p,-(S*2+n*2+.15)),G=[[C],[y,C]];a(O)&&G.push([O,y,C]);for(let z of G){let $=t,st=0,pt=!0;for(let zt of z){if(!Ki(s,$,zt,n)){pt=!1;break}st+=$.distanceTo(zt),$=zt}if(!pt)continue;let Pt=st+C.distanceTo(y)*.45+(E?.3:0);(!o||Pt<o.score)&&(o={box:l,hide:C,peek:y,lean:w,path:z,crouch:E,score:Pt,threat:e.clone()})}}}}return o}var rh=Me(()=>{Ve();Gr()});function fl(s,t,e){return Math.max(t,Math.min(e,s))}function dl(s,t,e,i){let n=fl(s,i.minX,i.maxX),r=fl(t,i.minZ,i.maxZ),o=s-n,a=t-r;return o*o+a*a<e*e}function Cy(s){let t=s.map(l=>l.geometry.clone().applyMatrix4(l.matrixWorld)),e=new Set,i=0,n=0;for(let l of t){for(let h in l.attributes)e.add(h);i+=l.attributes.position.count,n+=l.index?l.index.count:l.attributes.position.count}let r=new le;for(let l of e){let h=t[0].attributes[l].itemSize,u=new Float32Array(i*h),f=0;for(let d of t){let g=d.attributes.position.count,x=d.attributes[l];x?u.set(x.array,f):l==="color"&&u.fill(1,f,f+g*h),f+=g*h}r.setAttribute(l,new fe(u,h))}let o=i>65535?new Uint32Array(n):new Uint16Array(n),a=0,c=0;for(let l of t){let h=l.attributes.position.count;if(l.index){let u=l.index.array;for(let f=0;f<u.length;f++)o[c+f]=u[f]+a;c+=u.length}else{for(let u=0;u<h;u++)o[c+u]=a+u;c+=h}a+=h,l.dispose()}return r.setIndex(new fe(o,1)),r}function ah(s,t="hotel"){return new oh(s,t)}var jM,oh,Hd=Me(()=>{Ve();Nd();rh();jM=new A(0,1,0);oh=class{constructor(t,e="hotel"){this.scene=t;let i=new Set(t.children);this.id=e,this.objective=e==="hotel"?"escape":"eliminate",this.root=new ge,this.root.name="interior",t.add(this.root),this.colliders=[],this.bulletMeshes=[],this.raycaster=new wn,this.raycaster.far=140,this.dust=null,this.fixtureLights=[],this.materials=this.createMaterials(),this.spawn=new A(0,0,20),this.spawnYaw=0,this.time=0,this.collecting=!0,this.staticMeshes=[],this.staticLines=[],this.contactBoxes=[],e==="hotel"?Fd(this):this.build(),this.collecting=!1,this.buildContactShadows(),this.batchStatic(),this.sceneObjects=t.children.filter(n=>!i.has(n)),this.root.name=e,this.scene.updateMatrixWorld(!0),this.navigationNodes=(this.navigationNodes||[]).filter(n=>dn(this,n)),this.navigationEdges=this.navigationNodes.map((n,r)=>this.navigationNodes.flatMap((o,a)=>a!==r&&n.y===o.y&&n.distanceTo(o)<16&&Ki(this,n,o)?[a]:[]))}createMaterials(){let t={polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1},e=(i,n=.82,r=.08)=>new Ee({color:i,roughness:n,metalness:r,flatShading:!0,...t});return{floor:new Ee({color:1646891,roughness:.93,metalness:.1,...t}),concrete:e(3160388,.88,.06),concreteLight:e(3884626,.8,.08),dark:e(724756,.85,.12),crate:e(1712168,.6,.22),crateWarm:e(2369839,.56,.2),rail:e(2239028,.55,.35),pillar:e(1185566,.8,.1),red:new pe({color:16720957,toneMapped:!1}),redSoft:new pe({color:16720957,transparent:!0,opacity:.55,toneMapped:!1,depthWrite:!1}),light:new pe({color:15329247,toneMapped:!1}),glass:new Ee({color:1779250,roughness:.15,metalness:.45,transparent:!0,opacity:.42}),edgeCool:new Ue({color:10925764,transparent:!0,opacity:.36,depthWrite:!1}),edgeDim:new Ue({color:7175565,transparent:!0,opacity:.25,depthWrite:!1}),edgeBright:new Ue({color:14213347,transparent:!0,opacity:.52,depthWrite:!1}),edgeRed:new Ue({color:16724040,transparent:!0,opacity:.75,depthWrite:!1})}}addCollider(t,e,i,n,r,o,a=!1,c=null,l=""){let h={minX:t,maxX:e,minY:i,maxY:n,minZ:r,maxZ:o,bullet:a,name:l};return this.colliders.push(h),a&&c&&this.bulletMeshes.push(c),h}addBox({x:t,z:e,y:i=0,w:n,h:r,d:o,material:a="concrete",edge:c="edgeCool",collide:l=!0,bullet:h=!0,shadow:u=!0,name:f="",rotationY:d=0,contact:g=0,reach:x=0}){let m=new Zt(new ne(n,r,o),this.materials[a]||this.materials.concrete);if(m.position.set(t,i+r/2,e),m.rotation.y=d,m.castShadow=u,m.receiveShadow=!0,m.name=f||"box",this.root.add(m),this.collecting&&g>0&&!d&&this.contactBoxes.push({x:t,z:e,y:i,w:n,d:o,strength:g,reach:x||.24+.14*Math.min(1,Math.min(n,o)/1.2)}),c){let p=new Li(m.geometry,25),b=new di(p,this.materials[c]);b.renderOrder=2,m.add(b),this.collecting&&this.staticLines.push(b)}if(this.collecting&&this.staticMeshes.push(m),l){let p=Math.abs(Math.cos(d)),b=Math.abs(Math.sin(d)),S=(n*p+o*b)/2,v=(n*b+o*p)/2;this.addCollider(t-S,t+S,i,i+r,e-v,e+v,h,m,f)}return m}addAccent(t,e,i,n,r,o,a="red"){let c=new Zt(new ne(n,r,o),this.materials[a]);return c.position.set(t,e,i),c.renderOrder=3,this.root.add(c),this.collecting&&this.staticMeshes.push(c),c}buildContactShadows(){let t=this.contactBoxes;if(this.contactBoxes=[],!t.length)return;let e=[],i=[],n=[],r=[],o=(g,x,m,p,b,S,v,C,E,R)=>{let I=e.length/3;e.push(g,b,x,g,b,p,m,b,p,m,b,x),i.push(...v,...C,...E,...R);for(let y=0;y<4;y++)n.push(0,0,0,S);r.push(I,I+1,I+2,I,I+2,I+3)},a=.026,c=1/3,l=2/3,h=(g,x,m)=>this.colliders.some(p=>Math.abs(p.maxY-m)<.06&&g>=p.minX&&g<=p.maxX&&x>=p.minZ&&x<=p.maxZ);for(let g of t){let x=g.x-g.w/2,m=g.x+g.w/2,p=g.z-g.d/2,b=g.z+g.d/2,S=g.reach,v=S/2,C=g.y+a,E=g.strength,R=h(m+v,g.z,g.y)&&h(x-v,g.z,g.y),I=h(g.x,b+v,g.y)&&h(g.x,p-v,g.y);R&&(o(m,p,m+S,b,C,E,[l,c],[l,l],[1,l],[1,c]),o(x-S,p,x,b,C,E,[0,c],[0,l],[l,l],[l,c])),I&&(o(x,b,m,b+S,C,E,[c,l],[c,1],[l,1],[l,l]),o(x,p-S,m,p,C,E,[c,0],[c,l],[l,l],[l,0])),R&&I&&h(m+v,b+v,g.y)&&h(x-v,b+v,g.y)&&h(m+v,p-v,g.y)&&h(x-v,p-v,g.y)&&(o(m,b,m+S,b+S,C,E,[l,l],[l,1],[1,1],[1,l]),o(x-S,b,x,b+S,C,E,[0,l],[0,1],[l,1],[l,l]),o(m,p-S,m+S,p,C,E,[l,0],[l,l],[1,l],[1,0]),o(x-S,p-S,x,p,C,E,[0,0],[0,l],[l,l],[l,0]))}let u=new le;u.setAttribute("position",new te(e,3)),u.setAttribute("uv",new te(i,2)),u.setAttribute("color",new te(n,4)),u.setIndex(r);let f=new pe({color:0,alphaMap:this.makeContactTexture(),transparent:!0,opacity:.64,depthWrite:!1,vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),d=new Zt(u,f);d.name="contact-shadows",d.renderOrder=.5,this.root.add(d)}makeContactTexture(){let n=document.createElement("canvas");n.width=n.height=96;let r=n.getContext("2d");r.fillStyle="#000",r.fillRect(0,0,96,96);let o=(c,l,h,u,f,d,g)=>{let x=r.createRadialGradient(c,l,h,c,l,h+32);for(let m of[0,.2,.4,.6,.8,1]){let p=Math.round(255*(1-m)**2);x.addColorStop(m,`rgb(${p},${p},${p})`)}r.fillStyle=x,r.fillRect(u,f,d,g)};for(let[c,l,h,u]of[[32,32,0,0],[64,32,64,0],[32,64,0,64],[64,64,64,64]])o(c,l,0,h,u,32,32);o(1.5*32,1032,1e3,32,0,32,32),o(1.5*32,-936,1e3,32,64,32,32),o(1032,1.5*32,1e3,0,32,32,32),o(-936,1.5*32,1e3,64,32,32,32);let a=new Ze(n);return a.generateMipmaps=!1,a.minFilter=Xe,a}batchStatic(){let t=this.staticMeshes,e=this.staticLines;this.staticMeshes=[],this.staticLines=[];let i=new Map;for(let o of t){o.updateWorldMatrix(!0,!1);let a=`${o.material.uuid}|${o.castShadow?1:0}${o.receiveShadow?1:0}|${o.renderOrder}`;i.has(a)||i.set(a,[]),i.get(a).push(o)}for(let o of i.values()){let a=o[0],c=new Zt(Cy(o),a.material);c.name=`static-${a.name}`,c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.renderOrder=a.renderOrder,this.root.add(c)}let n=new Map;for(let o of e)o.updateWorldMatrix(!0,!1),n.has(o.material)||n.set(o.material,[]),n.get(o.material).push(o);let r=new A;for(let[o,a]of n){let c=a.reduce((d,g)=>d+g.geometry.attributes.position.count,0),l=new Float32Array(c*3),h=0;for(let d of a){let g=d.geometry.attributes.position;for(let x=0;x<g.count;x++)r.fromBufferAttribute(g,x).applyMatrix4(d.matrixWorld).toArray(l,h+x*3);h+=g.count*3,d.removeFromParent(),d.geometry.dispose()}let u=new le;u.setAttribute("position",new fe(l,3));let f=new di(u,o);f.name="static-edges",f.renderOrder=2,this.root.add(f)}for(let o of t)o.visible=!1}addRailing(t,e,i,n,r,{height:o=1,axis:a="x",gapEvery:c=2.2}={}){let l=a==="x"?i:n,h=a==="x",u=.055;for(let g of[o,o*.48]){let x=new Zt(new ne(h?l:u,u,h?u:l),this.materials.rail);x.position.set(t,r+g,e),x.castShadow=!1,x.receiveShadow=!1,this.root.add(x),this.collecting&&this.staticMeshes.push(x)}let f=Math.max(2,Math.round(l/c));for(let g=0;g<=f;g++){let x=g/f-.5,m=h?t+x*l:t,p=h?e:e+x*l,b=new Zt(new ne(.065,o,.065),this.materials.rail);b.position.set(m,r+o/2,p),this.root.add(b),this.collecting&&this.staticMeshes.push(b)}let d=.1;this.addCollider(t-(h?i/2:d),t+(h?i/2:d),r,r+o,e-(h?d:n/2),e+(h?d:n/2),!1,null,"railing")}addGrid(t,e,i,n,r,o,a,c){let l=[];for(let d=t;d<=e+.001;d+=o)l.push(d,r,i,d,r,n);for(let d=i;d<=n+.001;d+=o)l.push(t,r,d,e,r,d);let h=new le;h.setAttribute("position",new te(l,3));let u=new Ue({color:a,transparent:!0,opacity:c,depthWrite:!1}),f=new di(h,u);return f.renderOrder=1,this.root.add(f),f}addCircleLine(t,e,i,n,r=9148838,o=.22,a=96){let c=[];for(let f=0;f<=a;f++){let d=f/a*Math.PI*2;c.push(new A(t+Math.cos(d)*n,i,e+Math.sin(d)*n))}let l=new le().setFromPoints(c),h=new Ue({color:r,transparent:!0,opacity:o,depthWrite:!1}),u=new kn(l,h);return this.root.add(u),u}addBodyOutline(t,e,i=0){let n=[],r=(l,h)=>{let u=Math.cos(i),f=Math.sin(i);n.push(new A(t+l*u-h*f,.012,e+l*f+h*u))};for(let l=0;l<=18;l++){let h=l/18*Math.PI*2;r(Math.cos(h)*.22,Math.sin(h)*.22-.95)}r(-.38,-.66),r(-.38,.12),r(.38,.12),r(.38,-.66),r(-.38,-.66),r(-.38,.1),r(-.7,.92),r(-.16,.92),r(0,.1),r(.16,.92),r(.7,.92),r(-.38,-.55),r(-1.05,-.1),r(.38,-.55),r(1.05,-.18);let o=new le().setFromPoints(n),a=new Ue({color:13092024,transparent:!0,opacity:.2,depthWrite:!1}),c=new kn(o,a);this.root.add(c)}makeSignTexture(t,e){let i=document.createElement("canvas");i.width=1024,i.height=256;let n=i.getContext("2d");n.clearRect(0,0,i.width,i.height),n.textBaseline="middle",n.fillStyle="#e9e7df",n.font='600 132px "Bahnschrift", "Segoe UI", sans-serif',n.letterSpacing="14px",n.fillText(t,16,116),n.fillStyle="#ff3048",n.fillRect(16,193,110,5),n.fillStyle="rgba(233,231,223,0.6)",n.font='34px "Cascadia Mono", Consolas, monospace',n.letterSpacing="8px",n.fillText(e,146,196);let r=new Ze(i);return r.colorSpace=he,r.anisotropy=4,r}addSign(t,e,i,n,r=0){let o=this.makeSignTexture(t,e),a=new pe({map:o,transparent:!0,depthWrite:!1,toneMapped:!1,side:ke}),c=new Zt(new pi(n[0],n[1]),a);return c.position.copy(i),c.rotation.y=r,c.renderOrder=4,this.root.add(c),c}build(){let e=(a,c,l,h,u,f=0,d=9.4-f)=>this.addBox({x:c,z:l,w:h,d:u,y:f,h:d,material:"concrete",edge:"edgeCool",name:a,contact:f===0||f===3?.6:0,reach:.26}),i=(a,c,l,h,u,f=0,d=1.18)=>this.addBox({x:c,z:l,w:h,d:u,y:f,h:d,material:"concreteLight",edge:"edgeBright",name:a,contact:1}),n=(a,c,l=0,h=1.6)=>this.addBox({x:a,z:c,y:l,w:1.5,d:1.5,h,material:"crateWarm",edge:"edgeBright",name:"crate",contact:1});this.addBox({x:0,z:0,y:-.5,w:40,d:48,h:.5,material:"floor",edge:null,name:"floor"}),e("north-wall",0,-24,40.8,.8),e("south-wall",0,24,40.8,.8),e("west-wall",-20,0,.8,48),e("east-wall",20,0,.8,48),e("ceiling",0,0,40,48,9.4,.35),e("reception-ceiling",0,19,39.2,9.5,3.8,.2),e("lobby-ceiling",0,3,10,22,4,.2),e("archive-ceiling-south",-12.5,6,14.5,16,3.6,.2),e("archive-ceiling-north",-12.5,-9,14.5,14,3.6,.2),e("service-ceiling",12.5,7,14.5,14,3.6,.2),this.addGrid(-19,19,-23,23,.003,2,11846348,.1),e("reception-west",-11.5,14,17,.5),e("reception-east",11.5,14,17,.5),e("reception-lintel",0,14,6,.5,2.8),i("reception-desk",-7,18,4.2,1.1),i("reception-bench",8,20.5,4,.8,0,.7),e("entry-door",0,23.5,3,.16,0,2.8),this.addAccent(0,2.5,23.39,2.7,.035,.025);for(let a of[-5,5])e(`room-spine-${a}-south`,a,10,.5,8),e(`room-spine-${a}-middle`,a,-2,.5,8),e(`room-spine-${a}-north`,a,-13,.5,6),e(`room-lintel-${a}-south`,a,4,.5,4,2.8),e(`room-lintel-${a}-north`,a,-8,.5,4,2.8),this.addAccent(a+(a<0?.26:-.26),1.4,6.15,.025,2.5,.035,"redSoft");e("archive-divider-west",-18,-2,4,.5),e("archive-divider-east",-8.5,-2,7,.5),e("archive-door-lintel",-14,-2,4,.5,2.8),e("service-divider-west",7,0,4,.5),e("service-divider-east",13.5,0,1,.5),e("service-stair-wall",19,0,2,.5),e("service-door-lintel",11,0,4,.5,2.8),e("service-stair-lintel",16,0,4,.5,3.6),e("lobby-baffle",0,7,3.4,.65,0,3.1),this.addAccent(0,1.5,7.34,.04,2.3,.025),i("lobby-cover",-2.9,-3.5,1.3,1.2),i("archive-desk",-12.5,5,4,.8),n(-17,9,0,2.1),n(-9,10),i("archive-back-cover",-15,-7,3.6,.7),n(-8.5,-12,0,2.2),i("service-desk",14.5,4,4,.8),n(17.5,10,0,2),n(8,-4),this.addBox({x:0,z:-20,y:0,w:40,d:8,h:3,name:"north-terrace"}),this.addBox({x:16,z:-11,y:0,w:8,d:10,h:3,name:"east-terrace"}),this.addBox({x:16,z:-20,y:5.7,w:8,d:8,h:.3,name:"upper-catwalk"}),this.addGrid(-19,11,-23,-16.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-15.5,-6.5,3.003,2,11846348,.12),this.addGrid(12.5,19,-23,-16.5,6.003,2,11846348,.12);for(let a=0;a<15;a++){let c=.5333333333333333,l=(a+1)*.2;this.addBox({x:0,z:-8-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`central-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:16,z:2-(a+.5)*c,w:4,d:c+.012,y:0,h:l,name:`east-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addBox({x:4+(a+.5)*c,z:-20,w:c+.012,d:3,y:3,h:l,name:`catwalk-step-${a}`,material:"concreteLight",edge:"edgeDim"}),this.addAccent(0,l+.008,-8-a*c,3.8,.01,.025,"redSoft"),this.addAccent(16,l+.008,2-a*c,3.8,.01,.025,"redSoft")}e("gallery-front-west",-11,-16,18,.45,3),e("gallery-front-east",7,-16,10,.45,3),e("gallery-door-lintel",0,-16,4,.45,5.8),this.addRailing(12,-11,0,10,3,{axis:"z"}),this.addRailing(13,-6,2,0,3),this.addRailing(19,-6,2,0,3),this.addRailing(12,-22.85,0,2.3,6,{axis:"z"}),this.addRailing(12,-17.15,0,2.3,6,{axis:"z"}),this.addRailing(16,-16,8,0,6),i("gallery-cover",-11,-21.7,3.8,.65,3),n(-17,-19,3),i("east-gallery-cover",17.5,-12.7,.65,2.7,3),i("catwalk-cover",16,-22.6,3.6,.65,6,1.22);for(let a of[-16,-4,8,20])this.addBox({x:0,z:a,y:8.95,w:39,d:.22,h:.45,material:"rail",edge:"edgeDim",collide:!1,bullet:!1,shadow:!1});let r=[[0,3.4,19],[0,3.6,10.5],[0,3.6,-3],[-12,3.2,7],[-13,3.2,-9],[13,3.2,7],[16,7.8,-9],[-10,7.8,-20],[16,8.6,-20]];for(let[a,c,l]of r){this.addBox({x:a,z:l,y:c,w:2.4,d:.35,h:.07,material:"light",edge:null,collide:!1,bullet:!1,shadow:!1}),this.addBox({x:a,z:l,y:c+.07,w:.025,d:.025,h:9.4-c-.07,material:"rail",edge:null,collide:!1,bullet:!1,shadow:!1});let h=new Di(14476781,48,18,2);h.position.set(a,c-.15,l),this.root.add(h),this.fixtureLights.push(h)}this.scene.add(new Xn(13228520,2568251,1.6)),this.scene.add(new qn(10793666,.8));let o=new Ur(15134194,1.5);o.position.set(6,9,8),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),o.shadow.camera.left=-24,o.shadow.camera.right=24,o.shadow.camera.top=28,o.shadow.camera.bottom=-28,o.shadow.camera.far=70,o.shadow.normalBias=.025,this.scene.add(o),this.root.getObjectByName("ceiling").castShadow=!1,this.scene.fog=new Hn(1120288,.008),this.scene.background=new Lt(1120288),this.addSign("RECEPTION","01 / PRIVATE FLOOR",new A(0,3.25,14.28),[4.8,.8]),this.addSign("ARCHIVE","02 / WEST WING",new A(-4.73,3.15,4),[2.6,.65],Math.PI/2),this.addSign("SERVICE","03 / EAST WING",new A(4.73,3.15,4),[2.6,.65],-Math.PI/2),this.addSign("GALLERY","+03 / UPPER ACCESS",new A(0,4.2,-23.58),[6,1.5]),this.addSign("CONTROL","+06 / CATWALK",new A(16,7.6,-23.58),[4,1]),this.addBodyOutline(-2.5,10.5,.32)}update(t){this.time+=t,this.dust&&(this.dust.rotation.y+=t*.0035)}verticalOverlap(t,e,i,n){return t.maxY>e+n+.001&&t.minY<e+i-.002}moveHorizontal(t,e,i,n,r,o,a=.42){let c=Math.max(1,Math.ceil(Math.hypot(e,i)/(n*.45))),l=1e-5;for(let h=0;h<c;h++){t.x+=e/c,t.z+=i/c;for(let u=0;u<8;u++){let f=!1;for(let d of this.colliders){if(!this.verticalOverlap(d,o,r,a))continue;let g=fl(t.x,d.minX,d.maxX),x=fl(t.z,d.minZ,d.maxZ),m=t.x-g,p=t.z-x,b=m*m+p*p;if(!(b>=n*n)){if(b>1e-12){let S=Math.sqrt(b),v=(n-S+l)/S;t.x+=m*v,t.z+=p*v}else{let v=[[t.x-d.minX,d.minX-n-l,null],[d.maxX-t.x,d.maxX+n+l,null],[t.z-d.minZ,null,d.minZ-n-l],[d.maxZ-t.z,null,d.maxZ+n+l]].reduce((C,E)=>C[0]<E[0]?C:E);v[1]!==null?t.x=v[1]:t.z=v[2]}f=!0}}if(!f)break}}}walkableTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.035||dl(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}landingTop(t,e,i,n){let r=-1/0;for(let o of this.colliders)o.maxY>n+.08||dl(t,e,i,o)&&o.maxY>r&&(r=o.maxY);return r}ceilingHeight(t,e,i,n,r){let o=1/0;for(let a of this.colliders)a.minY<n+.05||a.minY>n+r+.5||dl(t,e,i,a)&&(o=Math.min(o,a.minY));return o}raycastWorld(t,e,i=140){this.raycaster.set(t,e.clone().normalize()),this.raycaster.far=i;let n=this.raycaster.intersectObjects(this.bulletMeshes,!1);return n.length?n[0]:null}lineOfSight(t,e){let i=new A().subVectors(e,t),n=i.length();if(n<.02)return!0;let r=this.raycastWorld(t,i.clone().normalize(),n+.25);return!r||r.distance>=n-.08}surfaceAt(t,e,i=7){let n=0;for(let r of this.colliders)r.maxY>i+.05||dl(t,e,.25,r)&&r.maxY>n&&(n=r.maxY);return n}findRoute(t,e,i){let n=e.clone();n.y=t.y;let r=g=>g.x>=i[0]&&g.x<=i[1]&&g.z>=i[2]&&g.z<=i[3];if(r(n)&&Ki(this,t,n))return[n];let o=this.navigationNodes,a=o.map(g=>g.y===t.y&&r(g)),c=o.map(()=>1/0),l=o.map(()=>-1),h=new Set;o.forEach((g,x)=>{a[x]&&Ki(this,t,g)&&(c[x]=t.distanceTo(g))});let u=-1,f=1/0;for(let g=0;g<o.length;g++){let x=-1;if(c.forEach((b,S)=>{!h.has(S)&&Number.isFinite(b)&&(x<0||b<c[x])&&(x=S)}),x<0)break;h.add(x);let m=r(n)&&dn(this,n)&&Ki(this,o[x],n),p=c[x]+o[x].distanceTo(n)*(m?1:3)+(m?0:100);p<f&&(f=p,u=x);for(let b of this.navigationEdges[x]){if(!a[b])continue;let S=c[x]+o[x].distanceTo(o[b]);S<c[b]&&(c[b]=S,l[b]=x)}}if(u<0)return[];let d=[];for(let g=u;g>=0;g=l[g])d.unshift(o[g].clone());return r(n)&&dn(this,n)&&Ki(this,d.at(-1),n)&&d.push(n),d}atExit(t){let e=this.exit;return!!e&&Math.abs(t.y-e.y)<.35&&t.x>=e.minX&&t.x<=e.maxX&&t.z>=e.minZ&&t.z<=e.maxZ}exitDistance(t){if(!this.route)return 0;let e=1/0,i=0,n=0;for(let r=this.route.length-2;r>=0;r--){let o=this.route[r],a=this.route[r+1],c=a.clone().sub(o),l=c.length(),h=Math.max(0,Math.min(1,t.clone().sub(o).dot(c)/(l*l))),u=t.distanceTo(o.clone().addScaledVector(c,h));u<e&&(e=u,i=n+l*(1-h)),n+=l}return Math.ceil(i)}dispose(){let t=new Set,e=new Set,i=new Set;for(let n of this.sceneObjects)n.traverse(r=>{if(r.geometry&&t.add(r.geometry),r.material)for(let o of Array.isArray(r.material)?r.material:[r.material])e.add(o);r.isLight&&r.dispose?.()}),this.scene.remove(n);for(let n of Object.values(this.materials))e.add(n);for(let n of e){for(let r of Object.values(n))r?.isTexture&&i.add(r);n.dispose()}for(let n of i)n.dispose();for(let n of t)n.dispose()}}});var Py,pl,kd=Me(()=>{Py=new Set(["KeyW","KeyA","KeyS","KeyD","Space","ShiftLeft","ShiftRight","ControlLeft","ControlRight","KeyC","KeyQ","KeyE","KeyR","KeyM","Escape","Tab"]),pl=class{constructor(){this.keys=new Set,this.pressed=new Set,this.mouse=[!1,!1,!1],this.mousePressed=[!1,!1,!1],this.dx=0,this.dy=0,this.locked=!1,this.enabled=!1,window.addEventListener("keydown",t=>{this.enabled&&Py.has(t.code)&&t.preventDefault(),!t.repeat&&(this.keys.add(t.code),this.pressed.add(t.code))}),window.addEventListener("keyup",t=>{this.keys.delete(t.code)}),window.addEventListener("blur",()=>this.clear()),document.addEventListener("mousedown",t=>{t.button<0||t.button>2||!this.locked||!this.enabled||(t.preventDefault(),this.mouse[t.button]=!0,this.mousePressed[t.button]=!0)}),document.addEventListener("mouseup",t=>{t.button<0||t.button>2||(this.mouse[t.button]=!1)}),document.addEventListener("contextmenu",t=>{(this.locked||this.enabled)&&t.preventDefault()}),document.addEventListener("mousemove",t=>{this.locked&&(this.dx+=t.movementX||0,this.dy+=t.movementY||0)})}isDown(t){return this.keys.has(t)}consume(t){return this.pressed.has(t)?(this.pressed.delete(t),!0):!1}consumeMouse(t){return this.mousePressed[t]?(this.mousePressed[t]=!1,!0):!1}consumeMouseDelta(){let t={x:this.dx,y:this.dy};return this.dx=0,this.dy=0,t}clear(){this.keys.clear(),this.pressed.clear(),this.mouse[0]=this.mouse[1]=this.mouse[2]=!1,this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}endFrame(){this.pressed.clear(),this.mousePressed[0]=this.mousePressed[1]=this.mousePressed[2]=!1,this.dx=0,this.dy=0}}});var ml,Vd=Me(()=>{ml=class{constructor(){this.ctx=null,this.master=null,this.compressor=null,this.delay=null,this.delaySend=null,this.noiseBuffer=null,this.muted=!1,this.ambient=null,this.heartTimer=0,this.ready=!1}init(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{this.ctx=new t}catch{return}this.compressor=this.ctx.createDynamicsCompressor(),this.compressor.threshold.value=-18,this.compressor.knee.value=24,this.compressor.ratio.value=5,this.compressor.attack.value=.003,this.compressor.release.value=.22,this.master=this.ctx.createGain(),this.master.gain.value=this.muted?0:.58,this.master.connect(this.compressor),this.compressor.connect(this.ctx.destination),this.delay=this.ctx.createDelay(1),this.delay.delayTime.value=.13;let e=this.ctx.createGain();e.gain.value=.22;let i=this.ctx.createGain();i.gain.value=.16,this.delay.connect(e),e.connect(this.delay),this.delay.connect(i),i.connect(this.master),this.delaySend=this.ctx.createGain(),this.delaySend.gain.value=1,this.delaySend.connect(this.delay),this.noiseBuffer=this.buildNoise(2),this.ready=!0,this.startAmbient()}buildNoise(t){let e=Math.floor(this.ctx.sampleRate*t),i=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return i}get time(){return this.ctx?this.ctx.currentTime:0}makePan(t=0){let e=this.ctx.createStereoPanner();return e.pan.value=Math.max(-1,Math.min(1,t)),e}noise({dur:t=.12,vol:e=.2,freq:i=900,q:n=1,type:r="bandpass",pan:o=0,when:a=0,attack:c=.002,send:l=0,rate:h=1}){if(!this.ready)return;let u=this.time+a,f=this.ctx.createBufferSource();f.buffer=this.noiseBuffer,f.playbackRate.value=h,f.loop=!0;let d=this.ctx.createBiquadFilter();d.type=r,d.frequency.value=i,d.Q.value=n;let g=this.ctx.createGain();g.gain.setValueAtTime(1e-4,u),g.gain.linearRampToValueAtTime(e,u+c),g.gain.exponentialRampToValueAtTime(1e-4,u+t);let x=this.makePan(o);if(f.connect(d),d.connect(g),g.connect(x),x.connect(this.master),l>0){let m=this.ctx.createGain();m.gain.value=l,x.connect(m),m.connect(this.delaySend)}f.start(u),f.stop(u+t+.03)}tone({freq:t=220,endFreq:e=null,dur:i=.2,vol:n=.12,type:r="sine",pan:o=0,when:a=0,attack:c=.003,send:l=0}){if(!this.ready)return;let h=this.time+a,u=this.ctx.createOscillator(),f=this.ctx.createGain();u.type=r,u.frequency.setValueAtTime(t,h),e&&u.frequency.exponentialRampToValueAtTime(Math.max(20,e),h+i),f.gain.setValueAtTime(1e-4,h),f.gain.linearRampToValueAtTime(n,h+c),f.gain.exponentialRampToValueAtTime(1e-4,h+i);let d=this.makePan(o);if(u.connect(f),f.connect(d),d.connect(this.master),l>0){let g=this.ctx.createGain();g.gain.value=l,d.connect(g),g.connect(this.delaySend)}u.start(h),u.stop(h+i+.03)}startAmbient(){if(!this.ready||this.ambient)return;let t=this.time,e=this.ctx.createGain();e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.14,t+3.5),e.connect(this.master);let i=this.ctx.createOscillator();i.type="sine",i.frequency.value=46;let n=this.ctx.createGain();n.gain.value=.075,i.connect(n),n.connect(e);let r=this.ctx.createOscillator();r.type="sine",r.frequency.value=69.1,r.detune.value=5;let o=this.ctx.createGain();o.gain.value=.026,r.connect(o),o.connect(e);let a=this.ctx.createBufferSource();a.buffer=this.noiseBuffer,a.loop=!0;let c=this.ctx.createBiquadFilter();c.type="lowpass",c.frequency.value=240;let l=this.ctx.createGain();l.gain.value=.018,a.connect(c),c.connect(l),l.connect(e);let h=this.ctx.createOscillator();h.frequency.value=.065;let u=this.ctx.createGain();u.gain.value=.012,h.connect(u),u.connect(n.gain),i.start(t),r.start(t),a.start(t),h.start(t),this.ambient={bus:e,drone:i,fifth:r,air:a,lfo:h}}setMuted(t){this.muted=t,this.master&&this.ctx&&(this.master.gain.cancelScheduledValues(this.time),this.master.gain.linearRampToValueAtTime(t?1e-4:.58,this.time+.08))}toggleMute(){return this.setMuted(!this.muted),this.muted}uiClick(){this.tone({freq:820,endFreq:540,dur:.045,vol:.025,type:"square"})}gunshot(t=!0,e=0,i=0){if(this.ready)if(t)this.noise({dur:.16,vol:.36,freq:1100,q:.6,type:"bandpass",send:.35,rate:1.6}),this.noise({dur:.055,vol:.22,freq:3100,q:1.5,type:"highpass",send:.18}),this.tone({freq:120,endFreq:42,dur:.17,vol:.28,type:"sine"}),this.tone({freq:330,endFreq:140,dur:.055,vol:.06,type:"triangle",send:.2}),this.noise({dur:.035,vol:.055,freq:2400,q:2,type:"bandpass",when:.055,pan:.25});else{let n=1/(1+i*.045);this.noise({dur:.19,vol:.3*n,freq:850,q:.55,type:"bandpass",pan:e,send:.55,rate:1.2}),this.tone({freq:90,endFreq:34,dur:.2,vol:.16*n,type:"sine",pan:e,send:.3}),this.noise({dur:.05,vol:.12*n,freq:2800,q:1.4,type:"highpass",pan:e})}}emptyClick(){this.noise({dur:.018,vol:.09,freq:4200,q:4,type:"bandpass"}),this.tone({freq:760,dur:.025,vol:.03,type:"square"})}reload(){this.ready&&(this.noise({dur:.035,vol:.07,freq:1900,q:2.6,type:"bandpass"}),this.noise({dur:.04,vol:.08,freq:1100,q:2,type:"bandpass",when:.28}),this.tone({freq:260,endFreq:180,dur:.045,vol:.04,type:"square",when:.34}),this.noise({dur:.045,vol:.09,freq:2600,q:2.5,type:"bandpass",when:.92}),this.tone({freq:520,endFreq:700,dur:.04,vol:.035,type:"square",when:.98}),this.noise({dur:.03,vol:.055,freq:3600,q:3,type:"bandpass",when:1.17}))}hitmarker(t=!1){this.tone({freq:t?125:100,endFreq:t?54:62,dur:t?.13:.09,vol:t?.1:.07,type:"sine"}),this.noise({dur:t?.08:.055,vol:t?.065:.045,freq:t?440:310,q:.55,type:"lowpass"})}bodyImpact(){this.tone({freq:110,endFreq:65,dur:.12,vol:.11,type:"sine"}),this.noise({dur:.05,vol:.055,freq:500,q:.8,type:"lowpass"})}neutralized(){this.tone({freq:76,endFreq:34,dur:.36,vol:.14,type:"sine"}),this.noise({dur:.25,vol:.09,freq:230,q:.5,type:"lowpass",send:.12}),this.lowBreath({pitch:78,dur:.35,vol:.045})}whiz(t=0,e=1){if(!this.ready)return;let i=.11*e;this.noise({dur:.16,vol:i,freq:3300,q:.8,type:"highpass",pan:t,rate:1.3}),this.tone({freq:1700,endFreq:420,dur:.1,vol:i*.25,type:"sine",pan:t})}hurt(t=1){this.ready&&(this.tone({freq:92,endFreq:38,dur:.3,vol:.3,type:"sine"}),this.noise({dur:.28,vol:.16,freq:260,q:.5,type:"lowpass",send:.1}),this.lowBreath({pitch:t>=2?76:88,dur:t>=2?.48:.3,vol:.085,when:.025}),t>=2&&this.tone({freq:49,endFreq:35,dur:.75,vol:.13,type:"sine",when:.08}))}lowBreath({pitch:t=82,dur:e=.4,vol:i=.07,when:n=0}={}){if(!this.ready)return;let r=this.time+n,o=this.ctx.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(t,r),o.frequency.exponentialRampToValueAtTime(t*.72,r+e);let a=this.ctx.createBiquadFilter();a.type="lowpass",a.Q.value=.45,a.frequency.setValueAtTime(360,r),a.frequency.exponentialRampToValueAtTime(170,r+e);let c=this.ctx.createGain();c.gain.setValueAtTime(1e-4,r),c.gain.linearRampToValueAtTime(i,r+.025),c.gain.exponentialRampToValueAtTime(1e-4,r+e),o.connect(a),a.connect(c),c.connect(this.master),o.start(r),o.stop(r+e+.03),this.noise({dur:e,vol:i*.7,freq:300,q:.45,type:"lowpass",when:n,attack:.025,rate:.65})}heartbeat(t=1){this.ready&&(this.tone({freq:55,endFreq:38,dur:.16,vol:.12*t,type:"sine"}),this.tone({freq:48,endFreq:34,dur:.2,vol:.09*t,type:"sine",when:.18}))}footstep(t=1,e=0){this.noise({dur:.055,vol:Math.min(.055,.018+t*.005),freq:240+Math.random()*140,q:.8,type:"lowpass",pan:e})}jump(){this.noise({dur:.07,vol:.04,freq:360,q:.8,type:"lowpass"})}land(t=!1){this.noise({dur:t?.13:.075,vol:t?.11:.055,freq:210,q:.8,type:"lowpass"}),this.tone({freq:68,endFreq:42,dur:t?.18:.1,vol:t?.1:.04,type:"sine"})}enemyAlert(){this.ready&&(this.tone({freq:420,endFreq:300,dur:.12,vol:.035,type:"square",send:.5}),this.tone({freq:310,endFreq:210,dur:.16,vol:.03,type:"square",when:.09,send:.5}))}victory(){if(!this.ready)return;[110,164.8,220,329.6].forEach((e,i)=>{this.tone({freq:e,dur:2.4,vol:.055,type:"sine",when:i*.11,send:.5,attack:.03}),this.tone({freq:e*2.01,dur:1.8,vol:.014,type:"triangle",when:i*.11,send:.4})})}death(){this.ready&&(this.tone({freq:62,endFreq:26,dur:1.65,vol:.23,type:"sine",attack:.018,send:.15}),this.lowBreath({pitch:70,dur:.85,vol:.095}),this.noise({dur:.85,vol:.12,freq:190,q:.45,type:"lowpass",send:.15}),this.tone({freq:52,endFreq:30,dur:.42,vol:.12,type:"sine",when:.3,attack:.012}))}updateHeartbeat(t,e){!this.ready||e<1||(this.heartTimer-=t,this.heartTimer<=0&&(this.heartbeat(e>=2?1.45:.8),this.heartTimer=e>=2?.72:1.08))}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}}});var gl,Wr,Gd=Me(()=>{Ve();gl=class extends le{constructor(t=new Zt,e=new A,i=new Ce,n=new A(1,1,1)){super();let r=[],o=[],a=[],c=new A,l=new Ft().getNormalMatrix(t.matrixWorld),h=new Wt;h.makeRotationFromEuler(i),h.setPosition(e);let u=new Wt;u.copy(h).invert(),f(),this.setAttribute("position",new te(r,3)),this.setAttribute("uv",new te(a,2)),o.length>0&&this.setAttribute("normal",new te(o,3));function f(){let m=[],p=new A,b=new A,S=t.geometry,v=S.attributes.position,C=S.attributes.normal;if(S.index!==null){let E=S.index;for(let R=0;R<E.count;R++)p.fromBufferAttribute(v,E.getX(R)),C?(b.fromBufferAttribute(C,E.getX(R)),d(m,p,b)):d(m,p)}else{if(v===void 0)return;for(let E=0;E<v.count;E++)p.fromBufferAttribute(v,E),C?(b.fromBufferAttribute(C,E),d(m,p,b)):d(m,p)}m=g(m,c.set(1,0,0)),m=g(m,c.set(-1,0,0)),m=g(m,c.set(0,1,0)),m=g(m,c.set(0,-1,0)),m=g(m,c.set(0,0,1)),m=g(m,c.set(0,0,-1));for(let E=0;E<m.length;E++){let R=m[E];a.push(.5+R.position.x/n.x,.5+R.position.y/n.y),R.position.applyMatrix4(h),r.push(R.position.x,R.position.y,R.position.z),R.normal!==null&&o.push(R.normal.x,R.normal.y,R.normal.z)}}function d(m,p,b=null){p.applyMatrix4(t.matrixWorld),p.applyMatrix4(u),b?(b.applyNormalMatrix(l),m.push(new Wr(p.clone(),b.clone()))):m.push(new Wr(p.clone()))}function g(m,p){let b=[],S=.5*Math.abs(n.dot(p));for(let v=0;v<m.length;v+=3){let C=0,E,R,I,y,_=m[v+0].position.dot(p)-S,w=m[v+1].position.dot(p)-S,D=m[v+2].position.dot(p)-S,F=_>0,B=w>0,U=D>0;switch(C=(F?1:0)+(B?1:0)+(U?1:0),C){case 0:{b.push(m[v]),b.push(m[v+1]),b.push(m[v+2]);break}case 1:{if(F&&(E=m[v+1],R=m[v+2],I=x(m[v],E,p,S),y=x(m[v],R,p,S)),B){E=m[v],R=m[v+2],I=x(m[v+1],E,p,S),y=x(m[v+1],R,p,S),b.push(I),b.push(R.clone()),b.push(E.clone()),b.push(R.clone()),b.push(I.clone()),b.push(y);break}U&&(E=m[v],R=m[v+1],I=x(m[v+2],E,p,S),y=x(m[v+2],R,p,S)),b.push(E.clone()),b.push(R.clone()),b.push(I),b.push(y),b.push(I.clone()),b.push(R.clone());break}case 2:{F||(E=m[v].clone(),R=x(E,m[v+1],p,S),I=x(E,m[v+2],p,S),b.push(E),b.push(R),b.push(I)),B||(E=m[v+1].clone(),R=x(E,m[v+2],p,S),I=x(E,m[v],p,S),b.push(E),b.push(R),b.push(I)),U||(E=m[v+2].clone(),R=x(E,m[v],p,S),I=x(E,m[v+1],p,S),b.push(E),b.push(R),b.push(I));break}case 3:break}}return b}function x(m,p,b,S){let v=m.position.dot(b)-S,C=p.position.dot(b)-S,E=v/(v-C),R=new A(m.position.x+E*(p.position.x-m.position.x),m.position.y+E*(p.position.y-m.position.y),m.position.z+E*(p.position.z-m.position.z)),I=null;return m.normal!==null&&p.normal!==null&&(I=new A(m.normal.x+E*(p.normal.x-m.normal.x),m.normal.y+E*(p.normal.y-m.normal.y),m.normal.z+E*(p.normal.z-m.normal.z))),new Wr(R,I)}}},Wr=class{constructor(t,e=null){this.position=t,this.normal=e}clone(){let t=this.position.clone(),e=this.normal!==null?this.normal.clone():null;return new this.constructor(t,e)}}});function uh(s,t){return new pe({color:s,vertexColors:!0,transparent:!0,opacity:t,depthWrite:!1,blending:si,side:ke})}function Zd(s){let e=new Uint8Array(4096);for(let n=0;n<32;n++)for(let r=0;r<32;r++){let o=Math.hypot((r+.5)/32*2-1,(n+.5)/32*2-1),a=Math.max(0,Math.min(1,(1-o)/.18)),c=s>0?Math.pow(Math.max(0,1-o),s):a*a*(3-2*a),l=(n*32+r)*4;e[l]=e[l+1]=e[l+2]=255,e[l+3]=Math.round(255*c)}let i=new bn(e,32,32,Ke);return i.colorSpace=he,i.magFilter=Xe,i.minFilter=Mi,i.generateMipmaps=!0,i.needsUpdate=!0,i}function qr(){return Xd||(Xd=Zd(1.7))}function Iy(){return qd||(qd=Zd(0))}var hh,lh,ch,Ge,Wd,Xr,Xd,qd,xl,Yd,yl,dh=Me(()=>{Ve();Gd();qs();hh=new A(0,1,0),lh=new A,ch=new A,Ge=new A,Wd=new ct,Xr=class{constructor({material:t,minPixels:e=1.5,width:i=.008,core:n=.45}){this.minPixels=e,this.width=i,this.core=n,this.ends=new Float32Array(6);let r=new Float32Array(32);for(let o=0;o<2;o++)r.set([1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,0],o*16);this.geometry=new le,this.geometry.setAttribute("position",new fe(new Float32Array(24),3).setUsage(sl)),this.geometry.setAttribute("color",new fe(r,4)),this.geometry.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6]),this.mesh=new Zt(this.geometry,t),this.mesh.frustumCulled=!1,this.mesh.onBeforeRender=(o,a,c)=>this.face(c,o)}setEnds(t,e,i,n,r,o){let a=this.ends;a[0]=t,a[1]=e,a[2]=i,a[3]=n,a[4]=r,a[5]=o}face(t,e){let i=this.ends,n=this.geometry.attributes.position.array;lh.set(i[3]-i[0],i[4]-i[1],i[5]-i[2]).normalize();let r=t.matrixWorld.elements;e.getDrawingBufferSize(Wd);let o=2/(t.projectionMatrix.elements[5]*Math.max(1,Wd.y));for(let a=0;a<2;a++){let c=i[a*3],l=i[a*3+1],h=i[a*3+2];ch.set(r[12]-c,r[13]-l,r[14]-h);let u=Math.max(this.width*.5,this.minPixels*.5*o*ch.length()),f=u*this.core;Ge.crossVectors(lh,ch),Ge.lengthSq()<1e-8&&Ge.crossVectors(lh,hh),Ge.lengthSq()<1e-8&&Ge.set(1,0,0),Ge.normalize();let d=a*12;n[d]=c-Ge.x*u,n[d+1]=l-Ge.y*u,n[d+2]=h-Ge.z*u,n[d+3]=c-Ge.x*f,n[d+4]=l-Ge.y*f,n[d+5]=h-Ge.z*f,n[d+6]=c+Ge.x*f,n[d+7]=l+Ge.y*f,n[d+8]=h+Ge.z*f,n[d+9]=c+Ge.x*u,n[d+10]=l+Ge.y*u,n[d+11]=h+Ge.z*u}this.geometry.attributes.position.needsUpdate=!0}dispose(){this.geometry.dispose()}};Xd=null,qd=null;xl=32,Yd=new A,yl=class{constructor(t){this.scene=t,this.bulletHoles=[],this.maxBulletHoles=128,this.bulletHoleMesh=null,this.bulletHoleMaterial=null,this.tracers=[];for(let e=0;e<12;e++){let i=uh(16777215,0),n=new Xr({material:i,minPixels:1.4,width:.005,core:.5});n.mesh.renderOrder=6,n.mesh.visible=!1,t.add(n.mesh),this.tracers.push({ribbon:n,material:i,life:0,maxLife:0,opacity:0,active:!1})}this.nextTracer=0,this.points=[];for(let e=0;e<12;e++){let i=new Float32Array(xl*3),n=new le;n.setAttribute("position",new fe(i,3).setUsage(sl));let r=new Ds({map:qr(),color:16777215,size:.035,transparent:!0,opacity:0,depthWrite:!1,sizeAttenuation:!0}),o=new br(n,r);o.frustumCulled=!1,o.visible=!1,t.add(o),this.points.push({points:o,geo:n,mat:r,positions:i,velocities:new Float32Array(xl*3),count:0,life:0,maxLife:0,gravity:0,opacity:0,active:!1})}this.nextPoint=0,this.casingGeometry=new Xi(.0056,.0056,.03,8),this.casings=[];for(let e=0;e<10;e++){let i=new Ee({color:13214282,metalness:.55,roughness:.36,emissive:2365958,transparent:!0}),n=new Zt(this.casingGeometry,i);n.visible=!1,t.add(n),this.casings.push({mesh:n,mat:i,velocity:new A,angular:new A,life:0,bounced:!1,active:!1})}this.nextCasing=0}tracer(t,e,i=15921384,n=.075,r=.6){let o=this.tracers[this.nextTracer];this.nextTracer=(this.nextTracer+1)%this.tracers.length,o.ribbon.setEnds(t.x,t.y,t.z,e.x,e.y,e.z),o.material.color.setHex(i),o.material.opacity=r,o.opacity=r,o.life=n,o.maxLife=n,o.active=!0,o.ribbon.mesh.visible=!0}enemyTracer(t,e,i=16726862){this.tracer(t,e,i,.1,.44)}takePointSlot(){let t=this.points[this.nextPoint];return this.nextPoint=(this.nextPoint+1)%this.points.length,t.active=!0,t.points.visible=!0,t}burst(t,{count:e=8,color:i=16777215,size:n=.035,speed:r=2.2,spread:o=1,gravity:a=8,life:c=.55,additive:l=!0}={}){let h=this.takePointSlot(),u=h.positions,f=h.velocities,d=Math.min(e,xl);for(let g=0;g<d;g++){let x=(Math.random()-.5)*2,m=(Math.random()-.5)*2+.25,p=(Math.random()-.5)*2,b=r*(.35+Math.random()*.85)*o/Math.hypot(x,m,p);u[g*3]=t.x,u[g*3+1]=t.y,u[g*3+2]=t.z,f[g*3]=x*b,f[g*3+1]=m*b,f[g*3+2]=p*b}h.count=d,h.life=c,h.maxLife=c,h.gravity=a,h.opacity=.95,h.geo.setDrawRange(0,d),h.geo.attributes.position.needsUpdate=!0,h.mat.map=qr(),h.mat.color.setHex(i),h.mat.size=n*1.3,h.mat.blending=l?si:Vi,h.mat.opacity=.95}impact(t,e=null){e?.object&&e.face&&this.bulletHole(e),this.burst(t,{count:7,color:16770500,size:.028,speed:2.8,gravity:12,life:.35}),this.burst(t,{count:3,color:10267574,size:.018,speed:1.1,gravity:3,life:.5})}buildBulletHoleTexture(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.clearRect(0,0,128,128);let i=e.createRadialGradient(64,64,9,64,64,44);i.addColorStop(0,"rgba(5,5,6,0.9)"),i.addColorStop(.45,"rgba(15,13,12,0.68)"),i.addColorStop(1,"rgba(15,13,12,0)"),e.fillStyle=i,e.fillRect(0,0,128,128),e.beginPath();for(let r=0;r<14;r++){let o=r/14*Math.PI*2,a=20+r*7%13,c=64+Math.cos(o)*a,l=64+Math.sin(o)*a;r===0?e.moveTo(c,l):e.lineTo(c,l)}e.closePath(),e.fillStyle="rgba(105,100,90,0.76)",e.fill(),e.strokeStyle="rgba(150,145,135,0.48)",e.lineWidth=1.5,e.stroke();for(let r=0;r<5;r++){let o=r*2.39+.3;e.beginPath(),e.moveTo(64+Math.cos(o)*24,64+Math.sin(o)*24),e.lineTo(64+Math.cos(o+.08)*37,64+Math.sin(o+.08)*37),e.lineTo(64+Math.cos(o+.03)*49,64+Math.sin(o+.03)*49),e.strokeStyle="rgba(12,11,10,0.7)",e.lineWidth=2,e.stroke()}e.beginPath(),e.ellipse(64,64,15,13,.3,0,Math.PI*2),e.fillStyle="#060607",e.fill();let n=new Ze(t);return n.colorSpace=he,n}bulletHole(t){t.object.updateWorldMatrix(!0,!1);let e=t.face.normal.clone().applyNormalMatrix(new Ft().getNormalMatrix(t.object.matrixWorld)),i=new _e().setFromUnitVectors(new A(0,0,1),e);i.multiply(new _e().setFromAxisAngle(new A(0,0,1),Math.random()*Math.PI*2));let n=.14+Math.random()*.025,r=new gl(t.object,t.point.clone().addScaledVector(e,.002),new Ce().setFromQuaternion(i),new A(n,n,.018));if(!r.attributes.position.count){r.dispose();return}this.bulletHoles.push(r),this.bulletHoles.length>this.maxBulletHoles&&this.bulletHoles.shift().dispose();let o=xi(this.bulletHoles);this.bulletHoleMaterial||(this.bulletHoleMaterial=new pe({map:this.buildBulletHoleTexture(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,toneMapped:!1})),this.bulletHoleMesh?(this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh.geometry=o):(this.bulletHoleMesh=new Zt(o,this.bulletHoleMaterial),this.bulletHoleMesh.name="bullet-holes",this.bulletHoleMesh.renderOrder=1,this.scene.add(this.bulletHoleMesh))}blood(t,e,i=!1){let n=e.clone().normalize(),r=t.clone().addScaledVector(n,-.05),o=this.takePointSlot(),a=o.positions,c=o.velocities,l=Math.min(i?26:12,xl);for(let h=0;h<l;h++){let u=2.8+Math.random()*4.2,f=i?1.25:1;a[h*3]=r.x,a[h*3+1]=r.y,a[h*3+2]=r.z,c[h*3]=((Math.random()-.5)*2.2+n.x*u)*f,c[h*3+1]=(Math.random()*1.4+n.y*u)*f,c[h*3+2]=((Math.random()-.5)*2.2+n.z*u)*f}o.count=l,o.life=o.maxLife=i?1.1:.75,o.gravity=10,o.opacity=.92,o.geo.setDrawRange(0,l),o.geo.attributes.position.needsUpdate=!0,o.mat.map=Iy(),o.mat.color.setHex(i?16720957:10360617),o.mat.size=i?.062:.04,o.mat.blending=Vi,o.mat.opacity=.92,i&&this.burst(t,{count:10,color:16729692,size:.035,speed:3.5,gravity:9,life:.8})}casing(t,e){let i=this.casings[this.nextCasing];this.nextCasing=(this.nextCasing+1)%this.casings.length;let n=i.mesh;n.position.copy(t),n.rotation.set(Math.random()*6.28,Math.random()*6.28,Math.random()*6.28),n.visible=!0,i.mat.opacity=1,Yd.crossVectors(e,hh).normalize(),i.velocity.set(0,0,0).addScaledVector(Yd,.8+Math.random()*.8).addScaledVector(hh,.9+Math.random()*.7).addScaledVector(e,-.3),i.angular.set(Math.random()*9,Math.random()*9,Math.random()*9),i.life=1.2,i.bounced=!1,i.active=!0}clear(){this.bulletHoleMesh&&(this.scene.remove(this.bulletHoleMesh),this.bulletHoleMesh.geometry.dispose(),this.bulletHoleMesh=null);for(let t of this.bulletHoles)t.dispose();this.bulletHoles=[];for(let t of this.tracers)t.active=!1,t.ribbon.mesh.visible=!1;for(let t of this.points)t.active=!1,t.points.visible=!1;for(let t of this.casings)t.active=!1,t.mesh.visible=!1}update(t){for(let e of this.tracers)if(e.active){if(e.life-=t,e.life<=0){e.active=!1,e.ribbon.mesh.visible=!1;continue}e.material.opacity=e.opacity*Math.min(1,e.life/(e.maxLife*.65))}for(let e of this.points){if(!e.active)continue;if(e.life-=t,e.life<=0){e.active=!1,e.points.visible=!1;continue}e.mat.opacity=e.opacity*Math.min(1,e.life/(e.maxLife*.65));let i=e.positions,n=e.velocities;for(let r=0,o=e.count*3;r<o;r+=3)n[r+1]-=e.gravity*t,i[r]+=n[r]*t,i[r+1]+=n[r+1]*t,i[r+2]+=n[r+2]*t,i[r+1]<.02&&(i[r+1]=.02,n[r+1]*=-.18,n[r]*=.8,n[r+2]*=.8);e.geo.attributes.position.needsUpdate=!0}for(let e of this.casings){if(!e.active)continue;e.life-=t;let i=e.mesh;if(e.life<=0){e.active=!1,i.visible=!1;continue}let n=i.position;e.velocity.y-=9.8*t,n.addScaledVector(e.velocity,t),i.rotation.x+=e.angular.x*t,i.rotation.y+=e.angular.y*t,i.rotation.z+=e.angular.z*t,n.y<.03&&!e.bounced&&(n.y=.03,e.velocity.y*=-.36,e.velocity.x*=.55,e.velocity.z*=.55,e.angular.multiplyScalar(.55),e.bounced=!0),e.life<.4&&(e.mat.opacity=e.life/.4)}}}});var Xt,_l,Kd=Me(()=>{Xt=s=>document.getElementById(s),_l=class{constructor(){this.hud=Xt("hud"),this.menu=Xt("menu"),this.pause=Xt("pause"),this.pauseCopy=document.querySelector(".pause-panel .panel-copy"),this.end=Xt("end"),this.enemyCount=Xt("enemy-count"),this.conditionLines=Xt("condition-lines"),this.crosshair=Xt("crosshair"),this.weaponClearance=Xt("weapon-clearance"),this.weaponBlocked=!1,this.hitmarkerEl=Xt("hitmarker"),this.ammoCount=Xt("ammo-count"),this.bulletRack=Xt("bullet-rack"),this.weaponBlock=document.querySelector(".weapon-block"),this.reloadFill=Xt("reload-fill"),this.reloadTrack=Xt("reload-track"),this.upperFeed=Xt("upper-feed"),this.toastEl=Xt("toast"),this.introCard=Xt("intro-card"),this.damageFlash=Xt("damage-flash"),this.fade=Xt("fade"),this.lockHint=Xt("lock-hint"),this.startButton=Xt("start-button"),this.resumeButton=Xt("resume-button"),this.pauseRestartButton=Xt("pause-restart-button"),this.pauseMenuButton=Xt("pause-menu-button"),this.restartButton=Xt("restart-button"),this.endMenuButton=Xt("end-menu-button"),this.endTitle=Xt("end-title"),this.endKicker=Xt("end-kicker"),this.endCopy=Xt("end-copy"),this.statTime=Xt("stat-time"),this.statAccuracy=Xt("stat-accuracy"),this.statHeadshots=Xt("stat-headshots"),this.statKills=Xt("stat-kills"),this.menu=Xt("menu"),this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=0,this.toastTimer=0,this.feedTimers=[],this.hitmarkerTimer=0,this.bullets=[];for(let t=0;t<12;t++){let e=document.createElement("span");e.className="bullet",this.bulletRack.appendChild(e),this.bullets.push(e)}}bind(t){this.startButton.addEventListener("click",()=>t.start()),Xt("map-select").addEventListener("change",e=>t.map(e.target.value)),this.resumeButton.addEventListener("click",()=>t.resume()),this.pauseRestartButton.addEventListener("click",()=>t.restart()),this.pauseMenuButton.addEventListener("click",()=>t.menu()),this.restartButton.addEventListener("click",()=>t.restart()),this.endMenuButton.addEventListener("click",()=>t.menu())}showMenu(){this.menu.classList.remove("hidden"),this.hud.classList.add("hidden"),this.pause.classList.add("hidden"),this.end.classList.add("hidden"),this.lockHint.classList.add("hidden"),document.body.classList.remove("wounded","critical"),this.setCondition(0),this.fade.classList.remove("visible")}startRun(){this.setWeaponBlocked(!1),this.menu.classList.add("hidden"),this.end.classList.add("hidden"),this.pause.classList.add("hidden"),this.hud.classList.remove("hidden"),this.lockHint.classList.add("hidden"),this.introCard.classList.remove("show"),this.clearFeed(),document.body.classList.remove("wounded","critical"),this.setCondition(0)}showPause(t="\u67AA\u58F0\u8FD8\u5728\u7B49\u4F60\u3002"){this.pauseCopy.textContent=t,this.pause.classList.remove("hidden"),this.lockHint.classList.add("hidden")}hidePause(){this.pause.classList.add("hidden")}showEnd({victory:t,reason:e,stats:i}){this.end.classList.remove("hidden","victory","death"),this.end.classList.add(t?"victory":"death"),this.endTitle.textContent=t?this.mission==="escape"?"EXTRACTED":"FLOOR CLEARED":"YOU WERE HIT",this.endKicker.textContent=t?"MISSION REPORT // COMPLETE":"MISSION REPORT // TERMINATED",this.endCopy.textContent=t?this.mission==="escape"?"\u5DF2\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002\u4F60\u6D3B\u7740\u79BB\u5F00\u4E86\u9152\u5E97\u3002":"\u5185\u533A\u5DF2\u6E05\u7A7A\u3002\u4F60\u8FD8\u5728\u547C\u5438\u3002":e==="head"?"\u4E00\u67AA\u3002\u7ED3\u679C\u5DF2\u7ECF\u5199\u597D\u4E86\u3002":e==="body"?"\u4ED6\u4EEC\u6309\u987A\u5E8F\u5F00\u67AA\uFF1A\u8EAF\u5E72\uFF0C\u8EAF\u5E72\uFF0C\u7136\u540E\u5934\u90E8\u3002":"\u522B\u5728\u539F\u5730\u505C\u7559\u3002",this.statTime.textContent=i.time,this.statAccuracy.textContent=i.accuracy,this.statHeadshots.textContent=i.headshots,this.statKills.textContent=i.kills,this.fade.classList.remove("visible"),this.lockHint.classList.add("hidden")}hideEnd(){this.end.classList.add("hidden")}setFade(t){this.fade.classList.toggle("visible",t)}setLockHint(t){this.lockHint.classList.toggle("hidden",!t)}setIntro(){this.introCard.classList.remove("show"),this.introCard.offsetWidth,this.introCard.classList.add("show")}setEnemyCount(t){let e=String(Math.max(0,t)).padStart(2,"0");this.enemyCount.textContent!==e&&(this.enemyCount.textContent=e)}setMission(t,e){let i=t.id==="hotel";this.mission=t.objective,Xt("map-select").value=t.id,Xt("mission-label").textContent=i?"CASE 02 // HOTEL CORRIDORS":"CASE 01 // THE INTERIOR",Xt("mission-title").textContent=i?"REACH THE SAFE EXIT":"CLEAR THE FLOOR",Xt("exit-guidance").classList.toggle("hidden",!i),Xt("mission-tagline").innerHTML=i?"\u9152\u5E97\u56DE\u5ECA\u3002\u53EA\u6709\u4E00\u6761\u51FA\u8DEF\u3002<br />\u6CBF\u7EA2\u8272\u5730\u6BEF\u63A8\u8FDB\uFF0C\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u3002":"\u4E03\u4E2A\u4EBA\u3002\u4E00\u628A\u624B\u67AA\u3002<br />\u4ED6\u4EEC\u51FA\u624B\u4E4B\u524D\uFF0C\u4F1A\u5148\u544A\u8BC9\u4F60\u3002",this.startButton.querySelector(".button-copy").innerHTML=i?"\u8FDB\u5165\u9152\u5E97<em>ENTER THE HOTEL</em>":"\u8FDB\u5165\u5185\u533A<em>ENTER THE INTERIOR</em>",Xt("briefing-objective").textContent=i?"\u62B5\u8FBE\u5B89\u5168\u51FA\u53E3\u5373\u53EF\u83B7\u80DC\uFF0C\u65E0\u9700\u6E05\u9664\u6240\u6709\u654C\u4EBA\u3002":"\u9010\u5BA4\u63A8\u8FDB\uFF0C\u6E05\u9664\u5185\u533A\u6240\u6709\u6B66\u88C5\u4EBA\u5458\u3002",this.menu.querySelector(".menu-kicker").innerHTML=i?"<span></span> ONE MAN. ONE PISTOL. ONE WAY OUT.":"<span></span> ONE MAN. ONE PISTOL. ONE FLOOR.",this.menu.dataset.scene=i?"SCENE 02 / HOTEL / 03:27":"SCENE 01 / INTERIOR / 03:14",this.introCard.querySelector(".intro-kicker").textContent=i?`HOTEL // ${e} HOSTILES`:`THE INTERIOR // ${e} HOSTILES`,this.introCard.querySelector(".intro-title").textContent=i?"FIND THE SAFE EXIT":"THEY SHOOT IN THREES",this.introCard.querySelector(".intro-sub").innerHTML=i?"\u6CBF\u7EA2\u8272\u5730\u6BEF\u4E0E\u697C\u68AF\u524D\u8FDB\u3002<br />\u6D3B\u7740\u62B5\u8FBE\u51FA\u53E3\uFF0C\u4E0D\u5FC5\u6E05\u573A\u3002":"\u4E24\u67AA\u8EAF\u5E72\uFF0C\u4E00\u67AA\u5934\u3002<br />\u522B\u505C\u5728\u539F\u5730\u3002",this.setEnemyCount(e),this.setExitDistance(t.exitDistance(t.spawn))}setExitDistance(t){let e=`\u5B89\u5168\u51FA\u53E3 \xB7 \u7EA6 ${t} M`;Xt("exit-guidance").textContent!==e&&(Xt("exit-guidance").textContent=e)}setCondition(t){if(this.currentCondition!==t&&(this.currentCondition=t,document.body.classList.toggle("wounded",t>=1),document.body.classList.toggle("critical",t>=2),this.conditionLines.innerHTML="",t>=1)){let e=document.createElement("div");e.className="condition-tag",e.textContent=t>=2?"CRITICAL":"WOUNDED",this.conditionLines.appendChild(e);let i=document.createElement("div");i.className="condition-tag sub",i.textContent=t>=2?"BLEEDING OUT \xB7 MOVE":"BLEEDING \xB7 KEEP MOVING",this.conditionLines.appendChild(i)}}setAmmo(t,{reloading:e=!1,progress:i=0}={}){if(t!==this.lastAmmo){this.ammoCount.textContent=String(t).padStart(2,"0"),this.bulletRack.replaceChildren(),this.bullets=[];for(let r=0;r<12;r++){let o=document.createElement("span");o.className=`bullet${r<12-t?" spent":""}`,this.bulletRack.appendChild(o),this.bullets.push(o)}this.weaponBlock.classList.toggle("empty",t===0),this.lastAmmo=t}e!==this.lastReloading&&(this.weaponBlock.classList.toggle("reloading",e),this.lastReloading=e);let n=e?Math.max(0,Math.min(1,i))*100:0;this.reloadFill.style.width=`${n.toFixed(1)}%`}setSpread(t){this.crosshair.style.setProperty("--gap",`${t.toFixed(1)}px`)}setWeaponBlocked(t){this.weaponBlocked!==t&&(this.weaponBlocked=t,this.crosshair.classList.toggle("obstructed",t),this.weaponClearance.classList.toggle("hidden",!t))}setAimTarget(t){this.crosshair.classList.toggle("on-target",t==="head")}hitmarker(t=!1,e=!1){let i=this.hitmarkerEl;i.classList.remove("show","head"),i.offsetWidth,t&&i.classList.add("head"),e&&i.classList.add("head"),i.classList.add("show"),clearTimeout(this.hitmarkerTimer),this.hitmarkerTimer=setTimeout(()=>i.classList.remove("show"),300)}damage(t=1){let e=this.damageFlash;e.classList.remove("hit","critical"),e.offsetWidth,e.classList.add(t>=2?"critical":"hit")}feed(t,e=""){let i=document.createElement("div");for(i.className=`feed-item ${e}`,i.textContent=t,this.upperFeed.appendChild(i);this.upperFeed.children.length>4;)this.upperFeed.firstElementChild.remove();let n=setTimeout(()=>{this.feedTimers=this.feedTimers.filter(r=>r!==n),i.classList.add("fade-out"),setTimeout(()=>i.remove(),380)},2300);this.feedTimers.push(n)}clearFeed(){for(let t of this.feedTimers)clearTimeout(t);this.feedTimers=[],this.upperFeed.replaceChildren()}toast(t,e=1700){this.toastEl.textContent=t,this.toastEl.classList.add("show"),clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>this.toastEl.classList.remove("show"),e)}reset(){this.lastAmmo=-1,this.lastReloading=null,this.currentCondition=-1,this.setCondition(0),this.setAmmo(12),this.clearFeed(),this.upperFeed.replaceChildren(),this.crosshair.classList.remove("on-target"),this.hitmarkerEl.classList.remove("show","head"),this.toastEl.classList.remove("show"),this.lockHint.classList.add("hidden")}}});function bi(s,t,e,i,n,r){let o=2*Math.PI*n/4,a=Math.max(r-2*n,0),c=Math.PI/4;Yr.copy(t),Yr[i]=0,Yr.normalize();let l=.5*o/(o+a),h=1-Yr.angleTo(s)/c;return Math.sign(Yr[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Yr,Cn,vl=Me(()=>{Ve();Yr=new A;Cn=class s extends ne{constructor(t=1,e=1,i=1,n=2,r=.1){let o=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new A,l=new A,h=new A(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,x=new A,m=.5/o;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*r,u[p+1]=h.y*Math.sign(c.y)+l.y*r,u[p+2]=h.z*Math.sign(c.z)+l.z*r,f[p+0]=l.x,f[p+1]=l.y,f[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),d[b+0]=bi(x,l,"z","y",r,i),d[b+1]=1-bi(x,l,"y","z",r,e);break;case 1:x.set(-1,0,0),d[b+0]=1-bi(x,l,"z","y",r,i),d[b+1]=1-bi(x,l,"y","z",r,e);break;case 2:x.set(0,1,0),d[b+0]=1-bi(x,l,"x","z",r,t),d[b+1]=bi(x,l,"z","x",r,i);break;case 3:x.set(0,-1,0),d[b+0]=1-bi(x,l,"x","z",r,t),d[b+1]=1-bi(x,l,"z","x",r,i);break;case 4:x.set(0,0,1),d[b+0]=1-bi(x,l,"x","y",r,t),d[b+1]=1-bi(x,l,"y","x",r,e);break;case 5:x.set(0,0,-1),d[b+0]=bi(x,l,"x","y",r,t),d[b+1]=1-bi(x,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}}});function Ml({closeUp:s=!1}={}){let t=new ge;t.name="ported-match-sidearm";let e=(U,O,G)=>{let z=new Ee({color:U,roughness:O,metalness:G,emissive:U,emissiveIntensity:.3});return z.onBeforeCompile=$=>{$.fragmentShader=$.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
	totalEmissiveRadiance += totalEmissiveRadiance * pow( 1.0 - saturate( dot( normalize( vViewPosition ), normal ) ), 2.5 ) * 5.0;`)},z},i=e(3950162,.59,.28),n=e(2436664,.7,.14),r=e(1054236,.96,.01),o=e(12422237,.4,.48),a=e(9475995,.45,.42),c=new pe({color:395532}),l=new pe({color:16727624,toneMapped:!1}),h=new pe({color:12506011,toneMapped:!1}),u=new Ue({color:10333885,transparent:!0,opacity:.3}),f=new Ue({color:6582656,transparent:!0,opacity:.2}),d=new Map,g=new Map,x=(U,O,G,z)=>{U.has(O)||U.set(O,new Map);let $=U.get(O);$.has(G)||$.set(G,[]),$.get(G).push(z)},m=new Wt,p=new Ce,b=new _e,S=new A,v=new A(1,1,1),C=(U,O,G=0,z=0,$=0,st=t,pt=null,Pt=0,zt=0,Qt=0,Yt=v)=>{m.compose(S.set(G,z,$),b.setFromEuler(p.set(Pt,zt,Qt)),Yt),pt&&x(g,st,pt,new Li(U,32).applyMatrix4(m));let Z=U.index?U.toNonIndexed():U;Z.applyMatrix4(m),x(d,st,O,Z),Z!==U&&U.dispose()},E=(U,O,G,z,$,st,pt=n,Pt=t,zt=.004,Qt=null,Yt=0)=>C(new Cn(U,O,G,1,zt),pt,z,$,st,Pt,Qt,Yt),R=(U,O,G,z,$,st,pt,Pt=t,zt=0)=>C(new ne(U,O,G),pt,z,$,st,Pt,null,zt),I=(U,O=Sn)=>{let G=new O;return G.moveTo(...U[0]),U.slice(1).forEach(z=>G.lineTo(...z)),G.closePath(),G},y=new ge;y.name="slide",t.add(y);for(let U of[-1,1]){let O=I([[-.085,.014],[-.085,.072],[-.072,.09],[.29,.09],[.31,.076],[.31,.006],[-.065,.006]]);O.holes.push(I([[-.035,.036],[-.04,.046],[-.04,.086],[.053,.086],[.053,.043],[.044,.036]],qi));for(let[z,$]of[[.145,.204],[.218,.253]])O.holes.push(I([[z,.034],[z+.012,.064],[$,.064],[$-.012,.034]],qi));let G=new ln(O,{depth:.006,bevelEnabled:!1});G.rotateY(Math.PI/2),G.translate(U<0?-.043:.037,0,0),C(G,i,0,0,0,y,u);for(let z of[.045,.058,.071,-.267,-.281,-.295])R(.0015,.052,.005,U*.0438,.045,z,c,y,-.38)}E(.074,.012,.04,0,.084,.065,i,y,.003),E(.074,.012,.255,0,.084,-.1825,i,y,.003),E(.074,.01,.39,0,.011,-.11,i,y,.002),E(.078,.071,.009,0,.049,.081,n,y,.003,f),C(new Xi(.018,.018,.405,12),o,0,.049,-.1625,t,null,Math.PI/2);let _=I([[-.043,.021],[-.043,.075],[-.034,.084],[-.014,.084],[-.014,.074],[.014,.074],[.014,.084],[.034,.084],[.043,.075],[.043,.021],[.03,.006],[-.03,.006]]),w=new qi;w.absarc(0,.049,.019,0,Math.PI*2,!0),_.holes.push(w),C(new ln(_,{depth:.055,bevelEnabled:!1}),i,0,0,-.365,t,f),C(new Bs(.017,.002,5,12),o,0,.049,-.366),C(new Us(.015,12),c,0,.049,-.368,t,null,0,Math.PI),E(.078,.049,.39,0,-.0185,-.12,n,t,.004,f);for(let U of[-1,1])R(.002,.009,.24,U*.04,-.028,-.17,c),R(.004,.015,.047,U*.042,-.006,.022,i),R(.003,.008,.05,U*.043,-.04,-.062,r);E(.074,.202,.115,0,-.144,.058,r,t,.012,f,-.22),E(.095,.025,.142,0,-.245,.081,n,t,.004,f);for(let U of[-1,1]){for(let O=0;O<(s?8:5);O++){let G=-.09-O*(s?.018:.029),z=.048+(-G-.09)*.22;R(.002,.006,.074,U*.0375,G,z,n)}for(let O of[-.11,-.205])R(.003,.009,.009,U*.039,O,.058,i)}E(.069,.081,.018,0,-.085,-.12,n,t,.004,f,.18),E(.07,.015,.139,0,-.132,-.059,n,t,.005,f),E(.013,.052,.018,0,-.088,-.042,a,t,.003,null,-.18);for(let U of[-.073,-.087,-.101])R(.002,.007,.009,.007,U,-.044,c);E(.057,.016,.061,0,-.014,.113,n,t,.004,f,.3),C(new Bs(.023,.0045,5,10,Math.PI*1.65),o,0,.016,.117,t,null,0,Math.PI/2,0,new A(.8,.65,1));let D=I([[-.043,.09],[-.043,.151],[-.034,.19],[-.024,.201],[.024,.201],[.037,.185],[.043,.149],[.043,.09]]);D.holes.push(I([[-.03,.112],[-.03,.15],[-.022,.183],[.022,.183],[.03,.15],[.03,.112]],qi)),C(new ln(D,{depth:.018,bevelEnabled:!1}),n,0,0,.044,y,f),E(.084,.014,.094,0,.094,.035,n,y,.003);let F=new pe({color:7445127,transparent:!0,opacity:.09,depthWrite:!1,side:ke});C(new pi(.059,.065),F,0,.148,.055,y);let B=new Zt(new Us(.002,8),l);B.position.set(0,.148,.064),B.castShadow=!0,B.receiveShadow=!0,y.add(B);for(let U of[-1,1])C(new Xi(.012,.012,.007,10),n,U*.046,.126,.051,y,null,0,0,Math.PI/2);E(.013,.015,.025,0,.097,-.281,n,y,.002),R(.006,.004,.017,0,.106,-.281,h,y);for(let[U,O]of d)for(let[G,z]of O){let $=new Zt(xi(z),G);$.castShadow=!0,$.receiveShadow=!0,U.add($),z.forEach(st=>st.dispose())}for(let[U,O]of g)for(let[G,z]of O)U.add(new di(xi(z),G)),z.forEach($=>$.dispose());return t.userData={slide:y,muzzle:new A(0,.049,-.368),ejection:new A(.045,.052,-.005),grips:[new A(-.1,-.105,-.015),new A(.035,-.095,.065)]},t}var fh=Me(()=>{Ve();vl();qs()});var ee,re,Pe,Gt,Se,ts,es,is,Oe,$d,Jd,Ni,Qd,bl,jd,tf,Zr,Ly,ef=Me(()=>{Ve();ee={c:null,u:[new A,new A,new A],e:[]},re={c:null,u:[new A,new A,new A],e:[]},Pe=[[],[],[]],Gt=[[],[],[]],Se=[],ts=new A,es=new A,is=new A,Oe=new A,$d=new A,Jd=new A,Ni=new Ft,Qd=new ei,bl=new Wt,jd=new Wt,tf=new Ri,Zr=class{constructor(t=new A,e=new A,i=new Ft){this.center=t,this.halfSize=e,this.rotation=i}set(t,e,i){return this.center=t,this.halfSize=e,this.rotation=i,this}copy(t){return this.center.copy(t.center),this.halfSize.copy(t.halfSize),this.rotation.copy(t.rotation),this}clone(){return new this.constructor().copy(this)}getSize(t){return t.copy(this.halfSize).multiplyScalar(2)}clampPoint(t,e){let i=this.halfSize;Oe.subVectors(t,this.center),this.rotation.extractBasis(ts,es,is),e.copy(this.center);let n=Te.clamp(Oe.dot(ts),-i.x,i.x);e.add(ts.multiplyScalar(n));let r=Te.clamp(Oe.dot(es),-i.y,i.y);e.add(es.multiplyScalar(r));let o=Te.clamp(Oe.dot(is),-i.z,i.z);return e.add(is.multiplyScalar(o)),e}containsPoint(t){return Oe.subVectors(t,this.center),this.rotation.extractBasis(ts,es,is),Math.abs(Oe.dot(ts))<=this.halfSize.x&&Math.abs(Oe.dot(es))<=this.halfSize.y&&Math.abs(Oe.dot(is))<=this.halfSize.z}intersectsBox3(t){return this.intersectsOBB(Ly.fromBox3(t))}intersectsSphere(t){return this.clampPoint(t.center,Jd),Jd.distanceToSquared(t.center)<=t.radius*t.radius}intersectsOBB(t,e=Number.EPSILON){ee.c=this.center,ee.e[0]=this.halfSize.x,ee.e[1]=this.halfSize.y,ee.e[2]=this.halfSize.z,this.rotation.extractBasis(ee.u[0],ee.u[1],ee.u[2]),re.c=t.center,re.e[0]=t.halfSize.x,re.e[1]=t.halfSize.y,re.e[2]=t.halfSize.z,t.rotation.extractBasis(re.u[0],re.u[1],re.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)Pe[r][o]=ee.u[r].dot(re.u[o]);Oe.subVectors(re.c,ee.c),Se[0]=Oe.dot(ee.u[0]),Se[1]=Oe.dot(ee.u[1]),Se[2]=Oe.dot(ee.u[2]);for(let r=0;r<3;r++)for(let o=0;o<3;o++)Gt[r][o]=Math.abs(Pe[r][o])+e;let i,n;for(let r=0;r<3;r++)if(i=ee.e[r],n=re.e[0]*Gt[r][0]+re.e[1]*Gt[r][1]+re.e[2]*Gt[r][2],Math.abs(Se[r])>i+n)return!1;for(let r=0;r<3;r++)if(i=ee.e[0]*Gt[0][r]+ee.e[1]*Gt[1][r]+ee.e[2]*Gt[2][r],n=re.e[r],Math.abs(Se[0]*Pe[0][r]+Se[1]*Pe[1][r]+Se[2]*Pe[2][r])>i+n)return!1;return i=ee.e[1]*Gt[2][0]+ee.e[2]*Gt[1][0],n=re.e[1]*Gt[0][2]+re.e[2]*Gt[0][1],!(Math.abs(Se[2]*Pe[1][0]-Se[1]*Pe[2][0])>i+n||(i=ee.e[1]*Gt[2][1]+ee.e[2]*Gt[1][1],n=re.e[0]*Gt[0][2]+re.e[2]*Gt[0][0],Math.abs(Se[2]*Pe[1][1]-Se[1]*Pe[2][1])>i+n)||(i=ee.e[1]*Gt[2][2]+ee.e[2]*Gt[1][2],n=re.e[0]*Gt[0][1]+re.e[1]*Gt[0][0],Math.abs(Se[2]*Pe[1][2]-Se[1]*Pe[2][2])>i+n)||(i=ee.e[0]*Gt[2][0]+ee.e[2]*Gt[0][0],n=re.e[1]*Gt[1][2]+re.e[2]*Gt[1][1],Math.abs(Se[0]*Pe[2][0]-Se[2]*Pe[0][0])>i+n)||(i=ee.e[0]*Gt[2][1]+ee.e[2]*Gt[0][1],n=re.e[0]*Gt[1][2]+re.e[2]*Gt[1][0],Math.abs(Se[0]*Pe[2][1]-Se[2]*Pe[0][1])>i+n)||(i=ee.e[0]*Gt[2][2]+ee.e[2]*Gt[0][2],n=re.e[0]*Gt[1][1]+re.e[1]*Gt[1][0],Math.abs(Se[0]*Pe[2][2]-Se[2]*Pe[0][2])>i+n)||(i=ee.e[0]*Gt[1][0]+ee.e[1]*Gt[0][0],n=re.e[1]*Gt[2][2]+re.e[2]*Gt[2][1],Math.abs(Se[1]*Pe[0][0]-Se[0]*Pe[1][0])>i+n)||(i=ee.e[0]*Gt[1][1]+ee.e[1]*Gt[0][1],n=re.e[0]*Gt[2][2]+re.e[2]*Gt[2][0],Math.abs(Se[1]*Pe[0][1]-Se[0]*Pe[1][1])>i+n)||(i=ee.e[0]*Gt[1][2]+ee.e[1]*Gt[0][2],n=re.e[0]*Gt[2][1]+re.e[1]*Gt[2][0],Math.abs(Se[1]*Pe[0][2]-Se[0]*Pe[1][2])>i+n))}intersectsPlane(t){this.rotation.extractBasis(ts,es,is);let e=this.halfSize.x*Math.abs(t.normal.dot(ts))+this.halfSize.y*Math.abs(t.normal.dot(es))+this.halfSize.z*Math.abs(t.normal.dot(is)),i=t.normal.dot(this.center)-t.constant;return Math.abs(i)<=e}intersectRay(t,e){return this.getSize($d),Qd.setFromCenterAndSize(Oe.set(0,0,0),$d),bl.setFromMatrix3(this.rotation),bl.setPosition(this.center),jd.copy(bl).invert(),tf.copy(t).applyMatrix4(jd),tf.intersectBox(Qd,e)?e.applyMatrix4(bl):null}intersectsRay(t){return this.intersectRay(t,Oe)!==null}fromBox3(t){return t.getCenter(this.center),t.getSize(this.halfSize).multiplyScalar(.5),this.rotation.identity(),this}equals(t){return t.center.equals(this.center)&&t.halfSize.equals(this.halfSize)&&t.rotation.equals(this.rotation)}applyMatrix4(t){let e=t.elements,i=Oe.set(e[0],e[1],e[2]).length(),n=Oe.set(e[4],e[5],e[6]).length(),r=Oe.set(e[8],e[9],e[10]).length();t.determinant()<0&&(i=-i),Ni.setFromMatrix4(t);let a=1/i,c=1/n,l=1/r;return Ni.elements[0]*=a,Ni.elements[1]*=a,Ni.elements[2]*=a,Ni.elements[3]*=c,Ni.elements[4]*=c,Ni.elements[5]*=c,Ni.elements[6]*=l,Ni.elements[7]*=l,Ni.elements[8]*=l,this.rotation.multiply(Ni),this.halfSize.x*=i,this.halfSize.y*=n,this.halfSize.z*=r,Oe.setFromMatrixPosition(t),this.center.add(Oe),this}},Ly=new Zr});function Ys(s,t,e,i){if(t.updateWorldMatrix(!0,!1),nf.copy(t.userData.muzzle).applyMatrix4(t.matrixWorld),Rn(s,i,nf.clone().sub(i),.025)<.999)return!0;for(let[n,r]of e){$i.center.set(0,0,0),$i.halfSize.copy(r).addScalar(.006),$i.rotation.identity(),$i.applyMatrix4(t.matrixWorld),$i.center.copy(n).applyMatrix4(t.matrixWorld),Ji.copy($i.halfSize);let o=$i.rotation.elements;Kr.min.set(Math.abs(o[0])*Ji.x+Math.abs(o[3])*Ji.y+Math.abs(o[6])*Ji.z,Math.abs(o[1])*Ji.x+Math.abs(o[4])*Ji.y+Math.abs(o[7])*Ji.z,Math.abs(o[2])*Ji.x+Math.abs(o[5])*Ji.y+Math.abs(o[8])*Ji.z),Kr.max.copy($i.center).add(Kr.min),Kr.min.negate().add($i.center);for(let a of s.colliders)if(Sl.min.set(a.minX,a.minY,a.minZ),Sl.max.set(a.maxX,a.maxY,a.maxZ),Kr.intersectsBox(Sl)&&$i.intersectsBox3(Sl))return!0}return!1}function sf(s,t,e,i,n,r,o,a=0,c=0){t.rotation.copy(r);let l=d=>t.position.lerpVectors(n,o,d),h=a*Math.exp(-12*c);if(l(h),!Ys(s,t,e,i))return{clear:!0,amount:h};let u=h,f=null;for(let d=1;d<=8;d++){let g=h+(1-h)*d/8;if(l(g),!Ys(s,t,e,i)){f=g;break}u=g}if(f===null)return{clear:!1,amount:0};for(let d=0;d<5;d++){let g=(u+f)/2;l(g),Ys(s,t,e,i)?u=g:f=g}return h=f,l(h),{clear:!0,amount:h}}function El(s,t,e,i,n,r,o,a,c=0,l=0){let h=new _e().setFromEuler(r),u=new _e().setFromEuler(a),f=g=>{t.position.lerpVectors(n,o,g),t.quaternion.slerpQuaternions(h,u,g)},d=Math.max(0,c*Math.exp(-10*l));if(f(d),Ys(s,t,e,i)){let g=d,x=null;for(let m=1;m<=12;m++){let p=d+(1-d)*m/12;if(f(p),!Ys(s,t,e,i)){x=p;break}g=p}if(x===null)return f(1),{amount:1,hidden:!0};for(let m=0;m<5;m++){let p=(g+x)/2;f(p),Ys(s,t,e,i)?g=p:x=p}d=x,f(d)}return{amount:d,hidden:!1}}var Je,ph,mh,$i,Sl,Kr,Ji,nf,gh=Me(()=>{Ve();ef();Gr();Je=(s,t,e)=>new A(s,t,e),ph=[[Je(0,.05,-.105),Je(.054,.055,.27)],[Je(0,.15,.052),Je(.047,.056,.026)],[Je(0,-.048,-.02),Je(.047,.055,.135)],[Je(0,-.164,.065),Je(.052,.111,.094)]],mh=ph.concat([[Je(.015,-.155,.065),Je(.058,.071,.087)],[Je(-.052,-.09,-.02),Je(.055,.052,.077)],[Je(.02,-.31,.12),Je(.052,.107,.107)]]),$i=new Zr,Sl=new ei,Kr=new ei,Ji=Je(0,0,0),nf=Je(0,0,0)});function ze(s,t,e,i){return s+(t-s)*(1-Math.exp(-e*i))}function Dy(){let s=document.createElement("canvas");s.width=128,s.height=128;let t=s.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);e.addColorStop(0,"rgba(255,255,245,1)"),e.addColorStop(.16,"rgba(255,236,190,0.95)"),e.addColorStop(.42,"rgba(255,146,72,0.42)"),e.addColorStop(1,"rgba(255,80,30,0)"),t.fillStyle=e,t.fillRect(0,0,128,128);let i=new Ze(s);return i.colorSpace=he,i}function rf(s,t,e,i){let n=[],r=[],o=new Wt,a=new _e,c=new Ce;for(let[u,f,d,g,x,m,p,b,S,v]of t){let C=new Cn(u,f,d,1,Math.min(u,f,d)*.2),E=new Li(C,32);o.compose(ai(g,x,m),a.setFromEuler(c.set(p,b,S)),ai(1,1,1)),C.applyMatrix4(o),E.applyMatrix4(o);let R=new Lt(Uy[v]),I=new Float32Array(C.attributes.position.count*3);for(let y=0;y<I.length;y+=3)R.toArray(I,y);C.setAttribute("color",new fe(I,3)),n.push(C),r.push(E)}let l=new Zt(xi(n),e);l.name=`${s}-hand`,l.userData.pieces=t.length,l.renderOrder=20;let h=new di(xi(r),i);return h.renderOrder=21,l.add(h),n.concat(r).forEach(u=>u.dispose()),l}function By(){let s=new ge;s.name="sidearm-viewmodel";let t=new Ee({color:16777215,vertexColors:!0,roughness:.9,metalness:.02}),e=new Ue({color:8358806,transparent:!0,opacity:.36}),i=Ml({closeUp:!0});s.add(i);let n=i.userData.slide;i.traverse(c=>{c.isMesh&&(c.castShadow=!1),(c.isMesh||c.isLineSegments)&&(c.renderOrder=c.isLineSegments?21:20)}),s.add(rf("right",Fy,t,e)),s.add(rf("left",Ny,t,e));let r=new Ii({map:Dy(),color:16770746,transparent:!0,opacity:0,blending:si,depthWrite:!1,depthTest:!1,toneMapped:!1}),o=new Wi(r);o.position.copy(i.userData.muzzle),o.scale.setScalar(.44),o.renderOrder=30,o.visible=!1,s.add(o);let a=new Di(16764818,0,5,2);return a.position.copy(i.userData.muzzle),s.add(a),s.userData={slide:n,flash:o,flashMat:r,flashLight:a,slideBaseZ:n.position.z,muzzle:i.userData.muzzle,ejection:i.userData.ejection},s}var ai,Uy,Tl,Fy,Ny,wl,of=Me(()=>{Ve();Gr();fh();gh();vl();qs();ai=(s,t,e)=>new A(s,t,e);Uy=[1185308,1712169,2831166],Tl=-.22,Fy=[[.1,.128,.05,.014,-.153,.111,Tl,0,0,0],[.109,.023,.03,.0115,-.15,-.0035,Tl,0,0,0],[.109,.023,.03,.0115,-.176,.0025,Tl,0,0,0],[.109,.023,.03,.0115,-.201,.008,Tl,0,0,0],[.013,.022,.085,.0405,-.078,.01,-.05,0,0,0],[.05,.022,.024,.018,-.086,-.064,0,0,0,0],[.014,.022,.085,-.044,-.066,.055,.05,0,0,0],[.024,.04,.04,-.036,-.078,.095,0,0,0,0],[.078,.04,.07,.018,-.215,.122,-.3,0,0,0],[.094,.034,.094,.02,-.236,.126,-.34,0,0,2],[.085,.19,.085,.02,-.31,.15,-.34,0,0,1]],Ny=[[.04,.097,.056,-.062,-.0935,.028,0,0,0,0],[.028,.0195,.076,-.054,-.0705,-.039,0,-.1,0,0],[.028,.0195,.094,-.054,-.091,-.048,0,-.1,0,0],[.028,.0195,.088,-.054,-.1115,-.045,0,-.1,0,0],[.028,.0195,.07,-.054,-.132,-.036,0,-.1,0,0],[.016,.021,.1,-.048,-.049,-.015,0,0,0,0],[.046,.09,.022,-.064,-.094,.046,0,0,0,2]];wl=class{constructor({camera:t,scene:e,world:i,input:n,audio:r,effects:o,ui:a,callbacks:c}){this.camera=t,this.scene=e,this.world=i,this.input=n,this.audio=r,this.effects=o,this.ui=a,this.callbacks=c,this.game=null,this.position=this.world.spawn.clone(),this.velocity=new A,this.radius=.34,this.standHeight=1.8,this.crouchHeight=1.24,this.height=this.standHeight,this.eyeStand=1.66,this.eyeCrouch=1.02,this.eyeHeight=this.eyeStand,this.stepHeight=.44,this.gravity=23,this.yaw=0,this.pitch=0,this.roll=0,this.lean=0,this.leanOffset=new A,this.peekAmount=0,this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.stepTimer=0,this.time=0,this.ammo=12,this.magSize=12,this.reloading=!1,this.reloadTimer=0,this.reloadDuration=1.28,this.fireCooldown=0,this.fireRate=.17,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.lastDamageSource=null,this.raycaster=new wn,this.raycaster.far=130,this.aimRaycaster=new wn,this.aimRaycaster.far=130,this.weapon=this.buildWeapon(),this.weapon.scale.setScalar(.66),this.camera.add(this.weapon),this.camera.rotation.order="YXZ",this.weapon.visible=!1,this.weaponHome=ai(.235,-.205,-.58),this.weaponAds=ai(0,-.098,-.455),this.weapon.position.copy(this.weaponHome),this.weaponReadyPosition=this.weapon.position.clone(),this.weaponReadyRotation=this.weapon.rotation.clone(),this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponEnabled=!1,this.updateCamera(0)}buildWeapon(){return By()}setWeaponVisible(t){this.weaponEnabled=t,this.weapon.visible=t}reset(t,e=0){this.position.copy(t),this.position.y=t.y||0,this.velocity.set(0,0,0),this.yaw=e,this.pitch=0,this.roll=0,this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.grounded=!0,this.crouching=!1,this.sprinting=!1,this.aiming=!1,this.adsT=0,this.dead=!1,this.deathTimer=0,this.deathCause="",this.strafe=0,this.deathRoll=0,this.horizontalSpeed=0,this.bodyHits=0,this.woundLevel=0,this.wounded=!1,this.shake=0,this.landingDip=0,this.bobTime=0,this.ammo=this.magSize,this.reloading=!1,this.reloadTimer=0,this.fireCooldown=0,this.recoil=0,this.recoilYaw=0,this.flashTimer=0,this.weaponKick=0,this.lookSwayX=0,this.lookSwayY=0,this.aimPart=null,this.aimCheck=0,this.crosshairSpread=.008,this.shotsFired=0,this.height=this.standHeight,this.eyeHeight=this.eyeStand,this.camera.fov=78,this.camera.updateProjectionMatrix(),this.camera.rotation.set(0,e,0),this.weapon.position.copy(this.weaponHome),this.weapon.rotation.set(.012,.18,.006),this.weapon.scale.setScalar(.66),this.weapon.visible=this.weaponEnabled=!0,this.weaponRetraction=0,this.weaponCompression=0,this.weaponObstructed=!1,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation),this.weapon.userData.slide.position.z=this.weapon.userData.slideBaseZ,this.weapon.userData.flashMat.opacity=0,this.weapon.userData.flash.visible=!1,this.weapon.userData.flashLight.intensity=0,this.updateCamera(0),this.ui.setAmmo(this.ammo),this.ui.setCondition(0),this.ui.setWeaponBlocked(!1)}start(){this.setWeaponVisible(!0),this.updateCamera(0)}getEyePosition(t=new A){return t.copy(this.position).add(ai(0,this.eyeHeight,0)).add(this.leanOffset)}getChestPoint(t=new A){return t.copy(this.position).add(ai(0,this.height*.64,0)).addScaledVector(this.leanOffset,.45)}getHeadSphere(t=new ii){return this.getEyePosition(t.center),t.radius=.17,t}getBodySphere(t=new ii){return t.center.set(this.position.x,this.position.y+this.height*.57,this.position.z),t.center.addScaledVector(this.leanOffset,.4),t.radius=.36,t}getAimRay(){let t=new A,e=new A;return this.camera.getWorldPosition(t),this.camera.getWorldDirection(e),{origin:t,dir:e}}updateCamera(t){let e=this.dead?0:(this.grounded?Math.min(1,this.horizontalSpeed/5.5):0)*(this.aiming?.22:1),i=Math.sin(this.bobTime*2)*.025*e,n=Math.cos(this.bobTime)*.014*e,r=this.woundLevel>=2?Math.sin(this.time*2.3)*.012:this.woundLevel>=1?Math.sin(this.time*1.7)*.005:0,o=this.shake*(Math.random()-.5)*.03,a=this.shake*(Math.random()-.5)*.03,c=this.shake*(Math.random()-.5)*.035;this.getEyePosition(this.camera.position);let l=ai(n+o,i+this.landingDip+a,0);this.camera.position.addScaledVector(l,Rn(this.world,this.camera.position,l,.17)),this.roll=-this.peekAmount*.16+(this.sprinting?-this.strafe*.012:0)+r+c+this.deathRoll,this.camera.rotation.set(this.pitch+r*.7,this.yaw,this.roll),this.camera.updateMatrixWorld(!0)}updatePeek(t){let e=this.dead||this.sprinting?0:Number(this.input.isDown("KeyE"))-Number(this.input.isDown("KeyQ"));this.lean=ze(this.lean,e,12,t);let i=this.position.clone().add(ai(0,this.eyeHeight,0)),n=ai(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.leanOffset.copy(Bd(this.world,i,n,this.lean)),this.peekAmount=this.leanOffset.dot(n)/.52}update(t){if(this.time+=t,this.dead){this.updateDeath(t);return}this.fireCooldown=Math.max(0,this.fireCooldown-t),this.flashTimer=Math.max(0,this.flashTimer-t),this.recoil=ze(this.recoil,0,17,t),this.recoilYaw=ze(this.recoilYaw,0,15,t),this.weaponKick=ze(this.weaponKick,0,14,t),this.shake=Math.max(0,this.shake-t*3.8),this.landingDip=ze(this.landingDip,0,8,t);let e=this.input.consumeMouseDelta(),i=(this.aiming?.00155:.00225)*(this.woundLevel>=2?.86:1);this.yaw-=Math.max(-120,Math.min(120,e.x))*i,this.pitch-=Math.max(-120,Math.min(120,e.y))*i,this.pitch=Math.max(-1.42,Math.min(1.42,this.pitch)),this.lookSwayX=ze(this.lookSwayX,Math.max(-1,Math.min(1,e.x/25)),10,t),this.lookSwayY=ze(this.lookSwayY,Math.max(-1,Math.min(1,e.y/25)),10,t);let n=(this.input.isDown("KeyW")?1:0)-(this.input.isDown("KeyS")?1:0),r=(this.input.isDown("KeyD")?1:0)-(this.input.isDown("KeyA")?1:0);this.strafe=r;let o=n!==0||r!==0;this.crouching=this.input.isDown("KeyC")||this.input.isDown("ControlLeft")||this.input.isDown("ControlRight");let a=this.input.mouse[2]&&!this.reloading&&!this.sprinting;this.adsT=ze(this.adsT,a?1:0,13,t),this.aiming=this.adsT>.5;let c=this.input.isDown("ShiftLeft")&&n>0&&!this.crouching&&!this.input.mouse[2];this.sprinting=c&&!this.reloading&&!this.input.mouse[0],this.sprinting&&(this.adsT=ze(this.adsT,0,16,t));let l=this.crouching?this.crouchHeight:this.standHeight;this.height=ze(this.height,l,13,t);let h=this.crouching?this.eyeCrouch:this.eyeStand;this.eyeHeight=ze(this.eyeHeight,h,13,t);let u=this.woundLevel>=2?.48:this.woundLevel>=1?.78:1,f=6.1;this.sprinting&&(f=9.1),this.crouching&&(f=3),this.aiming&&(f=Math.min(f,3.5)),(this.input.isDown("KeyQ")||this.input.isDown("KeyE"))&&(f=Math.min(f,3.2)),f*=u;let d=0,g=0;if(o){let C=ai(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),E=ai(Math.cos(this.yaw),0,-Math.sin(this.yaw)),R=C.multiplyScalar(n).add(E.multiplyScalar(r));R.lengthSq()>0&&R.normalize(),d=R.x*f,g=R.z*f}let x=this.grounded?o?42:18:10;this.velocity.x=ze(this.velocity.x,d,x,t),this.velocity.z=ze(this.velocity.z,g,x,t),Math.abs(this.velocity.x)<.003&&(this.velocity.x=0),Math.abs(this.velocity.z)<.003&&(this.velocity.z=0),this.grounded&&this.input.consume("Space")&&(this.velocity.y=6.3,this.grounded=!1,this.audio.jump());let m=this.position.x,p=this.position.z;if(this.world.moveHorizontal(this.position,this.velocity.x*t,this.velocity.z*t,this.radius,this.height,this.position.y,this.grounded?this.stepHeight:.02),this.horizontalSpeed=Math.hypot(this.position.x-m,this.position.z-p)/Math.max(t,1e-4),this.grounded){let C=this.world.walkableTop(this.position.x,this.position.z,this.radius,this.position.y+this.stepHeight);Number.isFinite(C)&&(C>this.position.y-.02?(this.position.y=C,this.velocity.y=0):this.position.y-C<=.52?(this.position.y=C,this.velocity.y=0):(this.grounded=!1,this.velocity.y=0))}if(!this.grounded){let C=this.position.y;this.velocity.y-=this.gravity*t;let E=C+this.velocity.y*t;if(this.velocity.y>0){let R=this.world.ceilingHeight(this.position.x,this.position.z,this.radius,C,this.height);Number.isFinite(R)&&E+this.height>R&&(E=R-this.height,this.velocity.y=0)}if(this.velocity.y<0){let R=this.world.landingTop(this.position.x,this.position.z,this.radius,C+.12);if(Number.isFinite(R)&&E<=R){E=R,this.grounded=!0;let I=Math.min(1,Math.abs(this.velocity.y)/9);this.landingDip=-.035*I,Math.abs(this.velocity.y)>3.2&&this.audio.land(I>.65),this.velocity.y=0}}this.position.y=E}this.grounded&&this.horizontalSpeed>1.2?(this.stepTimer-=t*(this.sprinting?1.5:this.crouching?.65:1),this.stepTimer<=0&&(this.audio.footstep(this.sprinting?1.8:1,0),this.stepTimer=this.sprinting?.28:this.crouching?.62:.42)):this.stepTimer=Math.max(0,this.stepTimer-t),this.reloading&&(this.reloadTimer+=t,this.reloadTimer>=this.reloadDuration&&(this.reloading=!1,this.reloadTimer=0,this.ammo=this.magSize,this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0}))),this.input.consume("KeyR")&&this.startReload(),this.grounded&&this.horizontalSpeed>.2?this.bobTime+=t*(this.sprinting?12.5:this.crouching?5.5:8.5)*Math.min(1,this.horizontalSpeed/5.5):this.bobTime+=t*1.2,this.updateADS(t),this.updatePeek(t),this.updateCamera(t),this.updateWeapon(t),this.input.consumeMouse(0)&&!this.reloading&&this.fireCooldown<=0&&!this.sprinting&&this.tryFire(),this.aimCheck-=t,this.aimCheck<=0&&(this.aimCheck=.055,this.updateAimTarget());let b=this.weapon.userData;if(this.flashTimer>0){let C=this.flashTimer/.07;b.flashMat.opacity=Math.min(1,C)*.95,b.flash.visible=!0,b.flash.scale.setScalar(.34+Math.random()*.18),b.flash.material.rotation=Math.random()*Math.PI,b.flashLight.intensity=20*C}else b.flashMat.opacity=0,b.flash.visible=!1,b.flashLight.intensity=0;let S=this.computeSpread();this.crosshairSpread=S;let v=Math.max(7,Math.min(28,6+S*700));this.ui.setSpread(v),this.ui.setAmmo(this.ammo,{reloading:this.reloading,progress:this.reloading?this.reloadTimer/this.reloadDuration:0}),this.ui.setAimTarget(this.aimPart),this.audio.updateHeartbeat(t,this.woundLevel)}updateADS(t){let e=this.sprinting?81:78,i=this.adsT>.02?78+-23*this.adsT:e;Math.abs(this.camera.fov-i)>.01&&(this.camera.fov=ze(this.camera.fov,i,14,t),this.camera.updateProjectionMatrix())}updateWeapon(t){if(!this.weaponEnabled)return;this.weapon.position.copy(this.weaponReadyPosition),this.weapon.rotation.copy(this.weaponReadyRotation);let e=this.adsT,i=new A().lerpVectors(this.weaponHome,this.weaponAds,e),n=(1-e*.72)*Math.min(1,this.horizontalSpeed/5.5),r=Math.cos(this.bobTime)*.012*n,o=Math.abs(Math.sin(this.bobTime))*.012*n,a=-this.lookSwayX*.022*(1-e*.7),c=this.lookSwayY*.018*(1-e*.7),l=this.sprinting?1:0,h=this.reloading?Math.sin(Math.min(1,this.reloadTimer/this.reloadDuration)*Math.PI):0,u=i.clone(),f=this.peekAmount;u.x+=r+a+f*.055*(1-e),u.y-=Math.abs(f)*.018*(1-e),u.z-=Math.abs(f)*.045,u.y+=o+c-l*.06-h*.15,u.z+=this.recoil*.085+l*.035,this.weapon.position.lerp(u,1-Math.exp(-18*t)),this.weapon.rotation.x=ze(this.weapon.rotation.x,.012+this.recoil*.1-l*.22+h*.42,16,t),this.weapon.rotation.y=ze(this.weapon.rotation.y,.18*(1-e)+this.lookSwayX*.028+(this.sprinting?.24:0),13,t),this.weapon.rotation.z=ze(this.weapon.rotation.z,.006-l*.18+h*.32+this.lookSwayX*.015-f*.14*(1-e*.4),11,t);let d=ai(0,.148,.064).multiplyScalar(.66).applyEuler(this.weapon.rotation);this.weapon.position.x=Te.lerp(this.weapon.position.x,-d.x,e),this.weapon.position.y=Te.lerp(this.weapon.position.y,-d.y,e);let g=this.weapon.userData.slideBaseZ;this.weapon.userData.slide.position.z=g+this.recoil*.045,this.weaponReadyPosition.copy(this.weapon.position),this.weaponReadyRotation.copy(this.weapon.rotation),this.fitWeaponPose(t)}fitWeaponPose(t=0){let e=this.weaponReadyPosition.clone();e.x*=1-.55*(1-this.adsT),e.y+=.13*(1-this.adsT),e.z+=.15;let i=sf(this.world,this.weapon,mh,this.getEyePosition(),this.weaponReadyPosition,this.weaponReadyRotation,e,this.weaponCompression,t);if(this.weaponCompression=i.amount,i.clear){this.weaponRetraction=0,this.weaponObstructed=!1,this.weapon.visible=this.weaponEnabled,this.ui.setWeaponBlocked(!1);return}let n=El(this.world,this.weapon,mh,this.getEyePosition(),this.weaponReadyPosition,this.weaponReadyRotation,ai(0,-.14,-.08),new Ce(-1.12,0,this.peekAmount*-.08),this.weaponRetraction,t);this.weaponRetraction=n.amount,this.weaponObstructed=n.hidden||n.amount>.025,this.weapon.visible=this.weaponEnabled&&!n.hidden,this.ui.setWeaponBlocked(this.weaponObstructed)}computeSpread(){let t=this.adsT>.62?.0015:.0055,e=Math.min(1,this.horizontalSpeed/7);return t+=e*(this.adsT>.62?.004:.0125),this.grounded||(t+=.022),this.sprinting&&(t+=.016),this.crouching&&(t*=.72),t+=this.woundLevel*.0055,this.input.mouse[0]&&(t+=.0015),t}updateAimTarget(){if(this.weaponObstructed){this.aimPart=null;return}let{origin:t,dir:e}=this.getAimRay(),i=this.callbacks.getEnemyHitMeshes(),n=this.world.bulletMeshes.concat(i);this.aimRaycaster.set(t,e),this.aimRaycaster.far=130;let r=this.aimRaycaster.intersectObjects(n,!1);r.length&&r[0].object.userData.enemy&&r[0].object.userData.part?this.aimPart=r[0].object.userData.part:this.aimPart=null}tryFire(){if(this.reloading||this.dead||this.fireCooldown>0||(this.fitWeaponPose(),this.weaponObstructed))return;if(this.ammo<=0){this.audio.emptyClick(),this.fireCooldown=.25,this.startReload();return}this.ammo--,this.shotsFired++,this.fireCooldown=this.fireRate,this.recoil=Math.min(1.35,this.recoil+.72),this.recoilYaw+=(Math.random()-.5)*.4,this.flashTimer=.07,this.shake=Math.min(1,this.shake+.17),this.pitch+=(this.adsT>.62?.0045:.0105)+Math.random()*.0035,this.yaw+=(Math.random()-.5)*.003,this.pitch=Math.min(1.42,this.pitch),this.audio.gunshot(!0),this.callbacks.onAmmo(this.ammo,{reloading:!1,progress:0}),this.ui.setAmmo(this.ammo);let t=this.computeSpread(),{origin:e,dir:i}=this.getAimRay(),n=new A().crossVectors(i,ai(0,1,0)).normalize(),r=new A().crossVectors(n,i).normalize(),o=i.clone().addScaledVector(n,(Math.random()-.5)*t*2).addScaledVector(r,(Math.random()-.5)*t*2).normalize(),a=this.callbacks.getEnemyHitMeshes(),c=this.world.bulletMeshes.concat(a);this.raycaster.set(e,o),this.raycaster.far=130;let l=this.raycaster.intersectObjects(c,!1),h=l.length?l[0]:null;this.camera.updateMatrixWorld(!0);let u=this.weapon.localToWorld(this.weapon.userData.muzzle.clone()),f;h?f=h.point.clone():f=e.clone().addScaledVector(o,90);let d=f.clone().sub(u),g=this.world.raycastWorld(u,d.clone().normalize(),d.length()-.015);if(g&&(h=g,f=g.point.clone()),this.effects.tracer(u,f,16773328,.07,.65),this.effects.casing(this.weapon.localToWorld(this.weapon.userData.ejection.clone()),o),h)if(h.object.userData.enemy){let x=h.object.userData.enemy,m=h.object.userData.part||"body";this.effects.blood(h.point,o,m==="head"),x.takeBullet(m,o,h.point),this.audio.hitmarker(m==="head"),this.ui.hitmarker(m==="head",x.downed||x.dead),m==="head"&&(this.shake=Math.min(1,this.shake+.18)),this.callbacks.onEnemyHit(x,m,h)}else this.effects.impact(h.point,h),Math.random()<.55&&this.audio.bodyImpact(),this.callbacks.onWorldHit(h);this.callbacks.onShot({origin:e,dir:o,hit:h,ammo:this.ammo}),this.callbacks.alertEnemies(this.position.clone(),26,"gunshot")}startReload(){this.reloading||this.dead||this.ammo>=this.magSize||(this.reloading=!0,this.reloadTimer=0,this.audio.reload(),this.callbacks.onReloadStart(),this.ui.setAmmo(this.ammo,{reloading:!0,progress:0}))}takeDamage(t,e=null){if(this.dead)return!1;if(this.lastDamageSource=e,t==="head")return this.bodyHits=3,this.woundLevel=2,this.die("head"),!0;if(t==="limb")return this.woundLevel=Math.max(this.woundLevel,1),this.bodyHits=Math.max(this.bodyHits,1),this.wounded=!0,this.shake=Math.min(1.3,this.shake+.7),this.pitch+=(Math.random()-.5)*.03,this.yaw+=(Math.random()-.5)*.04,this.audio.hurt(1),this.ui.damage(1),this.ui.setCondition(1),this.callbacks.onPlayerDamaged(1,"limb",e),!0;this.bodyHits++;let i=this.bodyHits>=3?3:this.bodyHits===2?2:1;return this.woundLevel=Math.min(2,i),this.wounded=!0,this.shake=Math.min(1.4,this.shake+(i>=2?1.25:.75)),this.pitch+=(Math.random()-.5)*(i>=2?.08:.035),this.yaw+=(Math.random()-.5)*(i>=2?.09:.04),this.audio.hurt(i),this.ui.damage(i),this.ui.setCondition(i),this.callbacks.onPlayerDamaged(i,t,e),i>=3&&this.die("body"),!0}die(t){this.dead||(this.dead=!0,this.ui.setWeaponBlocked(!1),this.lean=this.peekAmount=0,this.leanOffset.set(0,0,0),this.deathCause=t,this.deathTimer=0,this.reloading=!1,this.aiming=!1,this.audio.death(),this.callbacks.onDeath(t))}updateDeath(t){this.deathTimer+=t;let e=Math.min(1,this.deathTimer/1.15),i=1-Math.pow(1-e,3);this.deathRoll=i*(this.deathCause==="head"?.65:.92),this.pitch=ze(this.pitch,-.28,3.3,t),this.eyeHeight=ze(this.eyeHeight,.34,3.2,t),this.camera.position.set(this.position.x,this.position.y+this.eyeHeight,this.position.z),this.camera.rotation.set(this.pitch,this.yaw,this.deathRoll),this.camera.rotation.order="YXZ",this.camera.updateMatrixWorld(!0),this.deathTimer>.18&&(this.weapon.visible=!1),this.ui.setAimTarget(null),this.ui.setAmmo(this.ammo,{reloading:!1,progress:0})}getDebugState(){return{peek:+this.peekAmount.toFixed(3),weaponRetraction:+this.weaponRetraction.toFixed(3),weaponCompression:+this.weaponCompression.toFixed(3),weaponObstructed:this.weaponObstructed,head:this.getHeadSphere().center.toArray(),x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),yaw:+this.yaw.toFixed(3),pitch:+this.pitch.toFixed(3),grounded:this.grounded,crouching:this.crouching,sprinting:this.sprinting,aiming:this.aiming,ammo:this.ammo,reloading:this.reloading,dead:this.dead,woundLevel:this.woundLevel,bodyHits:this.bodyHits,shotsFired:this.shotsFired,aimPart:this.aimPart}}}});function lf(s,t,e,i){let n=s.shoulder.position,r=t.clone().sub(n),o=Te.clamp(r.length(),.035,s.upperLength+s.foreLength-.001);r.normalize();let a=n.clone().addScaledVector(r,o),c=(s.upperLength**2-s.foreLength**2+o**2)/(2*o),l=e.clone().addScaledVector(r,-e.dot(r)).normalize(),h=n.clone().addScaledVector(r,c).addScaledVector(l,Math.sqrt(Math.max(0,s.upperLength**2-c**2)));s.shoulder.quaternion.setFromUnitVectors(af,h.clone().sub(n).normalize());let u=new _e().setFromUnitVectors(af,a.sub(h).normalize());s.elbow.quaternion.copy(s.shoulder.quaternion).invert().multiply(u),s.wrist.quaternion.copy(u).invert().multiply(i)}function cf(){let s=new ne(1,1,1),t=s.attributes.position;for(let e=0;e<t.count;e++){let i=t.getY(e)>0;t.setXYZ(e,t.getX(e)*(i?.42:.32),t.getY(e)*.46,t.getZ(e)*(i?.3:.26))}return s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}var af,xh=Me(()=>{Ve();af=new A(0,-1,0)});function Hy(s,t){return s.onBeforeCompile=e=>{e.uniforms.uRimColor=Oy,e.uniforms.uRimPower=zy,e.uniforms.uRimStrength={value:t},e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uRimColor;
uniform float uRimPower;
uniform float uRimStrength;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float rimFacing = saturate(dot(normalize(vViewPosition), normal));
        totalEmissiveRadiance += uRimColor * (pow(1.0 - rimFacing, uRimPower) * uRimStrength);`)},s.customProgramCacheKey=()=>"guard-rim",s}function ky(s){let t=xi(s.map(([e,i,n,r])=>{let o=e.index?e.toNonIndexed():e;return o.translate(i,n,r),o}));for(let[e]of s)e.dispose();return t}function hf(s){return{RoundedBoxGeometry:Cn,mergeGeometries:xi,addRimLight:Hy,mergeParts:ky,invisibleHitMaterial:Al,enemy:s,variant:(parseInt(s.id.replace(/\D/g,""),10)||0)%3,elite:!!s.elite}}var Oy,zy,Al,uf=Me(()=>{Ve();vl();qs();Oy={value:new Lt(11124694)},zy={value:2.4};Al=new pe({transparent:!0,opacity:0,depthWrite:!1,colorWrite:!1})});function Bi(s){let{RoundedBoxGeometry:t,addRimLight:e,mergeParts:i,enemy:n,variant:r,elite:o}=s,a=e(new Ee({color:[2107702,2566705,2437177][r],roughness:.92,metalness:.02,flatShading:!0}),.3),c=e(new Ee({color:[3622229,4277066,3885648][r],roughness:.84,metalness:.04,flatShading:!0}),.3),l=e(new Ee({color:[12562588,13220262,11049095][r],roughness:.86,metalness:0,flatShading:!0}),.16),h=e(new Ee({color:790291,roughness:.9,metalness:.02}),.22),u=new Ee({color:12501435,roughness:.95}),f=new Ee({color:7371141,roughness:.45,metalness:.65}),d=new pe({color:16724040,toneMapped:!1}),g=new Ue({color:11714247,transparent:!0,opacity:.36,depthWrite:!1}),x=new Ue({color:6582910,transparent:!0,opacity:.22,depthWrite:!1});n.materials={suit:a,suitLight:c,skin:l,edge:g,edgeDim:x,red:d};let m=(E,R,I,y,_,w=g,D=n.upperBody)=>{let F=new Zt(E,R);if(F.position.set(I,y,_),F.castShadow=!0,F.receiveShadow=!0,D.add(F),w){let B=new di(new Li(E),w);B.renderOrder=2,F.add(B)}return F},p=(E,R,I,y=.015)=>new t(E,R,I,1,y),b=(E,R,I,y,_,w,D=h,F=n.upperBody)=>m(new ne(E,R,I),D,y,_,w,null,F),S=(E,R,I,y,_)=>{let w=new Sn;return w.moveTo(-.06*E,.14),w.lineTo(.065*E,.07),w.lineTo(.018*E,-.13),w.lineTo(-.035*E,-.02),w.closePath(),m(new ln(w,{depth:.012,bevelEnabled:!1}),R,I,y,_,x)};n.legs=[-1,1].map(E=>{let R=new ge;R.position.set(E*.13,.86,0),n.visual.add(R),m(p(.17,.42,.22),a,0,-.21,0,x,R);let I=new ge;I.position.y=-.42,R.add(I),m(p(.16,.4,.21),a,0,-.2,0,x,I);let y=m(p(.18,.1,.32,.023),h,0,-.4,0,x,I);return b(.175,.018,.3,0,-.032,0,f,y),{hip:R,knee:I,shoe:y,side:E}}),n.torso=m(cf(),c,0,1.24,0,g),n.abdomen=m(p(.3,.23,.26,.025),a,0,.96,0,x),n.pelvis=new ge,n.visual.add(n.pelvis);let v=E=>(n.pelvis.add(E),E);n.coatTail=v(m(p(.42,.42,.05,.015),a,0,.85,.12,x)),v(m(p(.35,.13,.28),a,0,.87,0,x)),v(b(.37,.045,.29,0,.91,0,h)),v(b(.045,.036,.014,0,.91,-.151,f)),v(b(.1,.15,.055,.23,.79,.075,h)),b(.155,.3,.012,0,1.31,-.151,u),S(-1,a,-.105,1.33,-.172),S(1,a,.105,1.33,-.172),b(.11,.012,.014,-.12,1.21,-.16,h),b(.045,.02,.015,-.12,1.23,-.16,o?d:u),b(.007,.105,.014,.04,1.02,-.159,h),b(.022,.018,.016,.04,1.12,-.16,f),n.arms=[-1,1].map(E=>{let R=new ge;R.position.set(E*.29,1.4,0),n.upperBody.add(R);let I=new ge;I.position.y=-.32,R.add(I);let y=new ge;y.position.y=-.3,I.add(y),m(p(.14,.14,.21,.025),c,0,-.018,0,x,R);let _=m(p(.112,.32,.125),a,0,-.16,0,x,R);m(p(.113,.09,.122,.02),a,0,0,0,x,I);let w=m(p(.098,.3,.112),c,0,-.15,0,x,I),D=m(p(.082,.095,.1),h,0,0,0,x,y);return{side:E,shoulder:R,elbow:I,wrist:y,upper:_,fore:w,hand:D,upperLength:.32,foreLength:.3}}),n.headVisual=m(p(.25,.25,.26,.042),l,0,1.66,-.005,x);let C=[];for(let E of[-1,1])C.push([p(.096,.051,.016,.004),E*.055,.025,-.132]),C.push([new ne(.009,.013,.15),E*.128,.035,-.055]);C.push([new ne(.019,.012,.016),0,.034,-.132]),C.push([new ne(.023,.046,.03),-.137,-.005,.008]),m(i(C),h,0,0,0,null,n.headVisual),b(.196,.009,.005,0,.025,-.1415,d,n.headVisual),m(new Xi(.075,.09,.13,6),l,0,1.53,0,x),S(-1,u,-.038,1.43,-.154).scale.set(.55,.35,1),S(1,u,.038,1.43,-.154).scale.set(.55,.35,1),b(.035,.037,.018,0,1.445,-.17,d),b(.028,.21,.015,0,1.31,-.171,d)}var $r=Me(()=>{Ve();xh()});var df=Me(()=>{$r()});var ff=Me(()=>{$r()});var pf=Me(()=>{$r()});function gf(){let s=globalThis.__LOF_GUARD_STYLE;return!s&&typeof location<"u"&&(s=new URLSearchParams(location.search).get("guard")),mf[s]||mf.current}var mf,xf=Me(()=>{$r();df();ff();pf();mf={current:Bi,suit:Bi,trench:Bi,shadow:Bi}});function Xy(s,t){let e=t-s;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e}function yf(s,t,e,i){return s+Xy(s,t)*(1-Math.exp(-e*i))}function qy(s,t){return Math.atan2(-s,-t)}function Yy(){if(Jr)return Jr;let s=document.createElement("canvas");s.width=64,s.height=64;let t=s.getContext("2d"),e=t.createRadialGradient(32,32,2,32,32,31);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.55,"rgba(255,255,255,0.8)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Jr=new Ze(s),Jr.colorSpace=he,Jr}function vf(){if(fn)return fn;let s=96,t=6,e=new Uint8Array(s*s*4);for(let i=0;i<s;i++)for(let n=0;n<s;n++){let r=(n+.5)/s*2-1,o=(i+.5)/s*2-1,a=Math.hypot(r,o),c=Math.atan2(o,r),l=Math.exp(-((a/.27)**2)),h=.26*Math.exp(-((a/.56)**2)),u=0;for(let x=0;x<t;x++){let m=Math.abs(c-(x*Math.PI*2/t+.3));m>Math.PI&&(m=Math.PI*2-m);let p=x%2?.6:.97,b=Math.sin(m)*a;u+=Math.exp(-((b/.05)**2))*Math.pow(Math.max(0,1-a/p),1.5)}let f=Math.min(1,l+h+u*.85)*Math.max(0,Math.min(1,(1-a)/.1)),d=Math.min(1,l*1.25+u*.45),g=(i*s+n)*4;e[g]=255,e[g+1]=Math.round(255*(.52+.45*d)),e[g+2]=Math.round(255*(.2+.72*d)),e[g+3]=Math.round(255*f)}return fn=new bn(e,s,s,Ke),fn.colorSpace=he,fn.magFilter=Xe,fn.minFilter=Mi,fn.generateMipmaps=!0,fn.needsUpdate=!0,fn}var Le,Vy,Gy,Wy,Jr,Rl,_f,fn,Zy,Ky,yh,$y,_h,Cl,Mf=Me(()=>{Ve();rh();xh();Gr();uf();xf();fh();gh();dh();Le=(s,t,e)=>new A(s,t,e),Vy=new A,Gy=new A,Wy=new A;Jr=null;Rl=1.1,_f=.72,fn=null;Zy=.15,Ky=8,yh=class{constructor(t){this.scene=t,this.group=new ge,this.group.name="headshot-bursts",this.slots=[],this.next=0;for(let e=0;e<4;e++){let i=new Wi(new Ii({map:vf(),color:16724040,transparent:!0,opacity:0,blending:si,depthWrite:!1,toneMapped:!1})),n=new Ii({map:qr(),color:16720957,transparent:!0,opacity:0,blending:si,depthWrite:!1,toneMapped:!1}),r=new ge;r.visible=!1,r.add(i);let o=[];for(let a=0;a<Ky;a++){let c=new Wi(n);r.add(c),o.push({sprite:c,velocity:new A})}this.group.add(r),this.slots.push({group:r,core:i,drops:o,dropMaterial:n,active:!1,age:0})}this.scene.add(this.group)}spawn(t){let e=this.slots[this.next];this.next=(this.next+1)%this.slots.length,e.active=!0,e.age=0,e.group.visible=!0,e.core.position.copy(t),e.core.material.rotation=Math.random()*Math.PI;for(let i of e.drops)i.sprite.position.copy(t),i.velocity.set(Math.random()-.5,Math.random()*.9-.2,Math.random()-.5).normalize().multiplyScalar(1.4+Math.random()*2.2);this.update(0)}update(t){for(let e of this.slots){if(!e.active)continue;e.age+=t;let i=e.age/Zy;if(i>=1){e.active=!1,e.group.visible=!1;continue}let n=1-i;e.core.scale.setScalar(.16+.4*Math.sqrt(i)),e.core.material.opacity=n,e.dropMaterial.opacity=n;for(let r of e.drops)r.velocity.y-=7*t,r.sprite.position.addScaledVector(r.velocity,t),r.sprite.scale.setScalar(.06*(1-.5*i))}}clear(){for(let t of this.slots)t.active=!1,t.group.visible=!1}dispose(){this.scene.remove(this.group);for(let t of this.slots)t.core.material.dispose(),t.dropMaterial.dispose();this.slots=[]}},$y=[{id:"H-01",x:-12,z:7,floor:0,heading:-Math.PI*.5,accuracy:.7,zone:[-18,-7,1,11],reaction:.95,name:"ARCHIVE"},{id:"H-02",x:15,z:6,floor:0,heading:Math.PI*.5,accuracy:.6,zone:[7,18,2,11],reaction:.85,name:"SERVICE"},{id:"H-03",x:-16,z:-9,floor:0,heading:Math.PI,accuracy:.72,zone:[-18,-7,-14,-4],reaction:1.1,name:"BACK OFFICE"},{id:"H-04",x:1,z:-6,floor:0,heading:Math.PI,accuracy:.66,zone:[-3,3,-7,-2],reaction:.9,name:"STAIR MOUTH"},{id:"H-05",x:-12,z:-20,floor:3,heading:-Math.PI*.5,accuracy:.74,zone:[-18,-6,-22,-18],reaction:1,name:"NORTH GALLERY",elevated:!0},{id:"H-06",x:16,z:-10,floor:3,heading:Math.PI,accuracy:.78,zone:[13,18.7,-15.2,-7],reaction:1.05,name:"EAST GALLERY",elevated:!0},{id:"H-07",x:17,z:-21,floor:6,heading:Math.PI*.5,accuracy:.84,zone:[13,18.7,-23.3,-17],reaction:1.2,name:"CATWALK",elevated:!0,elite:!0}],_h=class{constructor(t,e){this.spec=t,this.scene=e.scene,this.world=e.world,this.player=e.player,this.callbacks=e.callbacks,this.manager=e.manager,this.id=t.id,this.name=t.name,this.accuracy=t.accuracy,this.elite=!!t.elite,this.zone=t.zone,this.elevated=!!t.elevated,this.floor=t.floor,this.aggression=t.aggression||0,this.position=Le(t.x,t.floor,t.z),this.radius=.3,this.height=1.8,this.yaw=t.heading,this.baseHeading=t.heading,this.time=Math.random()*10,this.alerted=!1,this.visiblePlayer=!1,this.sinceSeen=99,this.lastKnown=Le(t.x,t.floor,t.z),this.lastKnownHead=this.lastKnown.clone().add(Le(0,1.66,0)),this.lastKnownChest=this.lastKnown.clone().add(Le(0,1.15,0)),this.hasVisualMemory=!1,this.knownMobility=0,this.knownCrouching=!1,this.knownGrounded=!0,this.visionTimer=Math.random()*.15,this.state="guard",this.aimTimer=0,this.reaction=t.reaction||1,this.burstQueue=[],this.shotTimer=0,this.recoverTimer=0,this.searchTimer=0,this.strafeDir=Math.random()<.5?-1:1,this.strafeTimer=1+Math.random()*2,this.staggerTimer=0,this.flinch=0,this.recoilKick=0,this.flashTimer=0,this.bodyHits=0,this.limbHits=0,this.neutralized=!1,this.dead=!1,this.downed=!1,this.fallT=0,this.fallDirection=1,this.aimTargetPart="body",this.laserOpacity=0,this.alertedAt=0,this.shotsFired=0,this.lastShotAt=-10,this.cover=null,this.coverPhase="none",this.coverPath=[],this.coverTimer=0,this.coverDecisionTimer=0,this.blockedTimer=0,this.crouchT=0,this.weaponRaise=0,this.lean=0,this.moveSpeed=0,this.walkCycle=0,this.pursuitPath=[],this.pursuitGoal=null,this.pursuitTimer=0,this.rejectedCover=new Map,this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.root=new ge,this.root.position.copy(this.position),this.root.rotation.y=this.yaw,this.root.name=`enemy-${this.id}`,this.visual=new ge,this.root.add(this.visual),this.upperBody=new ge,this.leanPivot=new ge,this.leanPivot.position.y=1,this.visual.add(this.leanPivot),this.upperBody.position.y=-1,this.leanPivot.add(this.upperBody),this.scene.add(this.root),this.hitMeshes=[],this.materials={},this.buildShadow(),this.buildModel(),this.buildLaser(),this.root.updateMatrixWorld(!0)}buildModel(){gf()(hf(this));let t=Ml();t.scale.setScalar(.52),t.position.set(.25,1.22,-.25),this.upperBody.add(t),this.gun=t;let e=new Ii({map:vf(),color:16769720,transparent:!0,opacity:0,blending:si,depthWrite:!1,toneMapped:!1});this.muzzleFlash=new Wi(e),this.muzzleFlash.position.copy(t.userData.muzzle),this.muzzleFlash.scale.setScalar(.3),t.add(this.muzzleFlash),this.muzzleFlare=new Wi(new Ii({map:qr(),color:16763274,transparent:!0,opacity:0,blending:si,depthWrite:!1,toneMapped:!1})),this.muzzleFlare.position.copy(t.userData.muzzle),this.muzzleFlare.scale.set(.6,.075,1),t.add(this.muzzleFlare),this.flashShown=!1,this.muzzleLight=new Di(16761981,0,6,2),this.muzzleLight.position.copy(t.userData.muzzle),t.add(this.muzzleLight);let i=(n,r,o,a,c,l=this.upperBody)=>{let h=new Zt(n,Al);return h.position.set(o,a,c),h.userData.enemy=this,h.userData.part=r,h.castShadow=!1,h.receiveShadow=!1,l.add(h),this.hitMeshes.push(h),h};i(new ne(.26,.26,.28),"head",0,1.66,-.005),i(new ne(.43,.47,.32),"body",0,1.24,0),i(new ne(.32,.24,.28),"body",0,.96,0),i(new ne(.37,.16,.3),"body",0,.87,0,this.pelvis);for(let n of this.legs)i(new ne(.18,.42,.25),"limb",0,-.21,0,n.hip),i(new ne(.18,.4,.25),"limb",0,-.2,0,n.knee);for(let n of this.arms)n.upperHit=i(new ne(.12,.32,.135),"limb",0,-.16,0,n.shoulder),n.foreHit=i(new ne(.108,.3,.122),"limb",0,-.15,0,n.elbow);this.headHitbox=this.hitMeshes[0],this.chestHitbox=this.hitMeshes[1],this.animateIdle(0),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms()}buildShadow(){let t=new pi(1,1);t.rotateX(-Math.PI/2);let e=new pe({map:Yy(),color:0,transparent:!0,opacity:_f,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});this.shadow=new Zt(t,e),this.shadow.name="enemy-shadow",this.shadow.position.y=.02,this.shadow.renderOrder=1,this.shadow.scale.set(Rl,1,Rl),this.root.add(this.shadow)}buildLaser(){this.laserMat=uh(16722755,0),this.laserRibbon=new Xr({material:this.laserMat,minPixels:1.7,width:.009,core:.5}),this.laser=this.laserRibbon.mesh,this.laser.renderOrder=5,this.scene.add(this.laser)}get hitMeshesActive(){return!this.neutralized}update(t,e){if(this.time+=t,this.flinch=Math.max(0,this.flinch-t*3.2),this.recoilKick=Math.max(0,this.recoilKick-t*5.5),this.flashTimer=Math.max(0,this.flashTimer-t),this.updateMuzzleFlash(),this.sinceSeen+=t,this.staggerTimer=Math.max(0,this.staggerTimer-t),this.neutralized){this.updateNeutralized(t);return}if(this.visionTimer-=t,(this.visionTimer<=0||this.visiblePlayer)&&(this.visionTimer=.14+Math.random()*.12,(e.grace<=0||this.alerted)&&this.updateVision()),!this.alerted){this.state="guard",this.yaw=yf(this.yaw,this.baseHeading+Math.sin(this.time*.35)*.22,1.4,t),this.root.rotation.y=this.yaw,this.moveSpeed=0,this.animateIdle(t),this.aimGun(this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.root.updateMatrixWorld(!0),this.updateLaser(0);return}if(!!this.player.dead){this.moveSpeed=0,this.animateIdle(t),this.updateLaser(0),this.aimGun(this.getSceneForwardPoint(2.4,1.2)),this.updateArms(),this.root.updateMatrixWorld(!0);return}this.visiblePlayer&&(this.sinceSeen=0,this.rememberPlayer());let n=this.lastKnown.x-this.position.x,r=this.lastKnown.z-this.position.z,o=qy(n,r);if(this.updateMovement(t),this.yaw=yf(this.yaw,o,this.state==="aim"||this.state==="burst"?8.5:3.2,t),this.root.rotation.y=this.yaw,this.animateIdle(t),this.aimGun(this.weaponRaise>.3?this.getAimPoint(this.burstQueue[0]||"body"):this.getSceneForwardPoint(2.4,.25)),this.updateArms(),this.state==="guard"&&(this.state="aim",this.aimTimer=this.reaction*(.8+Math.random()*.55),this.burstQueue=["body","body","head"]),this.staggerTimer<=0&&!this.coverBlocksFire())if(this.state==="aim")this.aimTimer-=t,this.aimTimer<=0&&(this.visiblePlayer||this.canSuppress()?(this.state="burst",this.shotTimer=0):(this.state="search",this.searchTimer=1.5));else if(this.state==="burst"){if(this.shotTimer-=t,this.shotTimer<=0)if(!this.visiblePlayer&&!this.canSuppress())this.state="recover",this.recoverTimer=.9+Math.random()*.7;else{let l=this.fireCurrentShot();this.state!=="burst"?this.shotTimer=0:l?this.burstQueue.length===0?(this.state="recover",this.recoverTimer=1.35+Math.random()*1.15):this.shotTimer=this.burstQueue[0]==="head"?.42:.3+Math.random()*.14:this.shotTimer=.06}}else this.state==="recover"?(this.recoverTimer-=t,this.visiblePlayer&&this.recoverTimer<=0?(this.state="aim",this.aimTimer=.55+Math.random()*.55,this.burstQueue=["body","body","head"]):!this.visiblePlayer&&this.recoverTimer<=0&&(this.state="search",this.searchTimer=2.4)):this.state==="search"&&(this.searchTimer-=t,this.visiblePlayer?(this.state="aim",this.aimTimer=.55+Math.random()*.45,this.burstQueue=["body","body","head"]):this.searchTimer<=0&&(this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"]));this.aimTargetPart=this.burstQueue[0]||"body";let a=this.getAimPoint(this.aimTargetPart),c=0;!this.coverBlocksFire()&&(this.visiblePlayer||this.canSuppress())&&(this.state==="aim"?c=Math.max(0,Math.min(1,1-this.aimTimer/.6)):this.state==="burst"&&(c=1)),this.updateLaser(c,a)}updateMuzzleFlash(){if(this.flashTimer>0){let t=Math.min(1,this.flashTimer/.06);this.flashShown||(this.flashShown=!0,this.muzzleFlash.material.rotation=Math.random()*Math.PI,this.muzzleFlare.scale.x=.55+Math.random()*.2),this.muzzleFlash.material.opacity=t,this.muzzleFlash.visible=!0,this.muzzleFlare.material.opacity=.8*t,this.muzzleFlare.visible=!0,this.muzzleLight.intensity=10*t,this.muzzleFlash.scale.setScalar(.36+Math.random()*.14)}else this.flashShown=!1,this.muzzleFlash.material.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.material.opacity=0,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0}updateNeutralized(t){this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0,this.fallT=Math.min(1,this.fallT+t*(this.dead?2.7:1.6));let e=1-Math.pow(1-this.fallT,3);this.visual.rotation.x=this.fallDirection*1.42*e,this.visual.rotation.z=this.fallDirection*.08*e,this.visual.position.y=-.06*e,this.visual.position.z=.24*e*this.fallDirection;let i=Rl*(1-.2*this.crouchT);this.shadow.scale.set(i*(1+.25*e),1,i*(1+1.5*e)),this.shadow.position.z=.78*e*this.fallDirection,this.shadow.material.opacity=_f*(1-.45*e),this.root.updateMatrixWorld(!0)}animateIdle(t){let e=Math.sin(this.time*1.8)*.006;this.visual.position.y=e+this.flinch*.02,this.visual.rotation.z=this.flinch*.08+Math.sin(this.time*.8)*.004,this.flinch>.01?this.visual.rotation.x=-this.flinch*.12:this.neutralized||(this.visual.rotation.x*=.8);let n=this.cover&&this.coverPhase==="hidden"&&this.cover.crouch?1:0;this.crouchT+=(n-this.crouchT)*(1-Math.exp(-12*t)),this.height=1.8-this.crouchT*.78;let r=this.cover&&["peeking","exposed"].includes(this.coverPhase)&&this.cover.lean||0;this.lean+=(r-this.lean)*(1-Math.exp(-12*t));let o=this.position.clone().add(Le(0,1.66-this.crouchT*.78,0)),a=Le(Math.cos(this.yaw),0,-Math.sin(this.yaw)),l=ul(this.world,o,a,this.lean).dot(a)/.52,h=-l*.55;this.poseLean=l,this.leanPivot.rotation.z=h,this.leanPivot.position.set(l*.52+.66*Math.sin(h),1-this.crouchT*.78-Math.abs(l)*.03,0),this.pelvis.position.set(this.leanPivot.position.x,-this.crouchT*.78-Math.abs(l)*.03,0),this.coatTail.scale.y=1-this.crouchT*.75,this.coatTail.position.y=.85+this.crouchT*.16,this.chestHitbox.scale.y=1-this.crouchT*.1;let u=Rl*(1-.2*this.crouchT);this.shadow.scale.set(u,1,u);let f=this.alerted&&!this.player.dead&&!this.coverBlocksFire()&&(this.state==="aim"||this.state==="burst")?1:0;this.weaponRaise+=(f-this.weaponRaise)*(1-Math.exp(-16*t));let d=this.alerted?Le(.16,1.08,-.27):Le(.34,.84,-.09);this.gun.position.lerpVectors(d,Le(.07,1.37,-.35),this.weaponRaise),this.gun.position.x=Te.lerp(d.x,.07,Te.smoothstep(this.weaponRaise,.15,.65)),this.gun.position.y=Te.lerp(d.y,1.37,Te.smoothstep(this.weaponRaise,0,.8)),this.gun.position.z=Te.lerp(d.z,-.35,Te.smoothstep(this.weaponRaise,0,.6));let g=l;this.gun.position.x+=g*.015,this.gun.position.z-=Math.abs(g)*.01,this.gunReadyPosition=this.gun.position.clone(),this.walkCycle+=t*this.moveSpeed*5;for(let x of this.legs){let m=this.walkCycle+(x.side<0?0:Math.PI),p=Math.min(1,this.moveSpeed)*(1-this.crouchT),b=Math.sin(m)*.18*p,S=.05+Math.max(0,Math.cos(m))*.08*p;x.hip.position.set(x.side*.13+this.pelvis.position.x,.86-this.crouchT*.62-Math.abs(l)*.03,0);let v=Le(x.side*(.13+Math.abs(l)*.09)+l*.08,S,b),C=v.clone().sub(x.hip.position),E=Math.min(.819,C.length());C.normalize();let R=(.42**2-.4**2+E**2)/(2*E),I=Le(0,0,-1).addScaledVector(C,C.z).normalize(),y=x.hip.position.clone().addScaledVector(C,R).addScaledVector(I,Math.sqrt(Math.max(0,.42**2-R**2)));x.hip.quaternion.setFromUnitVectors(Le(0,-1,0),y.clone().sub(x.hip.position).normalize());let _=new _e().setFromUnitVectors(Le(0,-1,0),v.clone().sub(y).normalize());x.knee.quaternion.copy(x.hip.quaternion).invert().multiply(_),x.shoe.quaternion.copy(_).invert()}this.stylePose&&this.stylePose(this)}updateArms(){this.root.updateMatrixWorld(!0);let t=Te.smoothstep(this.weaponRaise,.12,.75);for(let e of this.arms){let i=this.upperBody.worldToLocal(this.gun.localToWorld(this.gun.userData.grips[e.side<0?0:1].clone())),n=Le(e.side*.32,.79,-.025),r=i.clone();e.side<0&&r.set(Te.lerp(n.x,i.x,Te.smoothstep(t,.3,1)),Te.lerp(n.y,i.y,Te.smoothstep(t,0,.65)),Te.lerp(n.z,i.z,Te.smoothstep(t,0,.6)));let o=new _e().setFromEuler(new Ce(-.06,0,e.side*.08)),a=e.side>0?this.gun.quaternion:o.slerp(this.gun.quaternion,t);lf(e,r,Le(e.side*2,-.45,-.65),a)}this.root.updateMatrixWorld(!0)}updateVision(){if(this.player.dead){this.visiblePlayer=!1;return}let t=this.player.position.x,e=this.player.position.z,i=t-this.position.x,n=e-this.position.z,r=Math.hypot(i,n);if(r>52){this.visiblePlayer=!1;return}let o=-Math.sin(this.yaw),a=-Math.cos(this.yaw),c=(i*o+n*a)/Math.max(.001,r),l=r<7?-.8:.28;if(!this.alerted&&c<l){this.visiblePlayer=!1;return}let h=this.getHeadSphere().center.add(Le(0,-.08,0)),u=this.player.getHeadSphere().center,f=this.player.getChestPoint(),d=this.world.lineOfSight(h,u),g=this.world.lineOfSight(h,f);this.visiblePlayer=d||g,this.visiblePlayer&&(this.rememberPlayer(),this.alerted||this.alert(this.player.position,"visual"))}rememberPlayer(){this.hasVisualMemory=!0,this.sinceSeen=0,this.lastKnown.copy(this.player.position),this.lastKnownHead.copy(this.player.getHeadSphere().center),this.lastKnownChest.copy(this.player.getChestPoint()),this.knownMobility=Math.min(1,this.player.horizontalSpeed/6.5),this.knownCrouching=this.player.crouching,this.knownGrounded=this.player.grounded}canSuppress(){return this.hasVisualMemory&&this.sinceSeen<=1.15}getAimPoint(t){return t==="head"?this.lastKnownHead:this.lastKnownChest}alert(t,e="noise",i=0){let n=this.alerted;if(this.alerted=!0,t&&e!=="visual"&&(e==="gunshot"||!n)&&(this.lastKnown.copy(t),(e==="gunshot"||!this.hasVisualMemory)&&(this.lastKnownHead.copy(t).y+=1.66,this.lastKnownChest.copy(t).y+=1.15)),!n){this.coverDecisionTimer=.25+Math.random()*.3;let r=e==="gunshot"?.7:1;this.aimTimer=this.reaction*r*(.8+Math.random()*.5),this.state="aim",this.burstQueue=["body","body","head"],this.aimTargetPart="body",e==="visual"&&(this.sinceSeen=0),this.callbacks.onAlert(this,e)}i>0&&(this.staggerTimer=Math.max(this.staggerTimer,i))}coverBlocksFire(){return this.coverPhase==="moving"||this.coverPhase==="hidden"||this.coverPhase==="peeking"}moveToward(t,e,i){let n=t.clone();n.x=Math.max(this.zone[0],Math.min(this.zone[1],n.x)),n.z=Math.max(this.zone[2],Math.min(this.zone[3],n.z));let r=n.sub(this.position);if(r.y=0,r.length()<.045)return!0;let o=this.position.clone();return r.setLength(Math.min(r.length(),e*i)),this.world.moveHorizontal(this.position,r.x,r.z,this.radius,this.height,this.floor,.03),Math.abs(this.world.walkableTop(this.position.x,this.position.z,this.radius,this.floor+.02)-this.floor)>.03&&this.position.copy(o),this.moveSpeed=this.position.distanceTo(o)/Math.max(i,1e-4),this.blockedTimer=this.moveSpeed<.08?this.blockedTimer+i:0,this.root.position.copy(this.position),Math.hypot(t.x-this.position.x,t.z-this.position.z)<.07}retreatToCover(){this.coverPhase="moving",this.coverPath=[this.cover.hide.clone()],this.state="recover",this.recoverTimer=.5,this.blockedTimer=0}abandonCover(){this.cover?.box&&this.rejectedCover.set(this.cover.box,this.time+15),this.cover=null,this.coverPath=[],this.coverPhase="none",this.coverDecisionTimer=1.5,this.blockedTimer=0,this.coverStallTime=0,this.fireBlockedSince=null,this.state=this.visiblePlayer?"aim":"search",this.aimTimer=.45,this.searchTimer=2.4,this.burstQueue=["body","body","head"]}recoverBlockedFire(){if(this.fireBlockedSince===null&&(this.fireBlockedSince=this.time),!(this.time-this.fireBlockedSince<.65))if(this.cover){if(this.peekAdjustments<2&&this.coverPhase==="exposed"){let t=Le(Math.cos(this.yaw),0,-Math.sin(this.yaw)),e=this.cover.peek.clone().addScaledVector(t,(this.cover.lean||1)*.26);if(this.peekAdjustments++,e.x>=this.zone[0]&&e.x<=this.zone[1]&&e.z>=this.zone[2]&&e.z<=this.zone[3]&&dn(this.world,e,this.radius)&&Ki(this.world,this.position,e,this.radius)){this.cover.peek.copy(e),this.coverPath=[e.clone()],this.coverPhase="peeking",this.state="aim",this.aimTimer=.45,this.fireBlockedSince=null;return}}this.abandonCover()}else this.state="recover",this.recoverTimer=.35,this.fireBlockedSince=null}pursue(t){this.pursuitTimer-=t,(this.pursuitTimer<=0||!this.pursuitGoal||this.pursuitGoal.distanceTo(this.lastKnown)>1.2)&&(this.pursuitGoal=this.lastKnown.clone(),this.pursuitPath=this.world.findRoute(this.position,this.lastKnown,this.zone),this.pursuitTimer=.8);let e=this.pursuitPath[0];e&&this.moveToward(e,this.elite?2.7:2.3,t)&&this.pursuitPath.shift()}updateMovement(t){if(this.moveSpeed=0,this.coverDecisionTimer-=t,this.cover&&this.coverPhase==="exposed"&&(this.coverStallTime+=t,this.coverStallTime>7&&this.abandonCover()),this.staggerTimer>.2)return;let e=Math.hypot(this.lastKnown.x-this.position.x,this.lastKnown.z-this.position.z);if(this.aggression&&this.state!=="burst"&&(!this.visiblePlayer&&this.sinceSeen>1.2&&e>1.3||this.visiblePlayer&&e>8&&this.bodyHits===0)){this.cover=null,this.coverPhase="none",this.coverPath=[],this.visiblePlayer||(this.state="search",this.searchTimer=1.5),this.pursue(t);return}if(this.cover&&(!this.visiblePlayer&&this.sinceSeen>6&&this.coverPhase==="exposed"&&this.coverTimer>.5||this.blockedTimer>.65)&&this.abandonCover(),!this.cover&&this.coverDecisionTimer<=0&&this.state!=="burst"&&this.hasVisualMemory){this.coverDecisionTimer=1.5+Math.random()*.5;for(let[r,o]of this.rejectedCover)o<=this.time&&this.rejectedCover.delete(r);this.cover=zd(this.world,this.position,this.lastKnownHead,this.zone,this.radius,this.rejectedCover),this.cover&&(this.peekAdjustments=0,this.coverStallTime=0,this.fireBlockedSince=null,this.coverPhase="moving",this.coverPath=this.cover.path.map(r=>r.clone()),this.state="recover",this.recoverTimer=.5)}if(this.cover){if(this.coverPhase==="moving"||this.coverPhase==="peeking"){let r=this.coverPath[0];(!r||this.moveToward(r,this.elite?2.6:2.2,t))&&this.coverPath.shift(),this.coverPath.length||(this.coverPhase==="moving"?(this.coverPhase="hidden",this.coverTimer=this.aggression?.4+Math.random()*.3:.65+Math.random()*.6):(this.coverPhase="exposed",this.coverTimer=0,this.visionTimer=0,this.state="aim",this.aimTimer=.6+Math.random()*.25,this.burstQueue=["body","body","head"]))}else if(this.coverPhase==="hidden")this.coverTimer-=t,this.coverTimer<=0&&(this.coverPhase="peeking",this.coverPath=[this.cover.peek.clone()]);else if(this.coverPhase==="exposed"&&(this.coverTimer+=t,this.state==="recover"||this.coverTimer>3.5&&this.state!=="burst")){if(this.aggression&&this.bodyHits===0&&this.visiblePlayer&&e>5){this.cover=null,this.coverPhase="none",this.coverDecisionTimer=2,this.state="aim",this.aimTimer=.65,this.burstQueue=["body","body","head"];return}this.visiblePlayer&&this.cover.threat.distanceTo(this.lastKnownHead)>3?(this.cover=null,this.coverPhase="none",this.coverDecisionTimer=0):this.retreatToCover()}return}if(!this.visiblePlayer&&this.state==="search"){this.position.distanceTo(this.lastKnown)>1.3&&this.moveToward(this.lastKnown,1.15,t);return}if(this.aggression&&this.visiblePlayer&&e>5&&this.state!=="burst"&&this.bodyHits===0){this.pursue(t);return}if(this.state==="burst")return;this.strafeTimer-=t,this.strafeTimer<=0&&(this.strafeTimer=1.4,this.strafeDir*=-1);let i=this.lastKnown.clone().sub(this.position);i.y=0,i.normalize();let n=Le(-i.z,0,i.x).multiplyScalar(this.strafeDir*.6);this.moveToward(this.position.clone().add(n),.7,t)}getSceneForwardPoint(t,e){return Le(this.position.x-Math.sin(this.yaw)*t,this.position.y+e,this.position.z-Math.cos(this.yaw)*t)}getHeadSphere(t=new ii){return this.root.updateMatrixWorld(!0),this.headHitbox.getWorldPosition(t.center),t.radius=.23,t}getChestPoint(t=new A){return this.root.updateMatrixWorld(!0),this.chestHitbox.getWorldPosition(t)}aimGun(t){if(!this.gun||!this.gun.parent)return;this.gunReadyPosition&&this.gun.position.copy(this.gunReadyPosition);let e=this.gun.parent;e.updateWorldMatrix(!0,!1);let i=e.worldToLocal(t.clone()),n=i.x-this.gun.position.x,r=i.y-this.gun.position.y,o=i.z-this.gun.position.z,a=Math.atan2(-n,-o),c=Math.atan2(r,Math.max(.001,Math.hypot(n,o)));this.gun.rotation.order="YXZ",this.gun.rotation.x=c+this.recoilKick*.25,this.gun.rotation.y=a,this.gun.rotation.z=this.recoilKick*.06+(this.poseLean||0)*.36;let l=El(this.world,this.gun,ph,this.getHeadSphere().center,this.gun.position.clone(),this.gun.rotation.clone(),Le(.14,1.11,-.19),new Ce(1.15,0,0,"YXZ"));this.weaponObstructed=l.hidden||l.amount>.025,this.gun.visible=!l.hidden}updateLaser(t,e){if(this.weaponObstructed||!e||t<=.01){this.laserMat.opacity+=(0-this.laserMat.opacity)*.22,this.laserMat.opacity<.01&&(this.laser.visible=!1);return}this.laser.visible=!0;let i=this.getMuzzleWorld(Vy),n=Gy.copy(e),r=Wy.subVectors(n,i),o=r.length(),a=this.world.raycastWorld(i,r.normalize(),o);a&&n.copy(a.point),this.laserRibbon.setEnds(i.x,i.y,i.z,n.x,n.y,n.z),this.laserMat.opacity+=(t*.27-this.laserMat.opacity)*.24}getMuzzleWorld(t=new A){return this.root.updateMatrixWorld(!0),this.gun.localToWorld(t.copy(this.gun.userData.muzzle))}fireCurrentShot(){if(this.coverBlocksFire()||!this.visiblePlayer&&!this.canSuppress()||this.player.dead)return!1;let t=this.getAimPoint(this.burstQueue[0]||"body").clone();this.aimGun(t);let e=this.getMuzzleWorld(),i=this.getHeadSphere().center;if(this.weaponObstructed||Rn(this.world,i,e.clone().sub(i),.015,!0)<.99)return this.recoverBlockedFire(),!1;if(this.weaponRaise<.9||this.crouchT>.15)return!1;let n=t.clone().sub(e);if(this.world.raycastWorld(e,n.clone().normalize(),Math.min(.7,n.length())))return this.recoverBlockedFire(),!1;this.fireBlockedSince=null,this.coverStallTime=0;let o=this.burstQueue.shift()||"body";this.aimTargetPart=o,this.shotsFired++,this.lastShotAt=this.time,this.flashTimer=.06,this.recoilKick=.22,this.staggerTimer=.02;let a=this.computeSpread(o);return this.callbacks.onEnemyFire(this,{muzzle:e,targetPart:o,target:t,spread:a}),!0}computeSpread(t){let e=this.position.distanceTo(this.lastKnown),n=(t==="head"?.0058:.0088)*(.9+e*.015),r=this.knownMobility;return n*=1+r*.75,this.knownCrouching&&(n*=.82),this.knownGrounded||(n*=1.2),this.visiblePlayer||(n*=1.45),n*=1.05+(1-this.accuracy)*.65,this.bodyHits>0&&(n*=1.12),this.limbHits>0&&(n*=1.1),this.elite&&(n*=.86),n}takeBullet(t,e,i){return this.neutralized?!1:(this.flinch=1,this.staggerTimer=.28,this.laserMat.opacity=0,this.coverDecisionTimer=0,this.cover&&this.coverPhase==="exposed"&&this.retreatToCover(),t==="head"?(this.neutralize("head",e),!0):t==="body"?(this.bodyHits++,this.bodyHits>=3&&this.neutralize("body",e),!0):(this.limbHits++,this.limbHits>=3&&this.neutralize("limb",e),!0))}neutralize(t,e=null){if(!this.neutralized){if(this.neutralized=!0,this.dead=t==="head",this.downed=!this.dead,this.state="downed",this.laser.visible=!1,this.laserMat.opacity=0,this.muzzleFlash.visible=!1,this.muzzleFlare.visible=!1,this.muzzleLight.intensity=0,this.fallT=0,e){let i=new A().crossVectors(e,Le(0,1,0));this.fallDirection=i.y>0?-1:1,Math.random()<.3&&(this.fallDirection*=-1)}else this.fallDirection=Math.random()<.5?-1:1;t==="head"&&(this.manager&&this.manager.spawnHeadBurst(this.getHeadSphere().center),this.headVisual.visible=!1,this.headHitbox.visible=!1,this.visual.position.y=.02),this.manager&&this.manager.neutralizedCount++,this.callbacks.onNeutralized(this,{cause:t})}}getDebugState(){return{id:this.id,x:+this.position.x.toFixed(2),y:+this.position.y.toFixed(2),z:+this.position.z.toFixed(2),alerted:this.alerted,visiblePlayer:this.visiblePlayer,state:this.state,bodyHits:this.bodyHits,neutralized:this.neutralized,dead:this.dead,downed:this.downed,aimTargetPart:this.aimTargetPart,burstQueue:[...this.burstQueue],shotsFired:this.shotsFired,lastKnown:this.lastKnown.toArray(),lastKnownHead:this.lastKnownHead.toArray(),sinceSeen:this.sinceSeen,pose:this.crouchT>.5?"crouched":this.weaponRaise>.5?"aiming":"low-ready",crouch:this.crouchT,peek:this.lean,coverPhase:this.coverPhase,peekAdjustments:this.peekAdjustments,rejectedCover:this.rejectedCover.size,weaponObstructed:!!this.weaponObstructed,coverName:this.cover?.box.name||null,coverHide:this.cover?.hide.toArray()||null,coverPeek:this.cover?.peek.toArray()||null,pursuing:this.aggression>0&&this.pursuitPath.length>0&&this.moveSpeed>.1,pursuitGoal:this.pursuitGoal?.toArray()||null}}dispose(){this.scene.remove(this.root),this.scene.remove(this.laser),this.laserRibbon.dispose(),this.laserMat.dispose(),this.root.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material?Array.isArray(t.material)?t.material:[t.material]:[];for(let i of e)if(i!==Al){for(let n of Object.values(i))n?.isTexture&&n.dispose();i.dispose()}})}},Cl=class{constructor({scene:t,world:e,player:i,callbacks:n}){this.scene=t,this.world=e,this.player=i,this.callbacks=n,this.enemies=[],this.neutralizedCount=0,this.globalAlerted=!1,this.grace=2.2,this.bursts=null,this.build()}spawnHeadBurst(t){this.bursts||(this.bursts=new yh(this.scene)),this.bursts.spawn(t)}build(){for(let t of this.world.enemySpecs||$y)this.enemies.push(new _h(t,{scene:this.scene,world:this.world,player:this.player,callbacks:this.callbacks,manager:this}))}reset(){for(let t of this.enemies)t.dispose();this.enemies=[],this.neutralizedCount=0,this.globalAlerted=!1,this.grace=2.2,this.bursts&&this.bursts.clear(),this.build()}update(t){this.grace>0&&(this.grace-=t);for(let e of this.enemies)e.update(t,this);this.bursts&&this.bursts.update(t)}updateCorpses(t){for(let e of this.enemies)e.neutralized&&e.updateNeutralized(t);this.bursts&&this.bursts.update(t)}alertAll(t,e="gunshot",i=55){this.grace>0&&e==="gunshot"&&(this.grace=0);let n=!1;for(let r of this.enemies){if(r.neutralized)continue;Math.hypot(r.position.x-t.x,r.position.z-t.z)<=i&&(r.alert(t,e,e==="gunshot"?Math.random()*.35:0),n=!0)}n&&!this.globalAlerted&&(this.globalAlerted=!0,this.callbacks.onGlobalAlert(e))}getHitMeshes(){let t=[];for(let e of this.enemies)e.neutralized||t.push(...e.hitMeshes);return t}get remaining(){return this.enemies.filter(t=>!t.neutralized).length}get total(){return this.enemies.length}getDebugState(){return{remaining:this.remaining,neutralized:this.neutralizedCount,globalAlerted:this.globalAlerted,enemies:this.enemies.map(t=>t.getDebugState())}}dispose(){for(let t of this.enemies)t.dispose();this.enemies=[],this.bursts&&(this.bursts.dispose(),this.bursts=null)}}});var jy=Pf(()=>{Ve();Hd();kd();Vd();dh();Kd();of();Mf();var bf=(s,t,e)=>new A(s,t,e),Sf=(s,t,e)=>Math.max(t,Math.min(e,s));function Jy(s){let t=Math.floor(s/60),e=Math.floor(s%60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}var vh=class{constructor(){this.canvas=document.getElementById("viewport"),this.renderer=new cl({canvas:this.canvas,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75)),this.renderer.setSize(window.innerWidth,window.innerHeight,!1),this.renderer.outputColorSpace=he,this.renderer.toneMapping=_a,this.renderer.toneMappingExposure=1.12,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ua,this.scene=new _r,this.scene.background=new Lt(329482),this.camera=new We(78,window.innerWidth/window.innerHeight,.03,180),this.scene.add(this.camera),this.input=new pl,this.audio=new ml,this.ui=new _l,this.effects=new yl(this.scene),this.world=ah(this.scene),this.state="menu",this.menuTime=0,this.runTime=0,this.dt=0,this.intentionalUnlock=!1,this.contactNotified=!1,this.globalAlertPlayed=!1,this.endCountdown=0,this.pointerLockAvailable="requestPointerLock"in this.canvas,this.debugNoAI=!1,this.stats=this.freshStats(),this.enemies=null,this.player=null,this.buildPlayer(),this.buildEnemies(),this.ui.bind({start:()=>this.startGame(),resume:()=>this.resumeGame(),restart:()=>this.startGame(),menu:()=>this.returnToMenu(),map:t=>this.changeMap(t)}),this.ui.setMission(this.world,this.enemies.total),this.bindDom(),this.ui.showMenu(),this.player.setWeaponVisible(!1),this.positionMenuCamera(0),this.resize(),this.clock=new Fr,this.loop=this.loop.bind(this),requestAnimationFrame(this.loop),window.__LOF=this}freshStats(){return{shots:0,hits:0,headshots:0,kills:0,bodyDowns:0,startTime:0}}buildPlayer(){this.player=new wl({camera:this.camera,scene:this.scene,world:this.world,input:this.input,audio:this.audio,effects:this.effects,ui:this.ui,callbacks:{onAmmo:()=>{},onReloadStart:()=>{},onShot:()=>{this.stats.shots=this.player.shotsFired},onWorldHit:()=>{},onEnemyHit:(t,e)=>{this.stats.hits++,e==="head"&&this.stats.headshots++},getEnemyHitMeshes:()=>this.enemies?this.enemies.getHitMeshes():[],alertEnemies:(t,e,i)=>{this.enemies&&this.enemies.alertAll(t,i,e)},onPlayerDamaged:(t,e)=>this.onPlayerDamaged(t,e),onDeath:t=>this.onPlayerDeath(t)}}),this.player.game=this}buildEnemies(){this.enemies=new Cl({scene:this.scene,world:this.world,player:this.player,callbacks:{onEnemyFire:(t,e)=>this.resolveEnemyShot(t,e),onAlert:(t,e)=>this.onEnemyAlert(t,e),onNeutralized:(t,e)=>this.onEnemyNeutralized(t,e),onGlobalAlert:t=>this.onGlobalAlert(t)}})}bindDom(){window.addEventListener("resize",()=>this.resize()),document.addEventListener("pointerlockchange",()=>{let t=document.pointerLockElement===this.canvas;if(this.input.locked=t,t){this.ui.setLockHint(!1),this.state==="playing"&&this.ui.hidePause();return}this.state==="playing"&&!this.intentionalUnlock&&this.pauseGame(),this.intentionalUnlock=!1}),document.addEventListener("pointerlockerror",()=>{this.ui.setLockHint(this.state==="playing")}),this.canvas.addEventListener("click",()=>{this.state==="playing"&&!this.input.locked&&this.requestLock()}),window.addEventListener("keydown",t=>{if(t.code==="Escape")this.state==="playing"&&this.pauseGame();else if(t.code==="KeyM"&&this.state==="playing"){let e=this.audio.toggleMute();this.ui.toast(e?"MUTED":"AUDIO ON")}}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.state==="playing"&&this.pauseGame()})}resize(){let t=window.innerWidth,e=window.innerHeight;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e,!1)}resetRun(){this.effects.clear(),this.player.reset(this.world.spawn,this.world.spawnYaw),this.player.setWeaponVisible(!0),this.enemies.reset(),this.stats=this.freshStats(),this.runTime=0,this.contactNotified=!1,this.globalAlertPlayed=!1,this.intentionalUnlock=!1,this.endCountdown=0,this.input.clear(),this.ui.reset(),this.ui.setEnemyCount(this.enemies.remaining)}startGame(){this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.resetRun(),this.state="playing",this.input.enabled=!0,this.ui.startRun(),this.ui.setFade(!0),setTimeout(()=>{this.ui.setFade(!1),this.ui.setIntro()},250),this.requestLock()}returnToMenu({resetEnemies:t=!0}={}){this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),t&&this.enemies.reset(),this.player.reset(this.world.spawn,this.world.spawnYaw),this.player.setWeaponVisible(!1),this.ui.showMenu(),this.menuTime=0,this.positionMenuCamera(0)}changeMap(t){!["hotel","interior"].includes(t)||t===this.world.id||(this.state="menu",this.input.enabled=!1,this.input.clear(),this.releaseLock(),this.effects.clear(),this.enemies.dispose(),this.world.dispose(),this.world=ah(this.scene,t),this.player.world=this.world,this.buildEnemies(),this.ui.setMission(this.world,this.enemies.total),this.returnToMenu({resetEnemies:!1}))}checkObjective(){return this.state!=="playing"||this.player.dead||!this.world.atExit(this.player.position)?!1:(this.beginVictory(),!0)}beginVictory(){this.state="victory",this.input.enabled=!1,this.input.clear(),this.endCountdown=.9,this.player.setWeaponVisible(!1)}pauseGame(){this.state==="playing"&&(this.state="paused",this.input.enabled=!1,this.input.clear(),this.ui.showPause(),this.releaseLock())}resumeGame(){this.state==="paused"&&(this.audio.init(),this.audio.resume(),this.audio.uiClick(),this.state="playing",this.input.enabled=!0,this.ui.hidePause(),this.requestLock())}async requestLock(){if(!this.pointerLockAvailable){this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u9F20\u6807\u9501\u5B9A\uFF0C\u8BF7\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0);return}for(let t of[{unadjustedMovement:!0},void 0])try{await this.canvas.requestPointerLock(t),this.ui.setLockHint(!1);return}catch{}this.state==="playing"&&this.pauseGame(),this.ui.showPause("\u6D4F\u89C8\u5668\u672A\u80FD\u9501\u5B9A\u9F20\u6807\u3002\u70B9\u51FB\u7EE7\u7EED\u91CD\u8BD5\uFF0C\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u6E38\u620F\u3002"),this.ui.setLockHint(!0)}releaseLock(){if(document.pointerLockElement){this.intentionalUnlock=!0;try{document.exitPointerLock()}catch{}}}finishRound(t){this.releaseLock();let e=this.stats.shots>0?Math.round(this.stats.hits/this.stats.shots*100):0;this.ui.showEnd({victory:t,reason:this.player.deathCause,stats:{time:Jy(this.runTime),accuracy:`${e}%`,headshots:String(this.stats.headshots).padStart(2,"0"),kills:String(this.stats.kills).padStart(2,"0")}}),this.ui.setEnemyCount(this.enemies.remaining),t&&this.audio.victory()}onEnemyAlert(t,e){e==="visual"&&!this.contactNotified&&(this.contactNotified=!0,this.audio.enemyAlert(),this.pushFeed("CONTACT",""))}onGlobalAlert(t){this.globalAlertPlayed||(this.globalAlertPlayed=!0,this.audio.enemyAlert(),t==="visual"&&this.pushFeed("CONTACT",""))}onEnemyNeutralized(t,e){this.stats.kills++,(e.cause==="body"||e.cause==="limb")&&this.stats.bodyDowns++;let i=this.enemies.remaining;this.ui.setEnemyCount(i),this.audio.neutralized(),e.cause==="head"?this.pushFeed("HOSTILE DOWN // HEADSHOT","head"):e.cause==="limb"?this.pushFeed("HOSTILE DOWN // LIMB",""):this.pushFeed("HOSTILE DOWN // INCAPACITATED",""),this.player.shake=Math.min(1,this.player.shake+.08),i===0&&this.state==="playing"&&(this.world.objective==="eliminate"?this.beginVictory():this.ui.toast("\u5A01\u80C1\u5DF2\u89E3\u9664\uFF0C\u7EE7\u7EED\u524D\u5F80\u5B89\u5168\u51FA\u53E3"))}onPlayerDamaged(t,e){let i=e==="limb"?"GRAZED":t>=2?"CRITICAL \u2014 MOVE":"HIT \u2014 TORSO";this.pushFeed(i,t>=2?"head":""),this.player.shake=Math.min(1.5,this.player.shake+(t>=2?.65:.25))}onPlayerDeath(t){this.state==="playing"&&(this.state="dying",this.input.enabled=!1,this.input.clear(),this.endCountdown=1.9,this.player.setWeaponVisible(!1),this.pushFeed(t==="head"?"FATAL // HEAD":"FATAL // BLOOD LOSS","head"))}resolveEnemyShot(t,{muzzle:e,targetPart:i,target:n,spread:r}){if(this.state!=="playing"&&this.state!=="dying"||this.player.dead)return;let o=t.position.clone().sub(this.camera.position),a=bf(1,0,0).applyQuaternion(this.camera.quaternion),c=Sf(o.normalize().dot(a),-1,1),l=t.position.distanceTo(this.player.position);this.audio.gunshot(!1,c,l),this.enemies.alertAll(t.position,"combat",26);let h=n.clone().sub(e).normalize(),u=new A().crossVectors(h,bf(0,1,0)).normalize(),f=new A().crossVectors(u,h).normalize(),d=h.clone().addScaledVector(u,(Math.random()-.5)*r*2).addScaledVector(f,(Math.random()-.5)*r*2).normalize(),g=new Ri(e.clone(),d),x=this.player.getHeadSphere(),m=this.player.getBodySphere(),p=g.intersectSphere(x,new A),b=g.intersectSphere(m,new A),S=1/0,v=null,C=null;if(p){let y=e.distanceTo(p);y<S&&(S=y,v="head",C=p)}if(b){let y=e.distanceTo(b);y<S&&(S=y,v="body",C=b)}let E=this.world.raycastWorld(e,d,120),R=E?E.distance:1/0,I;if(v&&S<R?(I=C.clone(),this.effects.enemyTracer(e,I),this.player.takeDamage(v,t),v==="head"&&this.ui.damage(3)):E?(I=E.point.clone(),this.effects.enemyTracer(e,I),this.effects.impact(E.point,E)):(I=e.clone().addScaledVector(d,90),this.effects.enemyTracer(e,I)),!v){let y=this.player.getHeadSphere().center,_=Math.sqrt(g.distanceSqToPoint(y));_<2.8&&(this.audio.whiz(c,Math.max(.2,1-_/2.8)),this.player.shake=Math.min(1,this.player.shake+.12))}}pushFeed(t,e=""){this.ui.feed(t,e)}positionMenuCamera(t){if(this.menuTime+=t,this.world.id==="hotel"){this.camera.position.set(1.5+Math.sin(this.menuTime*.1)*.1,1.8,60.5),this.camera.rotation.order="YXZ",this.camera.lookAt(-2,1.25,56.5);return}this.camera.position.set(3.4+Math.sin(this.menuTime*.08)*.35,2.2,12.2),this.camera.rotation.order="YXZ",this.camera.lookAt(-1.2,1.8,-5)}update(t){if(this.state==="menu"){this.world.update(t),this.positionMenuCamera(t),this.effects.update(t);return}if(this.state==="playing"){if(this.runTime+=t,this.player.update(t),this.checkObjective())return;this.debugNoAI||this.enemies.update(t),this.world.update(t),this.effects.update(t),this.ui.setEnemyCount(this.enemies.remaining),this.ui.setExitDistance(this.world.exitDistance(this.player.position));return}if(this.state!=="paused"){if(this.state==="dying"||this.state==="dead"){this.player.update(t),this.enemies.update(t),this.world.update(t),this.effects.update(t),this.endCountdown-=t,this.endCountdown<=0&&this.state==="dying"&&(this.state="dead",this.finishRound(!1));return}(this.state==="victory"||this.state==="cleared")&&(this.world.update(t),this.effects.update(t),this.enemies.updateCorpses(t),this.endCountdown-=t,this.endCountdown<=0&&this.state==="victory"&&(this.state="cleared",this.finishRound(!0)))}}loop(){requestAnimationFrame(this.loop);let t=Math.min(.05,this.clock.getDelta());this.dt=t,this.update(t),this.renderer.render(this.scene,this.camera),this.input.endFrame()}debugStart(){this.startGame()}debugTeleport(t,e,i){return this.player.position.set(t,e,i),this.player.velocity.set(0,0,0),this.player.grounded=!0,this.player.updateCamera(0),this.player.getDebugState()}debugLook(t,e){return this.player.yaw=t,this.player.pitch=e,this.player.updateCamera(0),this.player.getDebugState()}debugAimAt(t,e="head"){let i=this.enemies.enemies[t];if(!i)return!1;let n=e==="head"?i.getHeadSphere().center.clone():i.getChestPoint(),r=this.player.getEyePosition(),o=n.clone().sub(r).normalize();return this.player.yaw=Math.atan2(-o.x,-o.z),this.player.pitch=Math.asin(Sf(o.y,-1,1)),this.player.updateCamera(0),!0}debugFire(){return this.player.tryFire(),this.player.getDebugState()}debugNeutralizeAll(){for(let t of this.enemies.enemies)t.neutralized||t.neutralize("head");return this.enemies.getDebugState()}debugDamage(t="body"){return this.player.takeDamage(t),this.player.getDebugState()}debugState(){return{state:this.state,stats:this.stats,runTime:this.runTime,player:this.player.getDebugState(),enemies:this.enemies.getDebugState(),pointerLocked:document.pointerLockElement===this.canvas,map:this.world.id,objective:this.world.objective,exit:this.world.exit||null,exitDistance:this.world.exitDistance(this.player.position)}}};function Qy(){try{let s=new vh,t=document.getElementById("boot-error");if(!s.renderer.getContext())throw new Error("WebGL unavailable");return t&&t.classList.add("hidden"),s}catch(s){let t=document.getElementById("boot-error");return t&&(t.classList.remove("hidden"),t.textContent=`LINE OF FIRE could not start.

This game needs WebGL. Try a current version of Chrome, Edge, or Firefox,
and make sure hardware acceleration is enabled.

`+String(s&&s.message?s.message:s)),console.error(s),null}}Qy()});jy();})();
