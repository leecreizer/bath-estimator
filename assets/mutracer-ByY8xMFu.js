const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./openPbrEnergyLut-DyUOLOa0.js","./devlog-C8qsP1v-.js","./runtime-HvSyvJG1.js","./TinyBvhBuilder-39mcJOJR.js","./version-C7PFt30-.js","./WGPUCaustics-Bpt7tWGP.js","./WGPUSkyBaker-Fh2VCPad.js","./skyModel-BVtnrVyv.js","./WGPUJNLMDenoiser-BnNA4rb5.js","./webgl-Dyk7PXly.js","./WebGLRenderingPipeline-DYvAndVf.js","./oidnNetwork-BfDGKFXI.js","./oidn-DUINY5Um.js","./temporal-DBdTSGWb.js"])))=>i.map(i=>d[i]);
import{_ as Bt}from"./devlog-C8qsP1v-.js";const iu=5,au=1,ru=2,rx=.6,nu=.4,nx=.1,sx=.02,ox=1e-4,su=.05,nd=4,Gr=Object.freeze({strength:1,searchRadius:iu,patchRadius:au,albedoBandwidth:nu,normalBandwidth:su,iterations:ru}),lx={searchRadius:iu,patchRadius:au,albedoBandwidth:nu,normalBandwidth:su,iterations:ru};function ou(i={}){const e={...Gr};for(const r of Object.keys(e)){const n=i[r];n!==void 0&&(e[r]=n)}if(!Number.isFinite(e.strength)||e.strength<=0)throw new Error("strength must be finite and positive");for(const[r,n,s]of[["searchRadius",1,16],["patchRadius",0,3],["iterations",1,nd]])if(!Number.isInteger(e[r])||e[r]<n||e[r]>s)throw new Error(`${r} must be an integer from ${n} to ${s}`);for(const r of["albedoBandwidth","normalBandwidth"])if(!Number.isFinite(e[r])||e[r]<1e-4||e[r]>10)throw new Error(`${r} must be finite and from 0.0001 to 10`);const{strength:t,...a}=e;return{type:"jnlm",strength:t,shape:a,dispose(){}}}function cx(i){return 2**i}function St(){var i=new Float32Array(16);return i[0]=1,i[5]=1,i[10]=1,i[15]=1,i}function sd(i,e,t,a){var r=e[0],n=e[1],s=e[2],o=a[0],l=a[1],c=a[2],u=r-t[0],f=n-t[1],d=s-t[2],h=u*u+f*f+d*d;h>0&&(h=1/Math.sqrt(h),u=u*h,f=f*h,d=d*h);var p=l*d-c*f,v=c*u-o*d,m=o*f-l*u;return h=p*p+v*v+m*m,h>0&&(h=1/Math.sqrt(h),p=p*h,v=v*h,m=m*h),i[0]=p,i[1]=v,i[2]=m,i[3]=0,i[4]=f*m-d*v,i[5]=d*p-u*m,i[6]=u*v-f*p,i[7]=0,i[8]=u,i[9]=f,i[10]=d,i[11]=0,i[12]=r,i[13]=n,i[14]=s,i[15]=1,i}function od(i,e){var t=e[0],a=e[1],r=e[2],n=e[4],s=e[5],o=e[6],l=e[8],c=e[9],u=e[10];return i[0]=Math.sqrt(t*t+a*a+r*r),i[1]=Math.sqrt(n*n+s*s+o*o),i[2]=Math.sqrt(l*l+c*c+u*u),i}function ld(i,e,t){var a=t[0],r=t[1],n=t[2];return i[0]=e[0]*a,i[1]=e[1]*a,i[2]=e[2]*a,i[3]=e[3]*a,i[4]=e[4]*r,i[5]=e[5]*r,i[6]=e[6]*r,i[7]=e[7]*r,i[8]=e[8]*n,i[9]=e[9]*n,i[10]=e[10]*n,i[11]=e[11]*n,i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15],i}function Wr(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i[3]=e[3],i[4]=e[4],i[5]=e[5],i[6]=e[6],i[7]=e[7],i[8]=e[8],i[9]=e[9],i[10]=e[10],i[11]=e[11],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15],i}function bi(i,e){var t=e[0],a=e[1],r=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],v=e[13],m=e[14],y=e[15],g=t*o-a*s,_=t*l-r*s,b=t*c-n*s,x=a*l-r*o,w=a*c-n*o,S=r*c-n*l,M=u*v-f*p,E=u*m-d*p,P=u*y-h*p,T=f*m-d*v,R=f*y-h*v,B=d*y-h*m,U=g*B-_*R+b*T+x*P-w*E+S*M;return U?(U=1/U,i[0]=(o*B-l*R+c*T)*U,i[1]=(r*R-a*B-n*T)*U,i[2]=(v*S-m*w+y*x)*U,i[3]=(d*w-f*S-h*x)*U,i[4]=(l*P-s*B-c*E)*U,i[5]=(t*B-r*P+n*E)*U,i[6]=(m*b-p*S-y*_)*U,i[7]=(u*S-d*b+h*_)*U,i[8]=(s*R-o*P+c*M)*U,i[9]=(a*P-t*R-n*M)*U,i[10]=(p*w-v*b+y*g)*U,i[11]=(f*b-u*w-h*g)*U,i[12]=(o*E-s*T-l*M)*U,i[13]=(t*T-a*E+r*M)*U,i[14]=(v*_-p*x-m*g)*U,i[15]=(u*x-f*_+d*g)*U,i):null}const mr=us;function us(i,e,t){var a=e[0],r=e[1],n=e[2],s=e[3],o=e[4],l=e[5],c=e[6],u=e[7],f=e[8],d=e[9],h=e[10],p=e[11],v=e[12],m=e[13],y=e[14],g=e[15],_=t[0],b=t[1],x=t[2],w=t[3];return i[0]=_*a+b*o+x*f+w*v,i[1]=_*r+b*l+x*d+w*m,i[2]=_*n+b*c+x*h+w*y,i[3]=_*s+b*u+x*p+w*g,_=t[4],b=t[5],x=t[6],w=t[7],i[4]=_*a+b*o+x*f+w*v,i[5]=_*r+b*l+x*d+w*m,i[6]=_*n+b*c+x*h+w*y,i[7]=_*s+b*u+x*p+w*g,_=t[8],b=t[9],x=t[10],w=t[11],i[8]=_*a+b*o+x*f+w*v,i[9]=_*r+b*l+x*d+w*m,i[10]=_*n+b*c+x*h+w*y,i[11]=_*s+b*u+x*p+w*g,_=t[12],b=t[13],x=t[14],w=t[15],i[12]=_*a+b*o+x*f+w*v,i[13]=_*r+b*l+x*d+w*m,i[14]=_*n+b*c+x*h+w*y,i[15]=_*s+b*u+x*p+w*g,i}const cd=ud;function ud(i,e,t,a,r,n,s){var o=1/(e-t),l=1/(a-r),c=1/(n-s);return i[0]=-2*o,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=-2*l,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[10]=2*c,i[11]=0,i[12]=(e+t)*o,i[13]=(r+a)*l,i[14]=(s+n)*c,i[15]=1,i}const fd=hd;function hd(i,e,t,a,r){var n=1/Math.tan(e/2);if(i[0]=n/t,i[1]=0,i[2]=0,i[3]=0,i[4]=0,i[5]=n,i[6]=0,i[7]=0,i[8]=0,i[9]=0,i[11]=-1,i[12]=0,i[13]=0,i[15]=0,r!=null&&r!==1/0){var s=1/(a-r);i[10]=(r+a)*s,i[14]=2*r*a*s}else i[10]=-1,i[14]=-2*a;return i}function dd(i,e,t){var a=Math.sin(t),r=Math.cos(t),n=e[0],s=e[1],o=e[2],l=e[3],c=e[4],u=e[5],f=e[6],d=e[7];return e!==i&&(i[8]=e[8],i[9]=e[9],i[10]=e[10],i[11]=e[11],i[12]=e[12],i[13]=e[13],i[14]=e[14],i[15]=e[15]),i[0]=n*r+c*a,i[1]=s*r+u*a,i[2]=o*r+f*a,i[3]=l*r+d*a,i[4]=c*r-n*a,i[5]=u*r-s*a,i[6]=f*r-o*a,i[7]=d*r-l*a,i}function ux(i){var e=i[0],t=i[1],a=i[2],r=i[3],n=i[4],s=i[5],o=i[6],l=i[7],c=i[8],u=i[9],f=i[10],d=i[11],h=i[12],p=i[13],v=i[14],m=i[15],y=e*s-t*n,g=e*o-a*n,_=t*o-a*s,b=c*p-u*h,x=c*v-f*h,w=u*v-f*p,S=e*w-t*x+a*b,M=n*w-s*x+o*b,E=c*_-u*g+f*y,P=h*_-p*g+v*y;return l*S-r*M+m*E-d*P}function Zo(i,e){return i[0]=e[0],i[1]=e[1],i}function ki(){var i=new Float32Array(2);return i}function Jo(i,e,t){return i[0]=Math.max(e[0],t[0]),i[1]=Math.max(e[1],t[1]),i}function Qo(i,e,t){return i[0]=Math.min(e[0],t[0]),i[1]=Math.min(e[1],t[1]),i}function xn(i,e,t){return i[0]=e[0]*t,i[1]=e[1]*t,i}function Xe(i,e,t){return i[0]=e,i[1]=t,i}const pd=md;function md(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i}function Ce(){var i=new Float32Array(3);return i}function lu(i,e,t){var a=e[0],r=e[1],n=e[2],s=t[0],o=t[1],l=t[2];return i[0]=r*l-n*o,i[1]=n*s-a*l,i[2]=a*o-r*s,i}function _i(i,e){var t=e[0],a=e[1],r=e[2],n=t*t+a*a+r*r;return n>0&&(n=1/Math.sqrt(n)),i[0]=e[0]*n,i[1]=e[1]*n,i[2]=e[2]*n,i}function Ke(i,e,t,a){return i[0]=e,i[1]=t,i[2]=a,i}function fs(i,e,t){return i[0]=e[0]-t[0],i[1]=e[1]-t[1],i[2]=e[2]-t[2],i}const el=fs;function Sn(i){var e=new Float32Array(3);return e[0]=i[0],e[1]=i[1],e[2]=i[2],e}function gd(i,e){return i[0]=e[0],i[1]=e[1],i[2]=e[2],i}function tl(i,e,t){var a=new Float32Array(3);return a[0]=i,a[1]=e,a[2]=t,a}function vd(i){var e=i[0],t=i[1],a=i[2];return Math.sqrt(e*e+t*t+a*a)}function cu(i,e,t){return i[0]=Math.max(e[0],t[0]),i[1]=Math.max(e[1],t[1]),i[2]=Math.max(e[2],t[2]),i}function uu(i,e,t){return i[0]=Math.min(e[0],t[0]),i[1]=Math.min(e[1],t[1]),i[2]=Math.min(e[2],t[2]),i}function fx(i,e,t){var a=e[0],r=e[1],n=e[2];return i[0]=a*t[0]+r*t[3]+n*t[6],i[1]=a*t[1]+r*t[4]+n*t[7],i[2]=a*t[2]+r*t[5]+n*t[8],i}function Fs(i,e,t){var a=e[0],r=e[1],n=e[2],s=t[3]*a+t[7]*r+t[11]*n+t[15];return s=s||1,i[0]=(t[0]*a+t[4]*r+t[8]*n+t[12])/s,i[1]=(t[1]*a+t[5]*r+t[9]*n+t[13])/s,i[2]=(t[2]*a+t[6]*r+t[10]*n+t[14])/s,i}const ti=Ce();function hx(i,e,t,a,r,n){e=e||3,t=t||0;const s=i.length;for(let o=t;o<s;o+=e)ti[0]=i[o],ti[1]=i[o+1],ti[2]=i[o+2],r(ti,ti,n),i[o]=ti[0],i[o+1]=ti[1],i[o+2]=ti[2];return i}function L(i,e){return i[e]}function De(i,e,t){i[e]=t}class Ti{name="";transform=St();get position(){return[L(this.transform,12),L(this.transform,13),L(this.transform,14)]}set position(e){De(this.transform,12,L(e,0)),De(this.transform,13,L(e,1)),De(this.transform,14,L(e,2))}lookAt(e,t=[0,1,0]){const a=od(new Float32Array(3),this.transform),r=this.position,n=[L(e,0)-L(r,0),L(e,1)-L(r,1),L(e,2)-L(r,2)],s=[n[1]*L(t,2)-n[2]*L(t,1),n[2]*L(t,0)-n[0]*L(t,2),n[0]*L(t,1)-n[1]*L(t,0)],o=Math.hypot(...s)>1e-8?t:Math.abs(n[2])<Math.hypot(...n)*.99?[0,0,-1]:[1,0,0];return sd(this.transform,r,e,o),ld(this.transform,this.transform,a),this}}class Pa extends Ti{projection="perspective";fStop=0;focusDistance=10;sensorHeight=24;metersPerUnit=1;fov=45;near;far;aspect=void 0;left=-1;right=1;top=1;bottom=-1;zoom=1;constructor(e){super(),this.projection=e.projection,this.near=e.near??.1,this.far=e.far??2e3,e.projection==="perspective"?(this.fov=e.fov??45,this.aspect=e.aspect):(this.left=e.left??-1,this.right=e.right??1,this.bottom=e.bottom??-1,this.top=e.top??1)}copy(e){const t=this;return t.projection=e.projection,t.fov=e.fov,t.near=e.near,t.far=e.far,t.aspect=e.aspect,t.zoom=e.zoom,t.fStop=e.fStop,t.focusDistance=e.focusDistance,t.sensorHeight=e.sensorHeight,t.metersPerUnit=e.metersPerUnit,t.left=e.left,t.right=e.right,t.top=e.top,t.bottom=e.bottom,Wr(t.transform,e.transform),this}clone(){return(this.projection==="perspective"?new Pa({projection:"perspective"}):new Pa({projection:"orthographic"})).copy(this)}getProjectionMatrix(e=1){const t=this,a=[];if(t.projection==="perspective"){const r=t.fov*Math.PI/180,n=2*Math.atan(Math.tan(r/2)/Math.max(t.zoom,Number.EPSILON));return fd(a,n,t.aspect??e,t.near,t.far)}return cd(a,(t.left+t.right)/2-(t.right-t.left)/(2*t.zoom),(t.left+t.right)/2+(t.right-t.left)/(2*t.zoom),(t.bottom+t.top)/2-(t.top-t.bottom)/(2*t.zoom),(t.bottom+t.top)/2+(t.top-t.bottom)/(2*t.zoom),t.near,t.far)}}const gr=4294967295;let il=0;function fu(){if(il>=gr)throw new RangeError("AOV ID space exhausted");return il++}function Fi(i){if(!Number.isInteger(i)||i<0||i>=gr)throw new RangeError("AOV ID must be uint32 excluding 0xFFFFFFFF");return i}const Mn=new WeakMap;class hu extends Ti{get aovId(){return Mn.get(this)}set aovId(e){Mn.set(this,Fi(e))}materials;geometry;visible=!0;_instances;get instanceData(){const e=this._instances;return e?{count:e.count,transforms:e.transforms,colors:e.colors,transformsVersion:e.transformsVersion,colorsVersion:e.colorsVersion}:void 0}get instanceState(){return this._instances}setInstanceState(e){this._instances=e}constructor(e,t){super(),Mn.set(this,fu()),this.geometry=e,this.materials=Array.isArray(t)?t:[t]}}class du extends hu{constructor(e,t){super(e,t)}}function _d(i,e){for(let t=0;t<e;t++){const a=t*16;i[a]=i[a+5]=i[a+10]=i[a+15]=1}}function yd(i,e,t){if(!Number.isInteger(i)||i<0||!(e instanceof Float32Array)||e.length<i*16)throw new RangeError("InstancedMesh requires a nonnegative count and at least 16 * count Float32 transforms.");if(t!==void 0&&(!(t instanceof Float32Array)||t.length<i*3))throw new RangeError("InstancedMesh colors must contain at least 3 * count Float32 values.")}function al(i,e,t,a){if(!Number.isInteger(i)||!Number.isInteger(e)||i<0||e<0||i+e>t)throw new RangeError(a==="transform"?"Instance transform range must fit the active count.":"Instance color range must fit the active count.")}class Mt extends du{get instanceData(){return this}transforms;count;colors;get version(){return this._version}_version=0;_transformVersion=0;_colorVersion=0;get transformsVersion(){return this._transformVersion}get colorsVersion(){return this._colorVersion}constructor(e,t,a){super(e,t),this.count=a.count,this.transforms=a.transforms??new Float32Array(this.count*16),this.colors=a.colors,this.validate(),a.transforms||_d(this.transforms,this.count)}markUpdated(){return this.validate(),this._transformVersion++,this._colorVersion++,this._version++,this}markTransformsUpdated(e=0,t=this.count-e){return this.validate(),al(e,t,this.count,"transform"),this._transformVersion++,this._version++,this}markColorsUpdated(e=0,t=this.count-e){return this.validate(),al(e,t,this.count,"color"),this._colorVersion++,this._version++,this}validate(){yd(this.count,this.transforms,this.colors)}}function Gs(i){return i instanceof Uint32Array?i:new Uint32Array(i)}function se(i,e){return i[e]}function Ht(i){return i.length}function pu(i,e,t){const a=new Float32Array(i.length),r=Ce(),n=Ce(),s=Ce(),o=Ce(),l=Ce(),c=Ce(),u=e?e.length:t;let f,d,h;for(let p=0;p<u;){e?(f=se(e,p++),d=se(e,p++),h=se(e,p++)):(f=p++,d=p++,h=p++),Ke(r,i[f*3],i[f*3+1],i[f*3+2]),Ke(n,i[d*3],i[d*3+1],i[d*3+2]),Ke(s,i[h*3],i[h*3+1],i[h*3+2]),el(o,r,n),el(l,n,s),lu(c,o,l);for(let v=0;v<3;v++)a[f*3+v]=a[f*3+v]+c[v],a[d*3+v]=a[d*3+v]+c[v],a[h*3+v]=a[h*3+v]+c[v]}for(let p=0;p<a.length;)Ke(c,a[p],a[p+1],a[p+2]),_i(c,c),a[p++]=c[0],a[p++]=c[1],a[p++]=c[2];return a}function mu(i){if(!i.vertexCount)return;const e=Gs(i.indices.array);i.normal=new ve(pu(i.position.array,e,i.vertexCount),3)}const Ws=new WeakSet;function js(i){return!!i.tangent&&Ws.has(i.tangent)}function gu(i){if(!i.position||!i.uv||!i.normal)return;const e=i.vertexCount;if(!e)return;const t=new Float32Array(e*3);vu(i,new Float32Array(e*3),t),i.tangent=new ve(t,3),Ws.add(i.tangent)}const rl=new WeakMap;function bd(i){if(!i.position||!i.uv||!i.normal)return;const e=i.vertexCount;if(!e)return;let t=rl.get(i);t?.length!==e*3&&(t=new Float32Array(e*3),rl.set(i,t)),i.tangent?.array.length!==e*3&&(i.tangent=new ve(new Float32Array(e*3),3)),vu(i,t,i.tangent.array),Ws.add(i.tangent)}function vu(i,e,t){const a=i.uv?.array,r=i.normal?.array,n=i.position?.array;if(!a||!r||!n||!i.vertexCount)return;const s=i.vertexCount;e.fill(0);const o=Gs(i.indices.array),l=o?Ht(o):s;for(let c=0;c+2<l;c+=3){const u=o?se(o,c):c,f=o?se(o,c+1):c+1,d=o?se(o,c+2):c+2,h=n[f*3]-n[u*3],p=n[f*3+1]-n[u*3+1],v=n[f*3+2]-n[u*3+2],m=n[d*3]-n[u*3],y=n[d*3+1]-n[u*3+1],g=n[d*3+2]-n[u*3+2],_=a[f*2]-a[u*2],b=a[f*2+1]-a[u*2+1],x=a[d*2]-a[u*2],w=a[d*2+1]-a[u*2+1],S=_*w-x*b;if(Math.abs(S)<1e-12)continue;const M=1/S,E=(h*w-m*b)*M,P=(p*w-y*b)*M,T=(v*w-g*b)*M;for(let R=0;R<3;R++){const B=R===0?u:R===1?f:d;e[B*3]+=E,e[B*3+1]+=P,e[B*3+2]+=T}}for(let c=0;c<s;c++){const u=c*3,f=r[u],d=r[u+1],h=r[u+2],p=e[u]*f+e[u+1]*d+e[u+2]*h;let v=e[u]-f*p,m=e[u+1]-d*p,y=e[u+2]-h*p;const g=Math.hypot(v,m,y);g>1e-8?(v/=g,m/=g,y/=g):v=m=y=0,t[u]=v,t[u+1]=m,t[u+2]=y}}function _u(i){const e=i.position.array,t=i.boundingBox.min,a=i.boundingBox.max;if(e&&e.length){Ke(t,e[0],e[1],e[2]),Ke(a,e[0],e[1],e[2]);for(let r=3;r<e.length;){const n=e[r++],s=e[r++],o=e[r++];n<L(t,0)&&De(t,0,n),s<L(t,1)&&De(t,1,s),o<L(t,2)&&De(t,2,o),n>L(a,0)&&De(a,0,n),s>L(a,1)&&De(a,1,s),o>L(a,2)&&De(a,2,o)}}}class ve{array;itemSize;constructor(e,t){this.array=e,this.itemSize=t}static getItem(e,t,a){const r=e.array,n=e.itemSize,s=a*n;for(let o=0;o<n;o++)t[o]=se(r,s+o)}static getCount(e){return Ht(e.array)/e.itemSize}}function xd(i){const e=new Uint32Array(i);for(let t=0;t<e.length;t++)e[t]=t;return new ve(e,1)}class Qt{version=0;_topologyVersion=0;get topologyVersion(){return this._topologyVersion}dynamic=!1;position;normal;tangent;uv;uv1;color;indices;_indexSource;_indexVersion=-1;_indices32=new Uint32Array(0);get indexArray(){const e=this.indices.array;return e instanceof Uint32Array?(this._indexSource&&(this._indexSource=void 0,this._indices32=new Uint32Array(0),this._indexVersion=-1),e):((this._indexSource!==e||this._indexVersion!==this.topologyVersion||this._indices32.length!==e.length)&&(this._indices32=new Uint32Array(e),this._indexSource=e,this._indexVersion=this.topologyVersion),this._indices32)}materialIndex;boundingBox={min:Ce(),max:Ce()};constructor(e){this.position=e.position,this.indices=e.indices??xd(this.vertexCount),this.normal=e.normal??new ve(new Float32Array(this.vertexCount*3),3),e.normal||mu(this),this.tangent=e.tangent,this.uv=e.uv,this.uv1=e.uv1,this.color=e.color,this.materialIndex=e.materialIndex}markUpdated(){return this._topologyVersion++,this.version++,this}markVerticesUpdated(){return this.version++,this}get vertexCount(){return this.position.array.length/this.position.itemSize}get triangleCount(){return Ht(this.indices.array)/3}}function Gt(i){return i==="clamp-to-edge"?1:i==="mirrored-repeat"?2:0}class Sd{image;udim;normalMapFrame="cotangent";version=0;flipY=!1;uvScale=[1,1];uvOffset=[0,0];wrapS="repeat";wrapT="repeat";colorSpace;uvChannel=0;constructor(e,t=!1){this.image=e,t&&(this.udim=!0)}markUpdated(){return this.version++,this}}class dt extends Sd{source;constructor(e){super(e)}}function Vt(i){return!!(i&&i.data)}function Hs(i){if(i==="openpbr")return 0;if(i==="gltf")return 1;throw new Error(`Invalid specularAnisotropyModel: ${String(i)}. Expected openpbr or gltf.`)}function nl(i,e){return Number.isFinite(i)?Math.min(1,Math.max(0,i)):e}const Md=["r","g","b","a"];function Vs(i){const e=Md.indexOf(i);if(e<0)throw new Error(`Invalid thinFilmMapChannel: ${String(i)}; expected r, g, b or a`);return e}function sl(i,e){return Number.isFinite(i)?Math.max(0,i):e}const ol={specularRoughnessAnisotropy:"specularAnisotropy",coatRoughnessAnisotropy:"coatAnisotropy",subsurfaceScatterAnisotropy:"subsurfaceAnisotropy",geometryOpacity:"opacity",geometryThinWalled:"thinWalled"};function yu(i){const e={...i};for(const t of Object.keys(ol)){const a=ol[t];if(i[t]!==void 0){if(i[a]!==void 0&&i[a]!==i[t])throw new Error(`Conflicting OpenPBR material parameters: ${t} and ${a}`);Object.assign(e,{[a]:i[t]}),delete e[t]}}return e}const bu=[{key:"baseWeight",type:"float",default:1,category:"param"},{key:"baseColor",type:"color",default:[.8,.8,.8],category:"param"},{key:"baseDiffuseRoughness",type:"float",default:0,category:"param"},{key:"baseMetalness",type:"float",default:0,category:"param"},{key:"specularWeight",type:"float",default:1,category:"param"},{key:"specularColor",type:"color",default:[1,1,1],category:"param"},{key:"specularRoughness",type:"float",default:.3,category:"param"},{key:"specularIor",type:"float",default:1.5,category:"param"},{key:"specularAnisotropy",type:"float",default:0,category:"param"},{key:"transmissionWeight",type:"float",default:0,category:"param"},{key:"transmissionColor",type:"color",default:[1,1,1],category:"param"},{key:"transmissionDepth",type:"float",default:0,category:"param"},{key:"transmissionScatter",type:"color",default:[0,0,0],category:"param"},{key:"transmissionScatterAnisotropy",type:"float",default:0,category:"param"},{key:"transmissionDispersionScale",type:"float",default:0,category:"param"},{key:"transmissionDispersionAbbeNumber",type:"float",default:20,category:"param"},{key:"subsurfaceWeight",type:"float",default:0,category:"param"},{key:"subsurfaceColor",type:"color",default:[.8,.8,.8],category:"param"},{key:"subsurfaceRadius",type:"float",default:1,category:"param"},{key:"subsurfaceRadiusScale",type:"color",default:[1,.5,.25],category:"param"},{key:"subsurfaceAnisotropy",type:"float",default:0,category:"param"},{key:"fuzzWeight",type:"float",default:0,category:"param"},{key:"fuzzColor",type:"color",default:[1,1,1],category:"param"},{key:"fuzzRoughness",type:"float",default:.5,category:"param"},{key:"coatWeight",type:"float",default:0,category:"param"},{key:"coatColor",type:"color",default:[1,1,1],category:"param"},{key:"coatRoughness",type:"float",default:0,category:"param"},{key:"coatAnisotropy",type:"float",default:0,category:"param"},{key:"coatIor",type:"float",default:1.6,category:"param"},{key:"coatDarkening",type:"float",default:1,category:"param"},{key:"thinFilmWeight",type:"float",default:0,category:"param"},{key:"thinFilmThickness",type:"float",default:.5,category:"param"},{key:"thinFilmIor",type:"float",default:1.4,category:"param"},{key:"emissionColor",type:"color",default:[1,1,1],category:"param"},{key:"emissionLuminance",type:"float",default:0,category:"param"},{key:"opacity",type:"float",default:1,category:"param"},{key:"thinWalled",type:"bool",default:!1,category:"param"},{key:"doubleSided",type:"bool",default:!1,category:"param"},{key:"map",type:"texture",default:void 0,category:"texture"},{key:"alphaMap",type:"texture",default:void 0,category:"texture"},{key:"alphaMode",type:"enum",default:"auto",category:"param"},{key:"alphaCutoff",type:"float",default:0,category:"param"},{key:"emissiveMap",type:"texture",default:void 0,category:"texture"},{key:"normalMap",type:"texture",default:void 0,category:"texture"},{key:"normalScale",type:"vec2",default:[1,1],category:"param"},{key:"metallicRoughnessMap",type:"texture",default:void 0,category:"texture"},{key:"roughnessMap",type:"texture",default:void 0,category:"texture"},{key:"metalnessMap",type:"texture",default:void 0,category:"texture"},{key:"transmissionMap",type:"texture",default:void 0,category:"texture"},{key:"thinFilmMap",type:"texture",default:void 0,category:"texture"},{key:"shadowCatcher",type:"bool",default:!1,category:"param"},{key:"unlit",type:"bool",default:!1,category:"param"},{key:"bevelSize",type:"float",default:0,category:"param"},{key:"mapAlphaUsage",type:"enum",default:"opaque",category:"param"},{key:"uvProjection",type:"enum",default:"none",category:"param"},{key:"uvProjectionScale",type:"vec2",default:[1,1],category:"param"},{key:"displacementUvProjection",type:"enum",default:"none",category:"geometry"},{key:"displacementUvProjectionScale",type:"float",default:1,category:"geometry"},{key:"displacementMap",type:"texture",default:void 0,category:"texture"},{key:"displacementScale",type:"float",default:.1,category:"geometry"},{key:"displacementStepSize",type:"float",default:0,category:"geometry"},{key:"thinFilmThicknessMinimum",type:"float",default:0,category:"param"},{key:"thinFilmMapChannel",type:"enum",default:"r",category:"param"},{key:"coatWeightMap",type:"texture",default:void 0,category:"texture"},{key:"coatRoughnessMap",type:"texture",default:void 0,category:"texture"},{key:"fuzzColorMap",type:"texture",default:void 0,category:"texture"},{key:"fuzzRoughnessMap",type:"texture",default:void 0,category:"texture"},{key:"specularWeightMap",type:"texture",default:void 0,category:"texture"},{key:"specularColorMap",type:"texture",default:void 0,category:"texture"},{key:"anisotropyMap",type:"texture",default:void 0,category:"texture"},{key:"specularAnisotropyRotation",type:"float",default:0,category:"param"},{key:"coatAnisotropyRotation",type:"float",default:0,category:"param"},{key:"specularAnisotropyModel",type:"enum",default:"openpbr",category:"param"},{key:"coatNormalMap",type:"texture",default:void 0,category:"texture"},{key:"coatNormalScale",type:"vec2",default:[1,1],category:"param"},{key:"displacementBias",type:"float",default:0,category:"geometry"}],ll=["baseWeight","baseColor","baseDiffuseRoughness","baseMetalness","specularWeight","specularColor","specularRoughness","specularIor","specularAnisotropy","transmissionWeight","transmissionColor","transmissionDepth","transmissionScatter","transmissionScatterAnisotropy","transmissionDispersionScale","transmissionDispersionAbbeNumber","subsurfaceWeight","subsurfaceColor","subsurfaceRadius","subsurfaceRadiusScale","subsurfaceAnisotropy","fuzzWeight","fuzzColor","fuzzRoughness","coatWeight","coatColor","coatRoughness","coatAnisotropy","coatIor","coatDarkening","thinFilmWeight","thinFilmThickness","thinFilmIor","emissionColor","emissionLuminance","opacity","thinWalled","doubleSided","map","alphaMap","alphaMode","alphaCutoff","emissiveMap","normalMap","normalScale","metallicRoughnessMap","roughnessMap","metalnessMap","transmissionMap","thinFilmMap","shadowCatcher","unlit","bevelSize","mapAlphaUsage","uvProjection","uvProjectionScale","displacementUvProjection","displacementUvProjectionScale","displacementMap","displacementScale","displacementStepSize","thinFilmThicknessMinimum","thinFilmMapChannel","coatWeightMap","coatRoughnessMap","fuzzColorMap","fuzzRoughnessMap","specularWeightMap","specularColorMap","anisotropyMap","specularAnisotropyRotation","coatAnisotropyRotation","specularAnisotropyModel","coatNormalMap","coatNormalScale","displacementBias"],xu=["map","alphaMap","emissiveMap","normalMap","metallicRoughnessMap","roughnessMap","metalnessMap","transmissionMap","thinFilmMap","displacementMap","coatWeightMap","coatRoughnessMap","fuzzColorMap","fuzzRoughnessMap","specularWeightMap","specularColorMap","anisotropyMap","coatNormalMap"],wd=["displacementUvProjection","displacementUvProjectionScale","displacementScale","displacementStepSize","displacementBias"],Ad=["baseWeight","baseColor","baseDiffuseRoughness","baseMetalness","specularWeight","specularColor","specularRoughness","specularIor","specularAnisotropy","transmissionWeight","transmissionColor","transmissionDepth","transmissionScatter","transmissionScatterAnisotropy","transmissionDispersionScale","transmissionDispersionAbbeNumber","subsurfaceWeight","subsurfaceColor","subsurfaceRadius","subsurfaceRadiusScale","subsurfaceAnisotropy","fuzzWeight","fuzzColor","fuzzRoughness","coatWeight","coatColor","coatRoughness","coatAnisotropy","coatIor","coatDarkening","thinFilmWeight","thinFilmThickness","thinFilmIor","emissionColor","emissionLuminance","opacity","thinWalled","doubleSided","alphaMode","alphaCutoff","normalScale","shadowCatcher","unlit","bevelSize","mapAlphaUsage","uvProjection","uvProjectionScale","thinFilmThicknessMinimum","thinFilmMapChannel","specularAnisotropyRotation","coatAnisotropyRotation","specularAnisotropyModel","coatNormalScale"],Su=new Map;for(const i of bu)Su.set(i.key,i.default);function Q(i){const e=Su.get(i);return Array.isArray(e)?e.slice():e}function Ed(i,e){const t=yu(e);t.thinFilmMapChannel!==void 0&&Vs(t.thinFilmMapChannel),t.specularAnisotropyModel!==void 0&&Hs(t.specularAnisotropyModel),t.baseWeight!==void 0&&(i.baseWeight=t.baseWeight),t.baseColor!==void 0&&(i.baseColor=t.baseColor),t.baseDiffuseRoughness!==void 0&&(i.baseDiffuseRoughness=t.baseDiffuseRoughness),t.baseMetalness!==void 0&&(i.baseMetalness=t.baseMetalness),t.specularWeight!==void 0&&(i.specularWeight=t.specularWeight),t.specularColor!==void 0&&(i.specularColor=t.specularColor),t.specularRoughness!==void 0&&(i.specularRoughness=t.specularRoughness),t.specularIor!==void 0&&(i.specularIor=t.specularIor),t.specularAnisotropy!==void 0&&(i.specularAnisotropy=t.specularAnisotropy),t.transmissionWeight!==void 0&&(i.transmissionWeight=t.transmissionWeight),t.transmissionColor!==void 0&&(i.transmissionColor=t.transmissionColor),t.transmissionDepth!==void 0&&(i.transmissionDepth=t.transmissionDepth),t.transmissionScatter!==void 0&&(i.transmissionScatter=t.transmissionScatter),t.transmissionScatterAnisotropy!==void 0&&(i.transmissionScatterAnisotropy=t.transmissionScatterAnisotropy),t.transmissionDispersionScale!==void 0&&(i.transmissionDispersionScale=t.transmissionDispersionScale),t.transmissionDispersionAbbeNumber!==void 0&&(i.transmissionDispersionAbbeNumber=t.transmissionDispersionAbbeNumber),t.subsurfaceWeight!==void 0&&(i.subsurfaceWeight=t.subsurfaceWeight),t.subsurfaceColor!==void 0&&(i.subsurfaceColor=t.subsurfaceColor),t.subsurfaceRadius!==void 0&&(i.subsurfaceRadius=t.subsurfaceRadius),t.subsurfaceRadiusScale!==void 0&&(i.subsurfaceRadiusScale=t.subsurfaceRadiusScale),t.subsurfaceAnisotropy!==void 0&&(i.subsurfaceAnisotropy=t.subsurfaceAnisotropy),t.fuzzWeight!==void 0&&(i.fuzzWeight=t.fuzzWeight),t.fuzzColor!==void 0&&(i.fuzzColor=t.fuzzColor),t.fuzzRoughness!==void 0&&(i.fuzzRoughness=t.fuzzRoughness),t.coatWeight!==void 0&&(i.coatWeight=t.coatWeight),t.coatColor!==void 0&&(i.coatColor=t.coatColor),t.coatRoughness!==void 0&&(i.coatRoughness=t.coatRoughness),t.coatAnisotropy!==void 0&&(i.coatAnisotropy=t.coatAnisotropy),t.coatIor!==void 0&&(i.coatIor=t.coatIor),t.coatDarkening!==void 0&&(i.coatDarkening=t.coatDarkening),t.thinFilmWeight!==void 0&&(i.thinFilmWeight=t.thinFilmWeight),t.thinFilmThickness!==void 0&&(i.thinFilmThickness=t.thinFilmThickness),t.thinFilmIor!==void 0&&(i.thinFilmIor=t.thinFilmIor),t.emissionColor!==void 0&&(i.emissionColor=t.emissionColor),t.emissionLuminance!==void 0&&(i.emissionLuminance=t.emissionLuminance),t.opacity!==void 0&&(i.opacity=t.opacity),t.thinWalled!==void 0&&(i.thinWalled=t.thinWalled),t.doubleSided!==void 0&&(i.doubleSided=t.doubleSided),t.map!==void 0&&(i.map=t.map),t.alphaMap!==void 0&&(i.alphaMap=t.alphaMap),t.alphaMode!==void 0&&(i.alphaMode=t.alphaMode),t.alphaCutoff!==void 0&&(i.alphaCutoff=t.alphaCutoff),t.emissiveMap!==void 0&&(i.emissiveMap=t.emissiveMap),t.normalMap!==void 0&&(i.normalMap=t.normalMap),t.normalScale!==void 0&&(i.normalScale=t.normalScale),t.metallicRoughnessMap!==void 0&&(i.metallicRoughnessMap=t.metallicRoughnessMap),t.roughnessMap!==void 0&&(i.roughnessMap=t.roughnessMap),t.metalnessMap!==void 0&&(i.metalnessMap=t.metalnessMap),t.transmissionMap!==void 0&&(i.transmissionMap=t.transmissionMap),t.thinFilmMap!==void 0&&(i.thinFilmMap=t.thinFilmMap),t.shadowCatcher!==void 0&&(i.shadowCatcher=t.shadowCatcher),t.unlit!==void 0&&(i.unlit=t.unlit),t.bevelSize!==void 0&&(i.bevelSize=t.bevelSize),t.mapAlphaUsage!==void 0&&(i.mapAlphaUsage=t.mapAlphaUsage),t.uvProjection!==void 0&&(i.uvProjection=t.uvProjection),t.uvProjectionScale!==void 0&&(i.uvProjectionScale=t.uvProjectionScale),t.displacementUvProjection!==void 0&&(i.displacementUvProjection=t.displacementUvProjection),t.displacementUvProjectionScale!==void 0&&(i.displacementUvProjectionScale=t.displacementUvProjectionScale),t.displacementMap!==void 0&&(i.displacementMap=t.displacementMap),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.displacementStepSize!==void 0&&(i.displacementStepSize=t.displacementStepSize),t.thinFilmThicknessMinimum!==void 0&&(i.thinFilmThicknessMinimum=t.thinFilmThicknessMinimum),t.thinFilmMapChannel!==void 0&&(i.thinFilmMapChannel=t.thinFilmMapChannel),t.coatWeightMap!==void 0&&(i.coatWeightMap=t.coatWeightMap),t.coatRoughnessMap!==void 0&&(i.coatRoughnessMap=t.coatRoughnessMap),t.fuzzColorMap!==void 0&&(i.fuzzColorMap=t.fuzzColorMap),t.fuzzRoughnessMap!==void 0&&(i.fuzzRoughnessMap=t.fuzzRoughnessMap),t.specularWeightMap!==void 0&&(i.specularWeightMap=t.specularWeightMap),t.specularColorMap!==void 0&&(i.specularColorMap=t.specularColorMap),t.anisotropyMap!==void 0&&(i.anisotropyMap=t.anisotropyMap),t.specularAnisotropyRotation!==void 0&&(i.specularAnisotropyRotation=t.specularAnisotropyRotation),t.coatAnisotropyRotation!==void 0&&(i.coatAnisotropyRotation=t.coatAnisotropyRotation),t.specularAnisotropyModel!==void 0&&(i.specularAnisotropyModel=t.specularAnisotropyModel),t.coatNormalMap!==void 0&&(i.coatNormalMap=t.coatNormalMap),t.coatNormalScale!==void 0&&(i.coatNormalScale=t.coatNormalScale)}let Mu=1;const wn=new WeakMap;function dx(){Mu=1}function ae(i){return i==null?"$":String(i)}function qt(i){return i==null?"$":[i[0],i[1],i[2]].join("_")}function An(i){if(i==null)return"$";if(i instanceof Float32Array){const e=[];for(let t=0;t<i.length;t++)e.push(i[t]);return e.join("_")}return[i[0],i[1]].join("_")}function Je(i){return i?(wn.has(i)||wn.set(i,Mu++),`${wn.get(i)}@${i.version}`):"$"}function jr(i){return[ae(i.baseWeight),qt(i.baseColor),ae(i.baseDiffuseRoughness),ae(i.baseMetalness),ae(i.specularWeight),qt(i.specularColor),ae(i.specularRoughness),ae(i.specularIor),ae(i.specularAnisotropy),ae(i.transmissionWeight),qt(i.transmissionColor),ae(i.transmissionDepth),qt(i.transmissionScatter),ae(i.transmissionScatterAnisotropy),ae(i.transmissionDispersionScale),ae(i.transmissionDispersionAbbeNumber),ae(i.subsurfaceWeight),qt(i.subsurfaceColor),ae(i.subsurfaceRadius),qt(i.subsurfaceRadiusScale),ae(i.subsurfaceAnisotropy),ae(i.fuzzWeight),qt(i.fuzzColor),ae(i.fuzzRoughness),ae(i.coatWeight),qt(i.coatColor),ae(i.coatRoughness),ae(i.coatAnisotropy),ae(i.coatIor),ae(i.coatDarkening),ae(i.thinFilmWeight),ae(i.thinFilmThickness),ae(i.thinFilmIor),qt(i.emissionColor),ae(i.emissionLuminance),ae(i.opacity),ae(i.thinWalled),ae(i.doubleSided),Je(i.map),Je(i.alphaMap),ae(i.alphaMode),ae(i.alphaCutoff),Je(i.emissiveMap),Je(i.normalMap),An(i.normalScale),Je(i.metallicRoughnessMap),Je(i.roughnessMap),Je(i.metalnessMap),Je(i.transmissionMap),Je(i.thinFilmMap),ae(i.shadowCatcher),ae(i.unlit),ae(i.bevelSize),ae(i.mapAlphaUsage),ae(i.uvProjection),An(i.uvProjectionScale),ae(i.displacementUvProjection),ae(i.displacementUvProjectionScale),Je(i.displacementMap),ae(i.displacementScale),ae(i.displacementStepSize),ae(i.thinFilmThicknessMinimum),ae(i.thinFilmMapChannel),Je(i.coatWeightMap),Je(i.coatRoughnessMap),Je(i.fuzzColorMap),Je(i.fuzzRoughnessMap),Je(i.specularWeightMap),Je(i.specularColorMap),Je(i.anisotropyMap),ae(i.specularAnisotropyRotation),ae(i.coatAnisotropyRotation),ae(i.specularAnisotropyModel),Je(i.coatNormalMap),An(i.coatNormalScale),ae(i.displacementBias)].join("_")}const qi={opaque:0,alpha:2,transmission:3},Jt={none:0,spherical:1,cylindrical:2,triplanar:3},Gi={opaque:0,mask:1,blend:2},En=new WeakMap;class wu{get aovId(){return En.get(this)}set aovId(e){En.set(this,Fi(e))}constructor(e={}){En.set(this,fu()),Ed(this,e),e.aovId!==void 0&&(this.aovId=Fi(e.aovId))}baseWeight=Q("baseWeight");baseColor=Q("baseColor");baseDiffuseRoughness=Q("baseDiffuseRoughness");baseMetalness=Q("baseMetalness");specularWeight=Q("specularWeight");specularColor=Q("specularColor");specularRoughness=Q("specularRoughness");specularIor=Q("specularIor");specularAnisotropy=Q("specularAnisotropy");transmissionWeight=Q("transmissionWeight");transmissionColor=Q("transmissionColor");transmissionDepth=Q("transmissionDepth");transmissionScatter=Q("transmissionScatter");transmissionScatterAnisotropy=Q("transmissionScatterAnisotropy");transmissionDispersionScale=Q("transmissionDispersionScale");transmissionDispersionAbbeNumber=Q("transmissionDispersionAbbeNumber");subsurfaceWeight=Q("subsurfaceWeight");subsurfaceColor=Q("subsurfaceColor");subsurfaceRadius=Q("subsurfaceRadius");subsurfaceRadiusScale=Q("subsurfaceRadiusScale");subsurfaceAnisotropy=Q("subsurfaceAnisotropy");fuzzWeight=Q("fuzzWeight");fuzzColor=Q("fuzzColor");fuzzRoughness=Q("fuzzRoughness");coatWeight=Q("coatWeight");coatColor=Q("coatColor");coatRoughness=Q("coatRoughness");coatAnisotropy=Q("coatAnisotropy");coatIor=Q("coatIor");coatDarkening=Q("coatDarkening");thinFilmWeight=Q("thinFilmWeight");thinFilmThickness=Q("thinFilmThickness");thinFilmIor=Q("thinFilmIor");thinFilmThicknessMinimum=Q("thinFilmThicknessMinimum");thinFilmMapChannel=Q("thinFilmMapChannel");emissionColor=Q("emissionColor");emissionLuminance=Q("emissionLuminance");opacity=Q("opacity");thinWalled=Q("thinWalled");doubleSided=Q("doubleSided");map;alphaMap;alphaMode=Q("alphaMode");alphaCutoff=Q("alphaCutoff");emissiveMap;normalMap;normalScale=Q("normalScale");metallicRoughnessMap;roughnessMap;metalnessMap;transmissionMap;thinFilmMap;coatWeightMap;coatRoughnessMap;fuzzColorMap;fuzzRoughnessMap;specularWeightMap;specularColorMap;specularAnisotropyModel="openpbr";anisotropyMap;coatNormalMap;coatNormalScale=Q("coatNormalScale");specularAnisotropyRotation=0;coatAnisotropyRotation=0;get specularRoughnessAnisotropy(){return this.specularAnisotropy}set specularRoughnessAnisotropy(e){this.specularAnisotropy=e}get coatRoughnessAnisotropy(){return this.coatAnisotropy}set coatRoughnessAnisotropy(e){this.coatAnisotropy=e}get subsurfaceScatterAnisotropy(){return this.subsurfaceAnisotropy}set subsurfaceScatterAnisotropy(e){this.subsurfaceAnisotropy=e}get geometryOpacity(){return this.opacity}set geometryOpacity(e){this.opacity=e}get geometryThinWalled(){return this.thinWalled}set geometryThinWalled(e){this.thinWalled=e}shadowCatcher=Q("shadowCatcher");unlit=Q("unlit");bevelSize=Q("bevelSize");mapAlphaUsage=Q("mapAlphaUsage");uvProjection=Q("uvProjection");uvProjectionScale=Q("uvProjectionScale");displacementMap;displacementUvProjection=Q("displacementUvProjection");displacementUvProjectionScale=Q("displacementUvProjectionScale");displacementScale=Q("displacementScale");displacementBias=Q("displacementBias");displacementStepSize=Q("displacementStepSize")}function xa(i){return i.alphaMode!=="auto"?i.alphaMode:i.alphaCutoff>0?"mask":i.opacity<1||i.mapAlphaUsage==="alpha"||i.alphaMap?"blend":"opaque"}const cl=new WeakMap;let Cd=0;function ul(i){const e=i.graph,t=jr(i);if(!e)return t;let a=cl.get(i);return a===void 0&&(a=++Cd,cl.set(i,a)),`${t}_graph${a}@${e.revision}`}const Cn=new WeakMap;class ka extends wu{constructor(e={}){super(e),this.graph=e.graph}get graph(){return Cn.get(this)}set graph(e){e?Cn.set(this,e):Cn.delete(this)}}function Na(i){return!!i&&i.type==="ProceduralSky"}const Td=40,Pd=15,Rd=50;function px(i){const e=Tn(Td),t=n=>{const s=Tn(15*(n-12));return Math.atan2(Math.sin(s),Math.cos(s)*Math.sin(e))+Math.PI},a=Tn(15*(i-12));return{elevation:Math.asin(Math.cos(e)*Math.cos(a))*180/Math.PI,azimuth:Rd+(t(i)-t(Pd))*180/Math.PI}}function Tn(i){return i*Math.PI/180}function Id(i){if(!Number.isInteger(i.udim)||i.udim<1001||i.udim>1100)throw new RangeError("UDIM tile numbers must be integers from 1001 through 1100.");const{width:e,height:t,data:a}=i.image;if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||e<1||t<1)throw new RangeError("UDIM tiles require positive integer dimensions.");if(a.length!==e*t*4)throw new RangeError("UDIM tiles require RGBA pixel data.")}function fl(i){if(!i.length)throw new RangeError("UdimTexture requires at least one tile.");if(i.forEach(Id),new Set(i.map(o=>o.udim)).size!==i.length)throw new RangeError("UDIM tile numbers must be unique.");const e=Math.max(...i.map(o=>o.image.width)),t=Math.max(...i.map(o=>o.image.height)),a=i.some(o=>o.image.data instanceof Float32Array||o.image.data instanceof Int32Array),r=e*10,n=t*10,s=a?new Float32Array(r*n*4):new Uint8Array(r*n*4);for(const o of i){const l=o.udim-1001,c=l%10,u=Math.floor(l/10),f=o.image,d=f.data instanceof Uint8Array||f.data instanceof Uint8ClampedArray;for(let h=0;h<t;h++){const p=Math.min(f.height-1,Math.floor((h+.5)*f.height/t));for(let v=0;v<e;v++){const m=Math.min(f.width-1,Math.floor((v+.5)*f.width/e)),y=(p*f.width+m)*4,g=((u*t+h)*r+c*e+v)*4;for(let _=0;_<4;_++)s[g+_]=d&&a?f.data[y+_]/255:f.data[y+_]}}}return{data:s,width:r,height:n}}class Bd extends dt{udim=!0;tiles;constructor(e){super(fl(e)),this.tiles=e.slice()}markUpdated(){return this.image=fl(this.tiles),super.markUpdated()}}function hs(i){return i instanceof Bd}class Ld{type="AmbientLight";color=[1,1,1];intensity=1;constructor(e={}){this.color=e.color??[1,1,1],this.intensity=e.intensity??1}}class Od extends Ti{type="DirectionalLight";color=[1,1,1];intensity=1;constructor(e={}){super(),this.color=e.color??[1,1,1],this.intensity=e.intensity??1}}class Dd extends Ti{type="RectLight";size=[1,1];color=[1,1,1];intensity=1;texture=void 0;spread=1;constructor(e={}){super(),this.size=e.size??[1,1],this.color=e.color??[1,1,1],this.intensity=e.intensity??1,this.texture=e.texture??void 0,this.spread=e.spread??1}}class Ud extends Dd{constructor(e={}){super(e)}}class zd extends Ti{type="SphereLight";color=[1,1,1];intensity=1;radius=1;constructor(e={}){super(),this.color=e.color??[1,1,1],this.intensity=e.intensity??1,this.radius=e.radius??1}}class kd extends Ti{type="SpotLight";color=[1,1,1];intensity=1;radius=.01;innerAngle=30;outerAngle=45;iesProfile=void 0;constructor(e={}){super(),this.color=e.color??[1,1,1],this.intensity=e.intensity??1,this.radius=e.radius??.01,this.innerAngle=e.innerAngle??30,this.outerAngle=e.outerAngle??45,this.iesProfile=e.iesProfile??void 0}}class Nd extends Ti{type="EnvironmentLight";map;intensity=1;constructor(e){super(),this.map=e.map,this.intensity=e.intensity??1}}class $d extends Nd{constructor(e){super(e)}}const di=128;function hl(i,e){if(e.length===1||i<=e[0])return 0;const t=e.length-1;if(i>=e[t])return t;for(let a=1;a<=t;a++)if(i<=e[a])return a-1+(i-e[a-1])/(e[a]-e[a-1]);return t}function Ii(i,e,t){return i+(e-i)*t}class Fd{name;verticalAngles;horizontalAngles;candelaValues;peakCandela;data;type="IESProfile";size=di;constructor(e,t,a,r,n,s){this.name=e,this.verticalAngles=t,this.horizontalAngles=a,this.candelaValues=r,this.peakCandela=n,this.data=s}evaluateAngles(e,t){if(e>this.verticalAngles[this.verticalAngles.length-1])return 0;let a=t;const r=this.horizontalAngles[this.horizontalAngles.length-1];r<=180?(a=Math.abs(a),r===90&&a>90&&(a=180-a)):a<0&&(a+=360);const n=hl(e,this.verticalAngles),s=hl(a,this.horizontalAngles),o=Math.floor(n),l=Math.ceil(n),c=Math.floor(s),u=Math.ceil(s),f=n-o,d=s-c,h=this.verticalAngles.length,p=this.candelaValues[c*h+o],v=this.candelaValues[c*h+l],m=this.candelaValues[u*h+o],y=this.candelaValues[u*h+l];return Ii(Ii(p,v,f),Ii(m,y,f),d)/this.peakCandela}sampleBaked(e,t,a=0){const r=e/Math.PI,n=(t-a)/(2*Math.PI)+.5,s=r*di-.5,o=n*di-.5,l=Math.floor(s),c=Math.floor(o),u=s-l,f=o-c,d=p=>(p%di+di)%di,h=(p,v)=>this.data[d(v)*di+d(p)];return Ii(Ii(h(l,c),h(l+1,c),u),Ii(h(l,c+1),h(l+1,c+1),u),f)}}const rr=32,mx=1024,Ft=rr,da=1056,Sa=1088,ii=1089,Ni=2113,pa=2145,vr=2177;function gx(i,e){const t=new Float32Array(Ft*vr);let a=0,r=0;const n=new Uint8Array(Ft);let s=0;for(let o=0;o<vr;o++){if(o===Sa||o>=Ni&&o<pa)continue;const l=s++*(Ft+4);a=a+(i.charCodeAt(l)|i.charCodeAt(l+1)<<8)&65535,r=r+(i.charCodeAt(l+2)|i.charCodeAt(l+3)<<8)&65535;for(let c=0;c<Ft;c++){const u=n[c]+i.charCodeAt(l+4+c)&255;n[c]=u,t[o*Ft+c]=(a+(r-a)*u/255)/65535}}for(let o=0;o<1056;o++){const l=(e.charCodeAt(o*2)|e.charCodeAt(o*2+1)<<8)/65535,c=o<32?Sa*32+o:Ni*32+o-32;t[c]=l}for(let o=0;o<rr;o++){const l=(da+o)*Ft,c=1/(rr-1);let u=0;for(let f=0;f<rr-1;f++){const d=t[l+f],h=t[l+f+1];u+=c*(f*c*(d+h)+c*(d+2*h)/3)}t[Sa*Ft+o]=u}return t}let ds,dl;function Gd(){return dl??=Bt(()=>import("./openPbrEnergyLut-DyUOLOa0.js"),__vite__mapDeps([0,1]),import.meta.url).then(i=>{ds=i.getOpenPbrEnergyLutData()}).catch(i=>{throw dl=void 0,new Error(`OpenPBR energy table loading failed: ${i instanceof Error?i.message:String(i)}`,{cause:i})})}function Wd(){if(!ds)throw new Error("OpenPBR energy table is not initialized.");return ds}const jd=new WeakSet;function qs(i){const e=new Set(i.filter(t=>jd.has(t)).map(t=>t.image));return t=>e.has(t.image)?t.image:t}const Ra=["map","alphaMap","normalMap","emissiveMap","metallicRoughnessMap","roughnessMap","metalnessMap","transmissionMap","thinFilmMap","displacementMap","coatWeightMap","coatRoughnessMap","fuzzColorMap","fuzzRoughnessMap","specularWeightMap","specularColorMap","anisotropyMap","coatNormalMap"];function q(i,e,t,a=!1){return{name:i,source:e,type:t,reserved:a}}const Hr=[{name:"COLOR",fields:[q("color","color","vec3f"),q("matType","type","f32")]},{name:"ROUGHNESS_NORMAL",fields:[q("roughness","roughness","f32"),q("normalMapIndex","normalMapIndex","f32"),q("normalMapScale","normalScale","vec2f")]},{name:"METALLIC_MAPS",fields:[q("metallic","metallic","f32"),q("anisotropy","anisotropy","f32"),q("diffuseMapIndex","diffuseMapIndex","f32"),q("mrtMapIndex","metallicRoughnessMapIndex","f32")]},{name:"EMISSION",fields:[q("emission","emission","vec3f"),q("emissiveMapIndex","emissiveMapIndex","f32")]},{name:"IOR_TRANSMISSION",fields:[q("ior","ior","f32"),q("transmission","transmission","f32"),q("mediumType","mediumType","f32",!0),q("thin","thin","f32")]},{name:"MISC",fields:[q("bevel","bevelSize","f32"),q("dispersion","dispersion","f32"),q("thinFilmThickness","thinFilmThickness","f32"),q("mapAlphaUsage","mapAlphaUsage","f32")]},{name:"LAYER_MAPS",fields:[q("coatWeightMapIndex","coatWeightMapIndex","f32"),q("coatRoughnessMapIndex","coatRoughnessMapIndex","f32"),q("coatNormalMapIndex","coatNormalMapIndex","f32"),q("fuzzColorMapIndex","fuzzColorMapIndex","f32")]},{name:"UV",fields:[q("uvProjection","uvProjection","f32"),q("displacementMapIndex","displacementMapIndex","f32"),q("uvScale","uvScale","vec2f")]},{name:"DISPLACEMENT",fields:[q("displacementStepSize","displacementStepSize","f32"),q("displacementBias","displacementBias","f32"),q("displacementUvProjection","displacementUvProjection","f32"),q("displacementUvProjectionScale","displacementUvProjectionScale","f32")]},{name:"ALPHA_FILM",fields:[q("alpha","alpha","f32"),q("thinFilmMapIndex","thinFilmMapIndex","f32"),q("thinFilmIor","thinFilmIor","f32"),q("transmissionMapIndex","transmissionMapIndex","f32")]},{name:"BASE_CONTROLS",fields:[q("baseWeight","baseWeight","f32"),q("baseDiffuseRoughness","baseDiffuseRoughness","f32"),q("specularWeight","specularWeight","f32"),q("subsurfaceWeight","subsurfaceWeight","f32")]},{name:"SPECULAR_FUZZ",fields:[q("specularColor","specularColor","vec3f"),q("fuzzWeight","fuzzWeight","f32")]},{name:"TRANSMISSION_COLOR",fields:[q("transmissionColor","transmissionColor","vec3f"),q("transmissionDepth","transmissionDepth","f32")]},{name:"TRANSMISSION_SCATTER",fields:[q("transmissionScatter","transmissionScatter","vec3f"),q("transmissionScatterAnisotropy","transmissionScatterAnisotropy","f32")]},{name:"SUBSURFACE",fields:[q("subsurfaceColor","subsurfaceColor","vec3f"),q("subsurfaceRadius","subsurfaceRadius","f32")]},{name:"FUZZ",fields:[q("fuzzColor","fuzzColor","vec3f"),q("fuzzRoughness","fuzzRoughness","f32")]},{name:"COAT",fields:[q("coatColor","coatColor","vec3f"),q("coatWeight","coatWeight","f32")]},{name:"COAT_CONTROLS",fields:[q("coatRoughness","coatRoughness","f32"),q("coatAnisotropy","coatAnisotropy","f32"),q("coatIor","coatIor","f32"),q("coatDarkening","coatDarkening","f32")]},{name:"FILM_DISPERSION",fields:[q("thinFilmWeight","thinFilmWeight","f32"),q("dispersionAbbeNumber","dispersionAbbeNumber","f32"),q("subsurfaceScatterAnisotropy","subsurfaceScatterAnisotropy","f32"),q("fuzzRoughnessMapIndex","fuzzRoughnessMapIndex","f32")]},{name:"SUBSURFACE_RADIUS",fields:[q("subsurfaceRadiusScale","subsurfaceRadiusScale","vec3f"),q("specularWeightMapIndex","specularWeightMapIndex","f32")]},{name:"MEDIUM_EXTINCTION",fields:[q("mediumExtinction","mediumExtinction","vec3f"),q("mediumAnisotropy","mediumAnisotropy","f32")]},{name:"MEDIUM_SCATTERING",fields:[q("mediumScattering","mediumScattering","vec3f"),q("specularColorMapIndex","specularColorMapIndex","f32")]},{name:"STANDALONE_MAPS",fields:[q("roughnessMapIndex","roughnessMapIndex","f32"),q("metalnessMapIndex","metalnessMapIndex","f32"),q("alphaMapIndex","alphaMapIndex","f32"),q("alphaCutoff","alphaCutoff","f32")]},{name:"ALPHA",fields:[q("_padding1",null,"f32",!0),q("_padding2",null,"f32",!0),q("doubleSided","doubleSided","f32"),q("alphaMode","alphaMode","f32")]},{name:"DIRECTION_NORMAL",fields:[q("anisotropyMapIndex","anisotropyMapIndex","f32"),q("specularAnisotropyRotation","specularAnisotropyRotation","f32"),q("coatNormalScale","coatNormalScale","vec2f")]},{name:"FILM_TEXTURE",fields:[q("coatAnisotropyRotation","coatAnisotropyRotation","f32"),q("specularAnisotropyModel","specularAnisotropyModel","f32"),q("thinFilmThicknessMinimum","thinFilmThicknessMinimum","f32"),q("thinFilmMapChannel","thinFilmMapChannel","f32")]}],Ys=Hr.length,It=Ys*4,ps={f32:1,vec2f:2,vec3f:3};function Vr(){return Hr.flatMap((i,e)=>{let t=0;return i.fields.map(a=>{const r=e*16+t*4;return t+=ps[a.type],{name:a.name,source:a.source,type:a.type,reserved:a.reserved,row:e,component:r%16/4,offset:r}})})}function Hd(){let i=0;const e=Vr().map(t=>{const a=t.type==="vec3f"?16:ps[t.type]*4,r=Math.ceil(i/a)*a;if(r!==t.offset)throw new Error(`Misaligned material field: ${t.name}`);return i=r+ps[t.type]*4,`  ${t.name}: ${t.type},`});if(Math.ceil(i/16)*16!==Ys*16)throw new Error("Invalid material buffer size");return`struct MaterialBuffer {
${e.join(`
`)}
};`}function vx(){return[`const int MAT_DATA_SIZE = ${Ys};`,...Hr.map((i,e)=>`const int MAT_ROW_${i.name} = ${e};`)].join(`
`)}const Vd=[{property:"map",index:"diffuseMapIndex",target:"baseColor/alpha/transmissionWeight",channel:"rgb/a",colorSpace:"srgb",operation:"custom",define:"NUM_DIFFUSE_MAPS",feature:"USE_DIFFUSE_MAPS",featureBit:2**1,sampling:"manual"},{property:"alphaMap",index:"alphaMapIndex",target:"alpha",channel:"g",colorSpace:"linear",operation:"multiply",define:"NUM_ALPHA_MAPS",feature:"USE_ALPHA_MAPS",featureBit:2**2,sampling:"multiply"},{property:"normalMap",index:"normalMapIndex",target:"normal",channel:"rgb",colorSpace:"linear",operation:"custom",define:"NUM_NORMAL_MAPS",feature:"USE_NORMAL_MAPS",featureBit:2**9,sampling:"manual"},{property:"emissiveMap",index:"emissiveMapIndex",target:"emission",channel:"rgb",colorSpace:"srgb",operation:"custom",define:"NUM_EMISSIVE_MAPS",feature:"USE_EMISSIVE_MAPS",featureBit:2**7,sampling:"manual"},{property:"metallicRoughnessMap",index:"metallicRoughnessMapIndex",target:"baseMetalness/specularRoughness",channel:"b/g",colorSpace:"linear",operation:"custom",define:"NUM_METALLIC_ROUGHNESS_MAPS",feature:"USE_METALLIC_ROUGHNESS_MAPS",featureBit:2**3,sampling:"manual"},{property:"roughnessMap",index:"roughnessMapIndex",target:"specularRoughness",channel:"g",colorSpace:"linear",operation:"multiply",define:"NUM_ROUGHNESS_MAPS",feature:"USE_ROUGHNESS_MAPS",featureBit:2**4,sampling:"multiply"},{property:"metalnessMap",index:"metalnessMapIndex",target:"baseMetalness",channel:"b",colorSpace:"linear",operation:"multiply",define:"NUM_METALNESS_MAPS",feature:"USE_METALNESS_MAPS",featureBit:2**5,sampling:"multiply"},{property:"transmissionMap",index:"transmissionMapIndex",target:"transmissionWeight",channel:"r",colorSpace:"linear",operation:"multiply",define:"NUM_TRANSMISSION_MAPS",feature:"USE_TRANSMISSION_MAPS",featureBit:2**6,sampling:"multiply"},{property:"thinFilmMap",index:"thinFilmMapIndex",target:"thinFilmThickness",channel:"per-material",colorSpace:"linear",operation:"custom",define:"NUM_THIN_FILM_MAPS",feature:"USE_THIN_FILM_MAPS",featureBit:2**8,sampling:"manual"},{property:"displacementMap",index:"displacementMapIndex",target:"displacement",channel:"r",colorSpace:"linear",operation:"custom",define:null,feature:null,featureBit:0,sampling:"manual"},{property:"coatWeightMap",index:"coatWeightMapIndex",target:"coatWeight",channel:"r",colorSpace:"linear",operation:"multiply",define:"NUM_COAT_WEIGHT_MAPS",feature:"USE_COAT_WEIGHT_MAPS",featureBit:2**15,sampling:"multiply"},{property:"coatRoughnessMap",index:"coatRoughnessMapIndex",target:"coatRoughness",channel:"g",colorSpace:"linear",operation:"multiply",define:"NUM_COAT_ROUGHNESS_MAPS",feature:"USE_COAT_ROUGHNESS_MAPS",featureBit:2**16,sampling:"multiply"},{property:"fuzzColorMap",index:"fuzzColorMapIndex",target:"fuzzColor",channel:"rgb",colorSpace:"srgb",operation:"multiply",define:"NUM_FUZZ_COLOR_MAPS",feature:"USE_FUZZ_COLOR_MAPS",featureBit:2**18,sampling:"multiply"},{property:"fuzzRoughnessMap",index:"fuzzRoughnessMapIndex",target:"fuzzRoughness",channel:"a",colorSpace:"linear",operation:"multiply",define:"NUM_FUZZ_ROUGHNESS_MAPS",feature:"USE_FUZZ_ROUGHNESS_MAPS",featureBit:2**19,sampling:"multiply"},{property:"specularWeightMap",index:"specularWeightMapIndex",target:"specularWeight",channel:"a",colorSpace:"linear",operation:"multiply",define:"NUM_SPECULAR_WEIGHT_MAPS",feature:"USE_SPECULAR_WEIGHT_MAPS",featureBit:2**20,sampling:"multiply"},{property:"specularColorMap",index:"specularColorMapIndex",target:"specularColor",channel:"rgb",colorSpace:"srgb",operation:"multiply",define:"NUM_SPECULAR_COLOR_MAPS",feature:"USE_SPECULAR_COLOR_MAPS",featureBit:2**21,sampling:"multiply"},{property:"anisotropyMap",index:"anisotropyMapIndex",target:"specularAnisotropy/direction",channel:"rg/b",colorSpace:"linear",operation:"custom",define:"NUM_ANISOTROPY_MAPS",feature:"USE_ANISOTROPY_MAPS",featureBit:2**22,sampling:"manual"},{property:"coatNormalMap",index:"coatNormalMapIndex",target:"coatNormal",channel:"rgb",colorSpace:"linear",operation:"custom",define:"NUM_COAT_NORMAL_MAPS",feature:"USE_COAT_NORMAL_MAPS",featureBit:2**17,sampling:"manual"}],Au=Vd,si=Au.map(i=>{const e=Vr().find(t=>t.source===i.index);if(!e)throw new Error(`Missing packed texture index: ${i.property}`);return{property:i.property,index:i.index,target:i.target,channel:i.channel,colorSpace:i.colorSpace,operation:i.operation,define:i.define,feature:i.feature,featureBit:i.featureBit,sampling:i.sampling,packed:{row:e.row,component:e.component,wgslField:e.name,glslRow:`MAT_ROW_${Hr[e.row].name}`,glslComponent:"xyzw"[e.component]}}}),Xs={},Eu=[];for(const i of Au)i.feature&&(Xs[i.feature]=i.featureBit),i.define&&Eu.push(i.define);function qd(i){const e={};for(const t of si)t.feature&&t.define&&(e[t.feature]=Number(i[t.define])>0);return e}function kt(i,e){const t=si.find(n=>n.property===i);if(!t||t.sampling!=="multiply")throw new Error(`Handwritten texture slot: ${i}`);const a=t.index,r=n=>t.colorSpace==="srgb"?`decodeMapColor(${a}, ${n})`:n;return e==="wgsl"?`
  if (${t.feature}) {
    let ${a} = i32(matData.${t.packed.wgslField});
    if (${a} >= 0) {
      (*ma).${t.target} *= ${r(`sampleMap(
        ${a}, getMapUvSet(${a}, uv, uv1)
      ).${t.channel}`)};
    }
  }
`:`
  #ifdef ${t.define}
    int ${a} = int(fetchMatData(i + ${t.packed.glslRow}).${t.packed.glslComponent});
    if (${a} >= 0) {
      mat.${t.target} *= ${r(`sampleMap(
        ${a}, getMapUvSet(${a}, uv, uv1)
      ).${t.channel}`)};
    }
  #endif
`}function Yd(i){const e=si.find(t=>t.property==="thinFilmMap");return i==="wgsl"?`
  if (${e.feature}) {
    let thinFilmMapIndex = i32(matData.${e.packed.wgslField});
    if (thinFilmMapIndex >= 0) {
      let filmTexel = sampleMap(thinFilmMapIndex, getMapUvSet(thinFilmMapIndex, uv, uv1));
      // Preserve the legacy nm conversion followed by R multiplication exactly.
      if (matData.thinFilmThicknessMinimum == 0.0 && matData.thinFilmMapChannel == 0.0) {
        (*ma).thinFilmThickness *= filmTexel.r;
      } else {
        (*ma).thinFilmThickness = mix(matData.thinFilmThicknessMinimum,
          matData.thinFilmThickness, filmTexel[i32(matData.thinFilmMapChannel)]) * 1000.0;
      }
    }
  }
`:`
  #ifdef ${e.define}
    int thinFilmMapIndex = int(fetchMatData(i + ${e.packed.glslRow}).${e.packed.glslComponent});
    if (thinFilmMapIndex >= 0) {
      vec4 filmTexel = sampleMap(thinFilmMapIndex, getMapUvSet(thinFilmMapIndex, uv, uv1));
      vec4 filmTextureParams = fetchMatData(i + MAT_ROW_FILM_TEXTURE);
      if (filmTextureParams.z == 0.0 && filmTextureParams.w == 0.0) {
        mat.thinFilmThickness *= filmTexel.r;
      } else {
        mat.thinFilmThickness = mix(filmTextureParams.z, misc.b,
          filmTexel[int(filmTextureParams.w)]) * 1000.0;
      }
    }
  #endif
`}function Cu(i,e){const t={textures:[],indices:{}};for(const a of e)t.indices[a]=Xd(i,a,t.textures);return t}function Xd(i,e,t){const a=[];for(const r of i)if(!(r[e]&&r[e].image))a.push(-1);else{let s=t.indexOf(r[e]);s>=0?a.push(s):(a.push(t.length),t.push(r[e]))}return a}const Tu=3,Pu=2;function ri(i){const e=[i.emissionColor[0]*i.emissionLuminance,i.emissionColor[1]*i.emissionLuminance,i.emissionColor[2]*i.emissionLuminance];if(i.unlit||i.shadowCatcher||i.coatWeight<=0||i.coatWeightMap)return e;const t=Math.min(i.coatWeight,1);return e[0]=e[0]*(1+t*(Math.sqrt(Math.max(i.coatColor[0],0))-1)),e[1]=e[1]*(1+t*(Math.sqrt(Math.max(i.coatColor[1],0))-1)),e[2]=e[2]*(1+t*(Math.sqrt(Math.max(i.coatColor[2],0))-1)),e}function Ru(i){return!i.thinWalled&&(i.transmissionWeight>0&&i.transmissionDepth>0||i.subsurfaceWeight>0)}function Pn(i,e){const t=Number(i);return Number.isFinite(t)?Math.min(1,Math.max(0,t)):e}function Tt(i,e=0){return[Pn(i[0],e),Pn(i[1],e),Pn(i[2],e)]}function $t(i,e){return e===0?i[0]:e===1?i[1]:i[2]}function _r(i,e){return[e(i[0],0),e(i[1],1),e(i[2],2)]}function pl(i){return[i(0),i(1),i(2)]}function Kd(){return{anisotropy:0,extinction:[0,0,0],scattering:[0,0,0]}}function Zd(i){const e=Math.min(1,Math.max(0,i.transmissionWeight)),t=Math.max(0,i.transmissionDepth);if(e<=0||t<=0||i.thinWalled)return;const a=Tt(i.transmissionColor,1),r=Tt(i.transmissionScatter),n=_r(a,o=>Math.max(0,-Math.log(Math.max(o,1e-6))/t)),s=_r(r,(o,l)=>$t(n,l)*o);return{anisotropy:Math.min(.999,Math.max(-.999,i.transmissionScatterAnisotropy)),extinction:n,scattering:s}}function Jd(i){if(Math.min(1,Math.max(0,i.subsurfaceWeight))<=0||i.thinWalled)return;const t=Math.max(i.subsurfaceRadius,.001),a=Tt(i.subsurfaceRadiusScale,1),r=Tt(i.subsurfaceColor),n=Math.min(.999,Math.max(-.999,i.subsurfaceAnisotropy)),s=_r(a,l=>1/Math.max(t*l,.001)),o=_r(r,(l,c)=>{const u=4.09712+4.20863*l-Math.sqrt(9.59217+41.6808*l+17.7126*l*l),f=u*u,d=Math.min(1,Math.max(0,(1-f)/(1-n*f)));return $t(s,c)*d});return{anisotropy:n,extinction:s,scattering:o}}function Qd(i,e,t){const a=e?Math.min(1,Math.max(0,i.transmissionWeight)):0,r=t?(1-a)*Math.min(1,Math.max(0,i.subsurfaceWeight)):0,n=a+r;if(n<=0)return;const s=a/n,o=r/n,l=pl(f=>{const d=e?$t(e.extinction,f)-$t(e.scattering,f):0,h=t?$t(t.extinction,f)-$t(t.scattering,f):0,p=d*s+h*o,v=((e?$t(e.scattering,f):0)||0)*s+((t?$t(t.scattering,f):0)||0)*o;return Math.max(0,p+v)}),c=pl(f=>((e?$t(e.scattering,f):0)||0)*s+((t?$t(t.scattering,f):0)||0)*o);return{anisotropy:(e?.anisotropy||0)*s+(t?.anisotropy||0)*o,extinction:l,scattering:c}}function ep(i){return Qd(i,Zd(i),Jd(i))??Kd()}function Iu(i){const e=i.map(ep);return{color:i.map(t=>[t.baseColor[0],t.baseColor[1],t.baseColor[2]]),roughness:i.map(t=>t.specularAnisotropyModel==="gltf"?nl(t.specularRoughness,.3):t.specularRoughness),emission:i.map(ri),metallic:i.map(t=>t.baseMetalness),ior:i.map(t=>t.specularIor),dispersion:i.map(t=>t.transmissionDispersionScale),thin:i.map(t=>Number(t.thinWalled)),bevelSize:i.map(t=>t.bevelSize),transmission:i.map(t=>t.transmissionWeight),anisotropy:i.map(t=>t.specularAnisotropyModel==="gltf"?nl(t.specularAnisotropy,0):t.specularAnisotropy),specularAnisotropyModel:i.map(t=>Hs(t.specularAnisotropyModel)),thinFilmThickness:i.map(t=>sl(t.thinFilmThickness,.5)),thinFilmThicknessMinimum:i.map(t=>sl(t.thinFilmThicknessMinimum,0)),thinFilmMapChannel:i.map(t=>Vs(t.thinFilmMapChannel)),thinFilmIor:i.map(t=>t.thinFilmIor),normalScale:i.map(t=>t.normalScale),mapAlphaUsage:i.map(t=>qi[t.mapAlphaUsage]),type:i.map(t=>t.shadowCatcher?Tu:t.unlit?Pu:0),mediumType:i.map(t=>Number(Ru(t))),specularAnisotropyRotation:i.map(t=>Number.isFinite(t.specularAnisotropyRotation)?t.specularAnisotropyRotation:0),coatAnisotropyRotation:i.map(t=>Number.isFinite(t.coatAnisotropyRotation)?t.coatAnisotropyRotation:0),coatNormalScale:i.map(t=>t.coatNormalScale),uvProjection:i.map(t=>Jt[t.uvProjection]||0),uvScale:i.map(t=>t.uvProjectionScale||[1,1]),displacementUvProjection:i.map(t=>Jt[t.displacementUvProjection]||0),displacementUvProjectionScale:i.map(t=>t.displacementUvProjectionScale||1),displacementBias:i.map(t=>t.displacementBias),displacementStepSize:i.map(t=>Number.isFinite(t.displacementStepSize)&&t.displacementStepSize>0?t.displacementStepSize:0),alpha:i.map(t=>t.opacity),alphaMode:i.map(t=>Gi[xa(t)]),alphaCutoff:i.map(t=>Math.max(0,t.alphaCutoff)),doubleSided:i.map(t=>Number(t.doubleSided)),baseWeight:i.map(t=>t.baseWeight),baseDiffuseRoughness:i.map(t=>t.baseDiffuseRoughness),specularWeight:i.map(t=>t.specularWeight),specularColor:i.map(t=>Tt(t.specularColor,1)),transmissionColor:i.map(t=>Tt(t.transmissionColor,1)),transmissionDepth:i.map(t=>Math.max(0,t.transmissionDepth)),transmissionScatter:i.map(t=>Tt(t.transmissionScatter)),transmissionScatterAnisotropy:i.map(t=>t.transmissionScatterAnisotropy),subsurfaceWeight:i.map(t=>t.subsurfaceWeight),subsurfaceColor:i.map(t=>Tt(t.subsurfaceColor)),subsurfaceRadius:i.map(t=>Math.max(0,t.subsurfaceRadius)),subsurfaceRadiusScale:i.map(t=>Tt(t.subsurfaceRadiusScale)),subsurfaceScatterAnisotropy:i.map(t=>t.subsurfaceAnisotropy),fuzzWeight:i.map(t=>t.fuzzWeight),fuzzColor:i.map(t=>Tt(t.fuzzColor,1)),fuzzRoughness:i.map(t=>t.fuzzRoughness),coatWeight:i.map(t=>t.coatWeight),coatColor:i.map(t=>Tt(t.coatColor,1)),coatRoughness:i.map(t=>t.coatRoughness),coatAnisotropy:i.map(t=>t.coatAnisotropy),coatIor:i.map(t=>t.coatIor),coatDarkening:i.map(t=>t.coatDarkening),thinFilmWeight:i.map(t=>t.thinFilmWeight),dispersionAbbeNumber:i.map(t=>t.transmissionDispersionAbbeNumber),mediumExtinction:e.map(t=>t.extinction),mediumScattering:e.map(t=>t.scattering),mediumAnisotropy:e.map(t=>t.anisotropy)}}function Bu(i){return{...Iu(i),diffuseMapIndex:[],alphaMapIndex:[],normalMapIndex:[],emissiveMapIndex:[],metallicRoughnessMapIndex:[],roughnessMapIndex:[],metalnessMapIndex:[],transmissionMapIndex:[],thinFilmMapIndex:[],displacementMapIndex:[],coatWeightMapIndex:[],coatRoughnessMapIndex:[],fuzzColorMapIndex:[],fuzzRoughnessMapIndex:[],specularWeightMapIndex:[],specularColorMapIndex:[],anisotropyMapIndex:[],coatNormalMapIndex:[],mapInfo:[],mapTransform:[],mapWrap:[],mapUvChannel:[],mapColorLinear:[]}}function Ks(i,e){const t=Iu(e);i.color=t.color,i.roughness=t.roughness,i.emission=t.emission,i.metallic=t.metallic,i.ior=t.ior,i.dispersion=t.dispersion,i.thin=t.thin,i.bevelSize=t.bevelSize,i.transmission=t.transmission,i.anisotropy=t.anisotropy,i.specularAnisotropyModel=t.specularAnisotropyModel,i.thinFilmThickness=t.thinFilmThickness,i.thinFilmThicknessMinimum=t.thinFilmThicknessMinimum,i.thinFilmMapChannel=t.thinFilmMapChannel,i.thinFilmIor=t.thinFilmIor,i.normalScale=t.normalScale,i.mapAlphaUsage=t.mapAlphaUsage,i.type=t.type,i.mediumType=t.mediumType,i.specularAnisotropyRotation=t.specularAnisotropyRotation,i.coatAnisotropyRotation=t.coatAnisotropyRotation,i.coatNormalScale=t.coatNormalScale,i.uvProjection=t.uvProjection,i.uvScale=t.uvScale,i.displacementUvProjection=t.displacementUvProjection,i.displacementUvProjectionScale=t.displacementUvProjectionScale,i.displacementStepSize=t.displacementStepSize,i.alpha=t.alpha,i.alphaMode=t.alphaMode,i.alphaCutoff=t.alphaCutoff,i.doubleSided=t.doubleSided,i.baseWeight=t.baseWeight,i.baseDiffuseRoughness=t.baseDiffuseRoughness,i.specularWeight=t.specularWeight,i.specularColor=t.specularColor,i.transmissionColor=t.transmissionColor,i.transmissionDepth=t.transmissionDepth,i.transmissionScatter=t.transmissionScatter,i.transmissionScatterAnisotropy=t.transmissionScatterAnisotropy,i.subsurfaceWeight=t.subsurfaceWeight,i.subsurfaceColor=t.subsurfaceColor,i.subsurfaceRadius=t.subsurfaceRadius,i.subsurfaceRadiusScale=t.subsurfaceRadiusScale,i.subsurfaceScatterAnisotropy=t.subsurfaceScatterAnisotropy,i.fuzzWeight=t.fuzzWeight,i.fuzzColor=t.fuzzColor,i.fuzzRoughness=t.fuzzRoughness,i.coatWeight=t.coatWeight,i.coatColor=t.coatColor,i.coatRoughness=t.coatRoughness,i.coatAnisotropy=t.coatAnisotropy,i.coatIor=t.coatIor,i.coatDarkening=t.coatDarkening,i.thinFilmWeight=t.thinFilmWeight,i.dispersionAbbeNumber=t.dispersionAbbeNumber,i.mediumExtinction=t.mediumExtinction,i.mediumScattering=t.mediumScattering,i.mediumAnisotropy=t.mediumAnisotropy}const tp={f32:1,vec2f:2,vec3f:3};function Ct(i){const e=[];if(!i)return e;for(const t of i){const a=t;for(let r=0;r<a.length;r++)e.push(a[r])}return e}function Rn(i){const e=[];if(!i)return e;for(const t of i)if(t instanceof Float32Array)e.push(t.length===0?0:t.length===1?t[0]:NaN);else for(let a=0;a<t.length;a++)e.push(t[a]);return e}function Zs(i){const e={color:Ct(i.color),type:i.type?.flat()??[],roughness:i.roughness?.flat()??[],normalMapIndex:i.normalMapIndex?.flat()??[],normalScale:Rn(i.normalScale),metallic:i.metallic?.flat()??[],anisotropy:i.anisotropy?.flat()??[],diffuseMapIndex:i.diffuseMapIndex?.flat()??[],metallicRoughnessMapIndex:i.metallicRoughnessMapIndex?.flat()??[],emission:Ct(i.emission),emissiveMapIndex:i.emissiveMapIndex?.flat()??[],ior:i.ior?.flat()??[],transmission:i.transmission?.flat()??[],mediumType:i.mediumType?.flat()??[],thin:i.thin?.flat()??[],bevelSize:i.bevelSize?.flat()??[],dispersion:i.dispersion?.flat()??[],thinFilmThickness:i.thinFilmThickness?.flat()??[],mapAlphaUsage:i.mapAlphaUsage?.flat()??[],coatWeightMapIndex:i.coatWeightMapIndex?.flat()??[],coatRoughnessMapIndex:i.coatRoughnessMapIndex?.flat()??[],coatNormalMapIndex:i.coatNormalMapIndex?.flat()??[],fuzzColorMapIndex:i.fuzzColorMapIndex?.flat()??[],uvProjection:i.uvProjection?.flat()??[],displacementMapIndex:i.displacementMapIndex?.flat()??[],uvScale:Rn(i.uvScale),displacementStepSize:i.displacementStepSize?.flat()??[],displacementBias:i.displacementBias?.flat()??[],displacementUvProjection:i.displacementUvProjection?.flat()??[],displacementUvProjectionScale:i.displacementUvProjectionScale?.flat()??[],alpha:i.alpha?.flat()??[],thinFilmMapIndex:i.thinFilmMapIndex?.flat()??[],thinFilmIor:i.thinFilmIor?.flat()??[],transmissionMapIndex:i.transmissionMapIndex?.flat()??[],baseWeight:i.baseWeight?.flat()??[],baseDiffuseRoughness:i.baseDiffuseRoughness?.flat()??[],specularWeight:i.specularWeight?.flat()??[],subsurfaceWeight:i.subsurfaceWeight?.flat()??[],specularColor:Ct(i.specularColor),fuzzWeight:i.fuzzWeight?.flat()??[],transmissionColor:Ct(i.transmissionColor),transmissionDepth:i.transmissionDepth?.flat()??[],transmissionScatter:Ct(i.transmissionScatter),transmissionScatterAnisotropy:i.transmissionScatterAnisotropy?.flat()??[],subsurfaceColor:Ct(i.subsurfaceColor),subsurfaceRadius:i.subsurfaceRadius?.flat()??[],fuzzColor:Ct(i.fuzzColor),fuzzRoughness:i.fuzzRoughness?.flat()??[],coatColor:Ct(i.coatColor),coatWeight:i.coatWeight?.flat()??[],coatRoughness:i.coatRoughness?.flat()??[],coatAnisotropy:i.coatAnisotropy?.flat()??[],coatIor:i.coatIor?.flat()??[],coatDarkening:i.coatDarkening?.flat()??[],thinFilmWeight:i.thinFilmWeight?.flat()??[],dispersionAbbeNumber:i.dispersionAbbeNumber?.flat()??[],subsurfaceScatterAnisotropy:i.subsurfaceScatterAnisotropy?.flat()??[],fuzzRoughnessMapIndex:i.fuzzRoughnessMapIndex?.flat()??[],subsurfaceRadiusScale:Ct(i.subsurfaceRadiusScale),specularWeightMapIndex:i.specularWeightMapIndex?.flat()??[],mediumExtinction:Ct(i.mediumExtinction),mediumAnisotropy:i.mediumAnisotropy?.flat()??[],mediumScattering:Ct(i.mediumScattering),specularColorMapIndex:i.specularColorMapIndex?.flat()??[],roughnessMapIndex:i.roughnessMapIndex?.flat()??[],metalnessMapIndex:i.metalnessMapIndex?.flat()??[],alphaMapIndex:i.alphaMapIndex?.flat()??[],alphaCutoff:i.alphaCutoff?.flat()??[],doubleSided:i.doubleSided?.flat()??[],alphaMode:i.alphaMode?.flat()??[],anisotropyMapIndex:i.anisotropyMapIndex?.flat()??[],specularAnisotropyRotation:i.specularAnisotropyRotation?.flat()??[],coatNormalScale:Rn(i.coatNormalScale),coatAnisotropyRotation:i.coatAnisotropyRotation?.flat()??[],specularAnisotropyModel:i.specularAnisotropyModel?.flat()??[],thinFilmThicknessMinimum:i.thinFilmThicknessMinimum?.flat()??[],thinFilmMapChannel:i.thinFilmMapChannel?.flat()??[]},t=Vr().map(r=>({type:r.type,offset:r.offset,values:r.source===null?i.type.map(()=>0):e[r.source]??[]})),a=new Float32Array(i.type.length*It);for(let r=0;r<i.type.length;r++)for(const n of t){const s=tp[n.type];for(let o=0;o<s;o++)a[r*It+n.offset/4+o]=Number(n.values[r*s+o]??-1)}return a}const Yi=384*1024*1024;function ml(i,e,t){const a=[],r=new Array(i.length),n=i.map((s,o)=>({height:Math.max(1,Math.floor(s.image.height*t)),index:o,width:Math.max(1,Math.floor(s.image.width*t))})).sort((s,o)=>o.height-s.height||o.width-s.width);for(const s of n){let o;for(let l=0;l<a.length&&!o;l++){const c=a[l];for(const u of c.shelves)if(s.height<=u.height&&u.x+s.width<=e){o={height:s.height,index:s.index,width:s.width,layer:l,x:u.x,y:u.y},u.x+=s.width;break}!o&&c.nextY+s.height<=e&&(o={height:s.height,index:s.index,width:s.width,layer:l,x:0,y:c.nextY},c.shelves.push({height:s.height,x:s.width,y:c.nextY}),c.nextY+=s.height)}if(!o){const l=a.length;o={height:s.height,index:s.index,width:s.width,layer:l,x:0,y:0},a.push({nextY:s.height,placements:[],shelves:[{height:s.height,x:s.width,y:0}]})}a[o.layer].placements.push(o),r[s.index]=o}return{pages:a,placements:r}}function Lu(i,e,t={},a=e.some(r=>!!r)){const r=a?8:4;if(!i.length)return{independentTextures:!!t.independentTextures,pages:[],placements:[],width:1,height:1,floatStorage:a,bytesPerPixel:r,mapInfo:[],mapTransform:[],mapWrap:[],mapUvChannel:[],mapColorLinear:e,stats:{estimatedBytes:0,height:1,layers:0,packTimeMs:0,scale:1,sourcePixels:0,textureCount:0,width:1}};if(t.independentTextures){const b=t.maxTextureArrayBytes??Yi,x=t.maxTextureDimension2D??1/0,w=new Map,S=[],M=i.map((D,I)=>{const z=t.textureSource?.(D)??D.image;let C=w.get(z);C||(C=new Map,w.set(z,C));let $=C.get(D.flipY);return $===void 0&&($=S.length,C.set(D.flipY,$),S.push(I)),$}),E=D=>i.map((I,z)=>({index:z,layer:M[z],x:0,y:0,width:Math.max(1,Math.floor(I.image.width*D)),height:Math.max(1,Math.floor(I.image.height*D))})),P=D=>S.reduce((I,z)=>I+D[z].width*D[z].height*r,0);if(S.length*r>b)throw new Error("Material textures cannot fit the budget even at 1×1.");let T=i.reduce((D,I)=>Math.min(D,x/Math.max(I.image.width,I.image.height)),1);if(P(E(T))>b){let D=0,I=T;for(let z=0;z<40;z++){const C=(D+I)/2;P(E(C))<=b?D=C:I=C}T=D}const R=E(T),B=R.reduce((D,I)=>Math.max(D,I.width),1),U=R.reduce((D,I)=>Math.max(D,I.height),1);return{independentTextures:!0,pages:S.map(D=>({nextY:R[D].height,placements:[R[D]],shelves:[]})),placements:R,width:B,height:U,floatStorage:a,bytesPerPixel:r,mapInfo:R.flatMap(D=>[D.width,D.height,D.layer,0]),mapTransform:i.flatMap(D=>[...D.uvScale,...D.uvOffset]),mapWrap:i.flatMap(D=>[Gt(D.wrapS),Gt(D.wrapT)]),mapUvChannel:i.map(D=>D.uvChannel),mapColorLinear:i.map((D,I)=>D.udim?2+ +!!e[I]:e[I]),stats:{estimatedBytes:P(R),width:B,height:U,layers:S.length,packTimeMs:0,scale:T,sourcePixels:S.reduce((D,I)=>D+i[I].image.width*i[I].image.height,0),textureCount:i.length}}}if(t.textureSource){const b=[],x=[],w=new Map;for(const S of i){const M=t.textureSource(S);let E=w.get(M);E||(E=new Map,w.set(M,E));let P=E.get(S.flipY);P===void 0&&(P=x.length,x.push(S),E.set(S.flipY,P)),b.push(P)}if(x.length<i.length){const S=Lu(x,x.map(M=>e[i.indexOf(M)]),{...t,textureSource:void 0},a);for(const M of S.pages)for(const E of M.placements)E.index=i.indexOf(x[E.index]);return{...S,placements:b.map(M=>S.placements[M]),mapInfo:b.flatMap(M=>S.mapInfo.slice(M*4,M*4+4)),mapTransform:i.flatMap(M=>[...M.uvScale,...M.uvOffset]),mapWrap:i.flatMap(M=>[Gt(M.wrapS),Gt(M.wrapT)]),mapUvChannel:i.map(M=>M.uvChannel),mapColorLinear:e,stats:{...S.stats,textureCount:i.length}}}}const n=t.maxTextureArrayLayers??1/0,s=t.maxTextureDimension2D??1/0,o=t.maxTextureArrayBytes??Yi,l=i.reduce((b,x)=>b+x.image.width*x.image.height,0),c=i.reduce((b,x)=>Math.max(b,x.image.width,x.image.height),1),u=Math.max(1,Math.floor(Math.sqrt(o/r))),f=Math.max(1,Math.floor(Math.min(c,s,u))),d=f*f*r,h=Math.max(1,Math.min(n,Math.floor(o/d))),p=Math.min(1,f/c);let v=ml(i,f,p),m=p;if(v.pages.length>h){let b=0,x=p,w,S=0;for(let M=0;M<14;M++){const E=(b+x)/2,P=ml(i,f,E);P.pages.length<=h?(b=E,S=E,w=P):x=E}if(!w)throw new Error(`Unable to fit ${i.length} textures into ${h} atlas layers.`);v=w,m=S}const y=v.placements.reduce((b,x)=>Math.max(b,x.x+x.width),1),g=v.placements.reduce((b,x)=>Math.max(b,x.y+x.height),1),_=v.placements.flatMap(b=>{const x=(b.x+.5)/y,w=(b.y+.5)/g;return[Math.max(b.width-1,0)/y,Math.max(b.height-1,0)/g,b.layer+x,w]});return{independentTextures:!1,pages:v.pages,placements:v.placements,width:y,height:g,floatStorage:a,bytesPerPixel:r,mapInfo:_,mapTransform:i.flatMap(b=>[b.uvScale[0],b.uvScale[1],b.uvOffset[0],b.uvOffset[1]]),mapWrap:i.flatMap(b=>[Gt(b.wrapS),Gt(b.wrapT)]),mapUvChannel:i.map(b=>b.uvChannel),mapColorLinear:i.map((b,x)=>b.udim?2+ +!!e[x]:e[x]),stats:{estimatedBytes:y*g*v.pages.length*r,height:g,layers:v.pages.length,packTimeMs:0,scale:m,sourcePixels:l,textureCount:i.length,width:y}}}class ip{bufferData;textures;displacementMaps;lightTexturesIndices=[];defines={};atlas;constructor(e,t,a,r={},n){const s=Cu(e,Ra);this.displacementMaps=s.indices.displacementMap.map(o=>s.textures[o]).filter(o=>!!o),this.textures=s.textures.slice();for(const o of t)if(o){const l=r.independentTextures?this.textures.indexOf(o):-1;l>=0?this.lightTexturesIndices.push(l):(this.lightTexturesIndices.push(this.textures.length),this.textures.push(o))}else this.lightTexturesIndices.push(-1);this.bufferData=Bu(e),this.bufferData.diffuseMapIndex=s.indices.map,this.bufferData.alphaMapIndex=s.indices.alphaMap,this.bufferData.normalMapIndex=s.indices.normalMap.map((o,l)=>o>=0&&e[l].normalMap?.normalMapFrame==="materialx"?o+.5:o),this.bufferData.emissiveMapIndex=s.indices.emissiveMap,this.bufferData.metallicRoughnessMapIndex=s.indices.metallicRoughnessMap,this.bufferData.roughnessMapIndex=s.indices.roughnessMap,this.bufferData.metalnessMapIndex=s.indices.metalnessMap,this.bufferData.transmissionMapIndex=s.indices.transmissionMap,this.bufferData.thinFilmMapIndex=s.indices.thinFilmMap,this.bufferData.displacementMapIndex=s.indices.displacementMap,this.bufferData.coatWeightMapIndex=s.indices.coatWeightMap,this.bufferData.coatRoughnessMapIndex=s.indices.coatRoughnessMap,this.bufferData.fuzzColorMapIndex=s.indices.fuzzColorMap,this.bufferData.fuzzRoughnessMapIndex=s.indices.fuzzRoughnessMap,this.bufferData.specularWeightMapIndex=s.indices.specularWeightMap,this.bufferData.specularColorMapIndex=s.indices.specularColorMap,this.bufferData.anisotropyMapIndex=s.indices.anisotropyMap,this.bufferData.coatNormalMapIndex=s.indices.coatNormalMap,this.atlas=Lu(this.textures,this.textures.map(a),r,n?this.textures.some(n):void 0),this.bufferData.mapInfo=this.atlas.mapInfo,this.bufferData.mapTransform=this.atlas.mapTransform,this.bufferData.mapWrap=this.atlas.mapWrap,this.bufferData.mapUvChannel=this.atlas.mapUvChannel,this.bufferData.mapColorLinear=this.atlas.mapColorLinear,this.defines={NUM_MAPS:this.textures.length,NUM_UDIM_MAPS:this.textures.filter(o=>o.udim).length};for(const o of si)o.define&&(this.defines[o.define]=s.indices[o.property].filter(l=>l>=0).length)}repackTextureReferences(e){const t=a=>e.map(r=>{const n=r[a];return n?this.textures.indexOf(n):-1});this.bufferData.diffuseMapIndex=t("map"),this.bufferData.alphaMapIndex=t("alphaMap"),this.bufferData.normalMapIndex=t("normalMap").map((a,r)=>a>=0&&e[r].normalMap?.normalMapFrame==="materialx"?a+.5:a),this.bufferData.emissiveMapIndex=t("emissiveMap"),this.bufferData.metallicRoughnessMapIndex=t("metallicRoughnessMap"),this.bufferData.roughnessMapIndex=t("roughnessMap"),this.bufferData.metalnessMapIndex=t("metalnessMap"),this.bufferData.transmissionMapIndex=t("transmissionMap"),this.bufferData.thinFilmMapIndex=t("thinFilmMap"),this.bufferData.displacementMapIndex=t("displacementMap"),this.bufferData.coatWeightMapIndex=t("coatWeightMap"),this.bufferData.coatRoughnessMapIndex=t("coatRoughnessMap"),this.bufferData.fuzzColorMapIndex=t("fuzzColorMap"),this.bufferData.fuzzRoughnessMapIndex=t("fuzzRoughnessMap"),this.bufferData.specularWeightMapIndex=t("specularWeightMap"),this.bufferData.specularColorMapIndex=t("specularColorMap"),this.bufferData.anisotropyMapIndex=t("anisotropyMap"),this.bufferData.coatNormalMapIndex=t("coatNormalMap")}repackParams(e){Ks(this.bufferData,e)}getBufferArray(){return Zs(this.bufferData)}}function qr(i){return i.length}function Mi(i,e){return i[e]}function gl(i){const e=Math.floor(i),t=i-e;return e+ +(t>.5||t===.5&&e%2===1)}function Js(i){const e=i<0||Object.is(i,-0)?32768:0,t=Math.abs(i);if(Number.isNaN(t))return 32256;if(t>=65520)return e|31744;if(t<2**-14)return e|gl(t*2**24);const a=Math.floor(Math.log2(t));return e|(a+14)*1024+gl(t/2**(a-10))}function Ou(i,e,t){i[e]=t}function Du(i,e,t,a,r){const n=a.image;if(!(n.data instanceof Uint8Array||n.data instanceof Uint8ClampedArray)&&!(n.data instanceof Float32Array)&&!(n.data instanceof Int32Array))throw new Error("Material texture data must be Uint8Array, Uint8ClampedArray, Float32Array or Int32Array.");if(!(!r&&i instanceof Uint8Array&&t.width===n.width&&t.height===n.height&&(n.data instanceof Uint8Array&&vl(i,e,t,n.data,n.width,n.height,a.flipY)||n.data instanceof Uint8ClampedArray&&vl(i,e,t,n.data,n.width,n.height,a.flipY))))return i instanceof Uint16Array,_l(i,e,t,a,r)}function vl(i,e,t,a,r,n,s){if(qr(a)!==r*n*4)throw new Error("Material texture RGBA source length does not match its dimensions.");if(a.buffer===i.buffer)return!1;const o=r*4;for(let l=0;l<t.height;l++){const c=s?n-l-1:l;i.set(a.subarray(c*o,(c+1)*o),((t.y+l)*e+t.x)*4)}return!0}function _l(i,e,t,a,r){const n=a.image;return n.data instanceof Uint8Array||n.data instanceof Uint8ClampedArray?Ka(i,e,t,n.data,n.width,n.height,a.flipY,r,255):(n.data instanceof Float32Array,Ka(i,e,t,n.data,n.width,n.height,a.flipY,r,1))}function Ka(i,e,t,a,r,n,s,o,l){if(qr(a)!==r*n*4)throw new Error("Material texture RGBA source length does not match its dimensions.");for(let c=0;c<t.height;c++){let u=Math.min(n-1,Math.floor((c+.5)*n/t.height));s&&(u=n-1-u);for(let f=0;f<t.width;f++){const d=Math.min(r-1,Math.floor((f+.5)*r/t.width)),h=(u*r+d)*4,p=((t.y+c)*e+t.x+f)*4;for(let v=0;v<4;v++){const m=Mi(a,h+v);Ou(i,p+v,o?Js(m/l):m)}}}}function li(i=300,e=150,t=!1){if(!t&&typeof document<"u"){const a=document.createElement("canvas");return a.width=i,a.height=e,a}if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(i,e);throw new Error("Canvas creation requires document or OffscreenCanvas.")}const Ae={FLOAT:5126,HALF_FLOAT:5131,UNSIGNED_BYTE:5121,RGBA:6408,LINEAR:9729,NEAREST:9728,REPEAT:10497,CLAMP_TO_EDGE:33071,SCISSOR_TEST:3089,COLOR_BUFFER_BIT:16384,DEPTH_BUFFER_BIT:256,LINES:1,TEXTURE_2D:3553,TEXTURE_2D_ARRAY:35866};function ma(i){return!!i&&typeof i=="object"&&"data"in i}class Uu{_source;width=1;height=1;target=Ae.TEXTURE_2D;_options;_texture;_dirty=!0;_allocated=!1;constructor(e={}){this._options=e,this.source=e.source,this.width=e.width||1,this.height=e.height||1}get storageType(){return this._options.type??Ae.UNSIGNED_BYTE}get isByteEncoded(){return(this._options.type??Ae.UNSIGNED_BYTE)===Ae.UNSIGNED_BYTE}getMemoryBytes(){if(!this._allocated)return 0;const e=this._options.type===Ae.FLOAT?4:this._options.type===Ae.HALF_FLOAT?2:1;return this.width*this.height*4*e}get source(){return this._source}set source(e){this._source!==e&&(this._source=e,this._dirty=!0,this._allocated=!1)}dirty(){this._dirty=!0}resize(e,t){(this.width!==e||this.height!==t)&&(this.width=e,this.height=t,this._dirty=!0,this._allocated=!1)}ensureStorage(e,t,a,r=this._options){const n=(this._options.type??Ae.UNSIGNED_BYTE)!==(r.type??this._options.type??Ae.UNSIGNED_BYTE)||this._options.sRGB!==(r.sRGB??this._options.sRGB);if(this._options={...this._options,...r},n&&(this._dirty=!0,this._allocated=!1),this.resize(Math.max(1,t),Math.max(1,a)),this._ensureTexture(e),!this._allocated||this._dirty){this._bindAndConfigure(e);const{internalFormat:s,format:o,type:l}=this._format(e);e.texImage2D(e.TEXTURE_2D,0,s,this.width,this.height,0,o,l,null),this._allocated=!0,this._dirty=!1}return this}bind(e,t){this._ensureTexture(e),e.activeTexture(e.TEXTURE0+t),this._bindAndConfigure(e),(this._dirty||!this._allocated)&&this._upload(e)}updateDataRange(e,t,a,r){if(!r)return;const n=this.source;if(!ma(n)||a<0||r<0||a%t.BYTES_PER_ELEMENT||r%t.BYTES_PER_ELEMENT||a+r>t.byteLength||a+r>n.data.byteLength)throw new RangeError("Invalid data texture byte range");if(n.data.set(t.subarray(a/t.BYTES_PER_ELEMENT,(a+r)/t.BYTES_PER_ELEMENT),a/n.data.BYTES_PER_ELEMENT),this._ensureTexture(e),this._bindAndConfigure(e),this._dirty||!this._allocated){this._upload(e);return}const s=n.data.length/(n.width*n.height),o=n.width*s*n.data.BYTES_PER_ELEMENT,l=Math.floor(a/o),c=Math.ceil((a+r)/o),{format:u,type:f}=this._format(e,s);e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,this._options.flipY?1:0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this._options.premultiplyAlpha?1:0),e.texSubImage2D(e.TEXTURE_2D,0,0,l,n.width,c-l,u,f,n.data.subarray(l*n.width*s,c*n.width*s))}updateDataRanges(e,t,a){const r=this.source;if(!ma(r))throw new RangeError("Data texture requires pixel storage");const n=r.data.byteLength/r.height,s=[...a].sort((c,u)=>c.offset-u.offset);let o=0,l=0;for(const c of s)if(c.offset<0||c.size<0||c.offset%t.BYTES_PER_ELEMENT||c.size%t.BYTES_PER_ELEMENT||c.offset+c.size>t.byteLength||c.offset+c.size>r.data.byteLength)throw new RangeError("Invalid data texture byte range");for(const c of s)c.size&&(l>o&&Math.floor(c.offset/n)>Math.ceil(l/n)&&(this.updateDataRange(e,t,o,l-o),o=l=0),l===o&&(o=c.offset),l=Math.max(l,c.offset+c.size));l>o&&this.updateDataRange(e,t,o,l-o)}getWebGLTexture(e){return this._ensureTexture(e),this._texture}dispose(e){this._texture&&e.deleteTexture(this._texture),this._texture=void 0,this._allocated=!1,this._dirty=!0}_ensureTexture(e){this._texture||(this._texture=e.createTexture(),this._dirty=!0,this._allocated=!1)}_bindAndConfigure(e){e.bindTexture(e.TEXTURE_2D,this._texture),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,this._options.minFilter||e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,this._options.magFilter||e.NEAREST),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,this._options.wrapS||e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,this._options.wrapT||e.CLAMP_TO_EDGE)}_format(e,t=4){const a=this._options.type||e.UNSIGNED_BYTE;if(a===e.UNSIGNED_INT)return{type:a,format:e.RGBA_INTEGER,internalFormat:e.RGBA32UI};const r=[e.RED,e.RG,e.RGB,e.RGBA],n=[e.R32F,e.RG32F,e.RGB32F,e.RGBA32F],s=[e.R16F,e.RG16F,e.RGB16F,e.RGBA16F];return{type:a,format:r[t-1],internalFormat:a===e.FLOAT?n[t-1]:a===e.HALF_FLOAT?s[t-1]:this._options.sRGB?e.SRGB8_ALPHA8:e.RGBA8}}_upload(e){const t=this.source,a=t&&ma(t)?t.data.byteLength/t.data.BYTES_PER_ELEMENT/(t.width*t.height):4,{internalFormat:r,format:n,type:s}=this._format(e,a);e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,this._options.flipY?1:0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this._options.premultiplyAlpha?1:0),t&&ma(t)?(this.width=t.width,this.height=t.height,e.texImage2D(e.TEXTURE_2D,0,r,t.width,t.height,0,n,s,t.data)):t&&!Array.isArray(t)?(this.width=t.width,this.height=t.height,e.texImage2D(e.TEXTURE_2D,0,r,n,s,t)):e.texImage2D(e.TEXTURE_2D,0,r,this.width,this.height,0,n,s,null),this._options.useMipmap&&e.generateMipmap(e.TEXTURE_2D),this._dirty=!1,this._allocated=!0}}class yl extends Uu{target=Ae.TEXTURE_2D_ARRAY;get flipYArray(){return this._options.flipYArray||[]}_bindAndConfigure(e){e.bindTexture(e.TEXTURE_2D_ARRAY,this._texture),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MIN_FILTER,this._options.minFilter||e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_MAG_FILTER,this._options.magFilter||e.LINEAR),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_S,this._options.wrapS||e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D_ARRAY,e.TEXTURE_WRAP_T,this._options.wrapT||e.CLAMP_TO_EDGE)}_upload(e){const t=this.source||[],a=Math.max(1,t.length),r=e.getParameter(e.MAX_TEXTURE_SIZE),n=e.getParameter(e.MAX_ARRAY_TEXTURE_LAYERS);if(this.width>r||this.height>r||a>n)throw new Error(`Texture array ${this.width}x${this.height}x${a} exceeds WebGL limits ${r}x${r}x${n}.`);const s=this.storageType,o=s===e.HALF_FLOAT?e.RGBA16F:s===e.FLOAT?e.RGBA32F:this._options.sRGB?e.SRGB8_ALPHA8:e.RGBA8;for(;e.getError()!==e.NO_ERROR;);e.texImage3D(e.TEXTURE_2D_ARRAY,0,o,this.width,this.height,a,0,e.RGBA,s,null);const l=e.getError();if(l!==e.NO_ERROR)throw new Error(`WebGL could not allocate texture array ${this.width}x${this.height}x${a} (error 0x${l.toString(16)}).`);t.forEach((c,u)=>{e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,this._options.flipYArray?.[u]??this._options.flipY?1:0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,0),e.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,u,c.width,c.height,1,e.RGBA,s,ma(c)?c.data:c);const f=e.getError();if(f!==e.NO_ERROR)throw new Error(`WebGL could not upload texture array layer ${u} (error 0x${f.toString(16)}).`)}),this._dirty=!1,this._allocated=!0}bind(e,t){this._ensureTexture(e),e.activeTexture(e.TEXTURE0+t),this._bindAndConfigure(e),(this._dirty||!this._allocated)&&this._upload(e)}}const bl={metal:1,d3d12:1.5,vulkan:2,unknown:2};function Ma(i=typeof navigator>"u"?"":navigator.userAgent){return/Windows/.test(i)?"d3d12":/Macintosh|Mac OS X|iPhone|iPad/.test(i)?"metal":/Linux|Android|CrOS/.test(i)?"vulkan":"unknown"}const zu=3.83,In={graphFreeMsPerKB:zu,msPerKB:450,interpreterMsPerKB:300,interpreterFreeKB:3.3},xl={metal:{graphFreeMsPerKB:zu,msPerKB:21,interpreterMsPerKB:48,interpreterFreeKB:3.6},d3d12:In,vulkan:In,unknown:In},ap=248e3;function Bn(i,e){const t=e.specializedBytes+e.interpreterBytes;return Math.max(e.totalBytes-t,0)/1024*i.graphFreeMsPerKB+e.specializedBytes/1024*i.msPerKB+(e.interpreterBytes?i.interpreterMsPerKB*Math.max(0,e.interpreterBytes/1024-i.interpreterFreeKB):0)}const rp=.25,np=.5,sp=.6,op=1.5,Sl=[.2,20],lp=100;class ku{backend;speed;prior;override;coefficients;specializedFactor=1;observations=[];capKB;graphFreeBytes=ap;cold=0;constructor(e){this.backend=e,this.speed=this.prior=bl[e],this.coefficients=xl[e]}useBackend(e){e!==this.backend&&(this.backend=e,this.coefficients=xl[e],this.prior=bl[e],this.cold||(this.speed=this.prior),this.specializedFactor=1)}get factor(){return this.override??this.speed}get shape(){return{...this.coefficients,msPerKB:this.coefficients.msPerKB*this.specializedFactor}}referenceMs(e){return Bn(this.shape,e)}predictMs(e){return this.factor*this.referenceMs(e)}get graphFreeMs(){return this.factor*this.graphFreeBytes/1024*this.coefficients.graphFreeMsPerKB}observe(e){!e.specializedBytes&&!e.interpreterBytes&&(this.graphFreeBytes=e.totalBytes);const t=Math.max(this.referenceMs(e),1),a=e.ms-np*e.overlapMs,r=a/(this.speed*t);let n=e.overlapMs>0?"queued":"cold";if(e.overlapMs>sp*e.ms)n="overlapped";else if(r<rp)n="cache-hit";else if(e.specializedBytes){if(r>op){const o=Bn({...this.coefficients,msPerKB:0},e),l=Bn({graphFreeMsPerKB:0,msPerKB:this.coefficients.msPerKB,interpreterMsPerKB:0,interpreterFreeKB:0},e),c=(a/this.speed-o)/Math.max(l,.001);this.specializedFactor=Math.min(Math.max(this.specializedFactor,c),lp)}}else{const o=Math.max(1/++this.cold,.3)*(n==="queued"?.5:1),l=Math.log(this.speed)+o*Math.log(Math.max(r,.001));this.speed=Math.min(Math.max(Math.exp(l),Sl[0]),Sl[1])}const s={...e,kind:n,referenceMs:t,ratio:r,speed:this.speed,specializedFactor:this.specializedFactor};return this.observations.push(s),this.observations.length>64&&this.observations.shift(),s}}function cp(i,e,t,a){if(e>=t)return-1;const r=i.findLastIndex(n=>n.role==="edit");return r>=0?r:e<t-a?i.length-1:-1}class up{running=new Map;finished=[];next=0;start(e){const t=this.next++;return this.running.set(t,e),t}get inFlight(){return this.running.size}end(e,t){const a=this.running.get(e);if(a===void 0)return{ms:0,overlapMs:0};this.running.delete(e);const n=[...this.finished.filter(([,l])=>l>a),...[...this.running.values()].map(l=>[l,t])].map(([l,c])=>[Math.max(l,a),Math.min(c,t)]).filter(([l,c])=>c>l).sort((l,c)=>l[0]-c[0]);let s=0,o=a;for(const[l,c]of n)c>o&&(s+=c-Math.max(l,o),o=c);return this.finished.push([a,t]),this.finished.length>16&&this.finished.shift(),{ms:t-a,overlapMs:s}}}let oi,Ml;function fp(){return Ml??=Bt(()=>import("./runtime-HvSyvJG1.js"),__vite__mapDeps([2,1]),import.meta.url).then(i=>oi=i).catch(i=>{throw Ml=void 0,new Error("Failed to load Material Graph compiler/runtime.",{cause:i})})}const _x=()=>oi,gt=i=>i.shaderKey??i.key,hp=(...i)=>oi?.materialGraphShader(...i)??{},Ln=(...i)=>oi?.materialGraphConstants(...i)??{...i[0]},dp=(...i)=>oi?.materialSurfaceAreas(...i)??new Map,pp=(...i)=>oi?.materialSlotPlan(...i),wl=()=>({key:"",shaderKey:"",graphs:[],structures:[],specialized:[],programs:new Map,interpreterTerminals:[]});class mp{capabilities="atlas";emissionSampling=!0;interpreterAvailable=!1;calibration=new ku(Ma());usage;active=wl();requested=wl();revision=0;installedRevision=0;generation=0;compilation;status="idle";diagnostics=[];phase="none";lastGate;materials=[];request(e){this.materials=e}get activeShaderKey(){return""}recordFrame(){}recordGpuSample(){}tick(){}compiled(){}prefetch(){}editingPlan(){}prefetchedEditingPlan(){}compileRole(){return"edit"}observeCompile(e,t,a,r){return this.calibration.observe({totalBytes:t,specializedBytes:0,interpreterBytes:0,ms:a,overlapMs:r})}candidate(){return this.active}installShader(){return!1}get editingInstalled(){return!1}get verifying(){return!1}get upgrading(){return!1}abandonUpgrade(){return!1}install(){return!1}fail(e,t){e===this.revision&&(this.status="failed",this.diagnostics=[{code:"shader-compilation",message:t instanceof Error?t.message:String(t)}])}get diagnosticsState(){return{revision:this.revision,installedRevision:this.installedRevision,status:this.status,diagnostics:this.diagnostics.map(e=>({...e})),topologyCount:0}}renderMaterials(e){return e}slotCapabilities(){return[]}capabilityMaterials(e=[]){return[...this.materials,...e]}textures(){return[]}emissionProposal(){}evaluatedTerminals(){}pack(e){return e}}function Nu(i){const e=new mp;let t=oi?new oi.MaterialGraphState:e,a,r,n=[];const s=()=>a??=fp().then(o=>{const l=new o.MaterialGraphState;l.capabilities=t.capabilities,l.emissionSampling=t.emissionSampling,l.interpreterAvailable=t.interpreterAvailable,l.usage=t.usage,l.calibration=t.calibration,l.revision=e.revision-Number(e.materials.some(c=>!!c.graph)),l.request(e.materials),t=l,i?.()}).catch(o=>{r=t.revision,t.fail(t.revision,o)});return new Proxy(e,{get(o,l){if(l==="request")return u=>{if(t!==e){t.request(u);return}const f=u.some(d=>!!d.graph);(f||n.some(d=>!!d.graph))&&(u.length!==n.length||u.some((d,h)=>d.graph!==n[h]?.graph||d.graph?.revision!==n[h]?.revision))&&e.revision++,n=u.map(d=>({graph:d.graph,revision:d.graph?.revision})),e.request(u),r!==void 0&&r!==e.revision&&(r=void 0,a=void 0,e.diagnostics=[]),e.status=r===e.revision?"failed":f?"compiling":"idle",f||(e.installedRevision=e.revision),f&&s()};l==="editingPlan"&&t===e&&s();const c=Reflect.get(t,l,t);return typeof c=="function"?c.bind(t):c},set(o,l,c){return Reflect.set(t,l,c,t)}})}function gp(i,e){const t=new i.constructor(e);return t.set(i),t}function vp(i){const e=Math.round(Math.log2(Math.sqrt(i))),t=2**e,a=Math.ceil(i/t);return{columnsLog:e,columns:t,rows:a,size:a*t}}function _p(i,e,t){const a=vp(e.length/t);return i.source={data:gp(e,a.size*t),width:a.columns,height:a.rows},a}const yx={wrapS:Ae.CLAMP_TO_EDGE,wrapT:Ae.CLAMP_TO_EDGE,type:Ae.FLOAT,minFilter:Ae.LINEAR,magFilter:Ae.LINEAR,flipY:!1,useMipmap:!1},yp={wrapS:Ae.CLAMP_TO_EDGE,wrapT:Ae.CLAMP_TO_EDGE,minFilter:Ae.NEAREST,magFilter:Ae.NEAREST,type:Ae.FLOAT,flipY:!1,useMipmap:!1};function $u(i,e){return li(i,e)}function bp(i,e,t,a,r){const n=r?new Uint16Array(i*e*4):new Uint8Array(i*e*4),s=t.placements.filter(o=>!Vt(a[o.index].image));if(s.length){const l=$u(i,e).getContext("2d");if(!l)throw new Error("Unable to create a canvas for the texture atlas.");for(const u of s)Fu(l,u,a[u.index]);const c=l.getImageData(0,0,i,e).data;for(let u=0;u<c.length;u++)Ou(n,u,r?Js(c[u]/255):c[u])}for(const o of t.placements){const l=a[o.index],c=l.image;Vt(c)&&Du(n,i,o,{image:c,flipY:l.flipY},r)}return{data:n,width:i,height:e}}function Fu(i,e,t){t.flipY?(i.save(),i.translate(e.x,e.y+e.height),i.scale(1,-1),i.drawImage(t.image,0,0,e.width,e.height),i.restore()):i.drawImage(t.image,e.x,e.y,e.width,e.height)}function xp(i,e,t=!1){const a=performance.now();if(!i.length)return{stats:{estimatedBytes:0,height:1,layers:0,packTimeMs:performance.now()-a,scale:1,sourcePixels:0,textureCount:0,width:1},texture:new yl({width:1,height:1,sRGB:t,source:[],minFilter:Ae.LINEAR,magFilter:Ae.LINEAR,wrapS:Ae.CLAMP_TO_EDGE,wrapT:Ae.CLAMP_TO_EDGE})};const r=i.some(u=>Vt(u.image)),n=e.width,s=e.height,o=e.floatStorage,l=e.pages.map(u=>{if(r)return bp(n,s,u,i,o);const f=$u(n,s),d=f.getContext("2d");if(!d)throw new Error("Unable to create a canvas for the texture atlas.");for(const h of u.placements)Fu(d,h,i[h.index]);return f});return e.stats.scale<.999&&console.warn(`Texture atlas downscaled to ${(e.stats.scale*100).toFixed(1)}% to fit the GPU budget.`),{texture:new yl({width:n,height:s,sRGB:t,type:o?Ae.HALF_FLOAT:Ae.UNSIGNED_BYTE,source:l,flipY:!1,flipYArray:l.map(()=>!1),minFilter:Ae.LINEAR,magFilter:Ae.LINEAR,wrapS:Ae.CLAMP_TO_EDGE,wrapT:Ae.CLAMP_TO_EDGE}),stats:{...e.stats,packTimeMs:performance.now()-a}}}class Al{graphs;texture;textureAtlasStats;defines={};bufferData;_matBufferTex=new Uu(yp);_materialBufferColumnsLog=0;_graphTextures=[];_materialCount=0;materials=[];slotState;retainedCapabilities;get capabilityMaterials(){return this.slotState.capabilityMaterials(this.retainedCapabilities)}_displacementMaps=[];_lightTexturesIndices=[];constructor(e,t,a={},r){this.graphs=r;const n=performance.now();this._materialCount=e.length,this.slotState=r??Nu(),this.slotState.request(e),r||this.slotState.install(this.slotState.requested,this.slotState.revision),this.retainedCapabilities=this.slotState.slotCapabilities(),e=this.materials=this.slotState.renderMaterials(e);const s=new Set(e.flatMap(h=>Ra.flatMap(p=>h[p]?[h[p]]:[]))),o=(r?.textures()??[]).filter(h=>!s.has(h)),l=o.length?[...e,...o.map(h=>new ka({map:h}))]:e,c=qs(l.flatMap(h=>Ra.flatMap(p=>h[p]?[h[p]]:[]))),u=new ip(l,t.map(h=>h.type==="RectLight"?h.texture:void 0),h=>{const p=h.image;return Number(h.colorSpace?h.colorSpace==="linear":Vt(p)&&!(p.data instanceof Uint8Array)&&!(p.data instanceof Uint8ClampedArray))},{...a,textureSource:h=>c(h)},h=>{const p=h.image;return Vt(p)&&!(p.data instanceof Uint8Array)&&!(p.data instanceof Uint8ClampedArray)});if(u.textures.some(h=>Na(h.image)))throw new Error("ProceduralSky is only supported as an environment or background.");const{texture:f,stats:d}=xp(u.textures,u.atlas);this.texture=f,this.textureAtlasStats={...d,packTimeMs:performance.now()-n},this._graphTextures=u.textures,this.bufferData=u.bufferData,this.defines=u.defines;for(const h of si)h.define&&this.capabilityMaterials.some(p=>p[h.property])&&(this.defines[h.define]=Math.max(1,this.defines[h.define]??0));this._displacementMaps=u.displacementMaps,this._lightTexturesIndices=u.lightTexturesIndices,this._updateBuffer()}repackParams(e){this.slotState.request(e),this.graphs||this.slotState.install(this.slotState.requested,this.slotState.revision),e=this.materials=this.slotState.renderMaterials(e),Ks(this.bufferData,e),this._updateBuffer()}getBufferArray(){const e=Zs(this.bufferData),t=e.length>this._materialCount*It?e.slice(0,this._materialCount*It):e;return this.graphs?.pack(t,this._graphTextures)??t}refreshGraphParameters(){this._updateBuffer()}getDisplacementMaps(){return this._displacementMaps}getLightTexturesIndices(){return this._lightTexturesIndices}_updateBuffer(){this._materialBufferColumnsLog=_p(this._matBufferTex,this.getBufferArray(),4).columnsLog}setToPass(e){e.setUniform("map",this.texture||null),e.setUniform("mapInfo",this.bufferData.mapInfo),e.setUniform("mapTransform",this.bufferData.mapTransform),e.setUniform("mapWrap",this.bufferData.mapWrap),e.setUniform("mapUvChannel",this.bufferData.mapUvChannel),e.setUniform("mapColorLinear",this.bufferData.mapColorLinear),e.setUniforms({materialBuffer:this._matBufferTex,materialBufferColumns:this._materialBufferColumnsLog})}dispose(e){this.texture?.dispose(e),this._matBufferTex.dispose(e)}}class xi extends Error{constructor(e){super(e),this.name="BvhWorkerUnavailableError"}}class wa extends Error{constructor(){super("BVH worker pool was disposed."),this.name="BvhWorkerDisposedError"}}function Qs(i){if(i!=="auto"){if(!Number.isSafeInteger(i)||i<1)throw new RangeError('bvhWorkerCount must be "auto" or a positive safe integer.');return i}const e=typeof navigator>"u"?2:navigator.hardwareConcurrency;return Number.isFinite(e)?Math.max(1,Math.min(4,Math.floor(e)-1)):1}class Sp{worker;nextId=0;pending=new Map;failed=!1;constructor(e){this.worker=e,e.onmessage=({data:t})=>{const a=this.pending.get(t.id);a&&(this.pending.delete(t.id),"error"in t?a.reject(new Error(t.error)):a.resolve(t.bvh))},e.onerror=t=>{t.preventDefault(),this.fail(new xi(t.message||"BVH worker failed."))},e.onmessageerror=()=>this.fail(new xi("Unable to receive BVH worker result."))}fail(e){this.failed||(this.failed=!0,this.worker.onmessage=this.worker.onerror=this.worker.onmessageerror=null,this.worker.terminate(),this.pending.forEach(t=>t.reject(e)),this.pending.clear())}dispose(){this.fail(new wa)}build(e){if(this.failed)return Promise.reject(new xi("BVH worker is unavailable."));const t=this.nextId++;return new Promise((a,r)=>{this.pending.set(t,{resolve:a,reject:r});try{const n={...e.position,array:e.position.array.slice()},s={...e.indices,array:e.indices.array.slice()},o=e.normal&&{...e.normal,array:e.normal.array.slice()},l=e.trianglesDisplacement?.slice(),c=[n.array.buffer,s.array.buffer];o&&c.push(o.array.buffer),l&&c.push(l.buffer),this.worker.postMessage({...e,id:t,position:n,indices:s,normal:o,trianglesDisplacement:l},c)}catch(n){this.fail(new xi(n instanceof Error?n.message:String(n)))}})}}class eo{size;slots=[];queue=[];stopped;constructor(e){this.size=e,Qs(e)}build(e){return this.stopped?Promise.reject(this.stopped):new Promise((t,a)=>{this.queue.push({request:e,resolve:t,reject:a}),this.dispatch()})}stop(e){this.stopped??=e;for(const t of this.queue.splice(0))t.reject(this.stopped)}dispatch(){for(;this.queue.length&&!this.stopped;){let e=this.slots.find(r=>!r.busy);if(!e){if(this.slots.length>=this.size)return;try{e={client:new Sp(new Worker(new URL(""+new URL("bvh.worker-DV9symHW.js",import.meta.url).href,import.meta.url),{type:"module"})),busy:!1},this.slots.push(e)}catch(r){this.stop(new xi(r instanceof Error?r.message:String(r)));return}}const t=this.queue.shift(),a=e;a.busy=!0,a.client.build(t.request).then(t.resolve,r=>{r instanceof xi&&this.stop(r),t.reject(r)}).finally(()=>{a.busy=!1,this.dispatch()})}}dispose(){this.stop(new wa);for(const e of this.slots)e.client.dispose();this.slots=[]}}function El(){return typeof Worker<"u"}async function Mp(i,e=0,t,a="builtin",r="bvh2",n=!1,s){const o=s??new eo(1);try{return await o.build({position:i.position,normal:t?i.normal:void 0,indices:i.indices,dynamic:i.dynamic,builder:a,layout:r,displacementScale:e,trianglesDisplacement:t,spatialSplits:n})}finally{s||o.dispose()}}const sa=["webgpu","webgl"],Yr=[{key:"bvhBuilder",default:"builtin",kind:"bvh",backends:sa,parameter:"builder"},{key:"bvhLayout",default:"bvh2",kind:"bvh",backends:sa,parameter:"layout"},{key:"bvhSpatialSplits",default:!1,kind:"bvh",backends:sa,parameter:"spatialSplits"},{key:"bvhWorkerCount",default:"auto",kind:"bvh",backends:sa,normalize:Qs},{key:"textureAtlasBudgetBytes",default:Yi,kind:"resources",backends:sa}];function wp(i){return Object.fromEntries(Yr.flatMap(e=>"parameter"in e?[[e.parameter,i[e.key]]]:[]))}function Ap(i,e){return JSON.stringify(Yr.filter(t=>t.kind===e&&!("normalize"in t)).map(t=>i[t.key]))}function Ep(i){const e=Yr.find(t=>"normalize"in t);return"normalize"in e?e.normalize(i.bvhWorkerCount):1}function On(i){const e=Yr.find(t=>t.kind==="resources");return i[e.key]}const Cp={maxStorageBuffersPerShaderStage:8,maxStorageBufferBindingSize:12288,maxBufferSize:12288,maxSampledTexturesPerShaderStage:8,maxStorageTexturesPerShaderStage:1,maxComputeWorkgroupStorageSize:0,maxComputeWorkgroupSizeX:64,maxComputeWorkgroupSizeY:16,maxComputeInvocationsPerWorkgroup:256,maxBindGroups:4};function Cl(i){const e=[];for(const[t,a]of Object.entries(Cp)){const r=i.limits[t];(typeof r!="number"||r<a)&&e.push(`${t}: requires ${a}, actual ${r}`)}if(e.length)throw new Error(`GPUDevice does not meet MuTracer requirements:
${e.join(`
`)}`)}function Tl(i){const e=[];for(const r of["timestamp-query","bgra8unorm-storage","shader-f16","subgroups","texture-formats-tier1","texture-formats-tier2","float32-filterable"])i.features.has(r)&&e.push(r);const t=i.limits,a={};for(const r of["maxComputeWorkgroupStorageSize","maxComputeWorkgroupsPerDimension","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxSampledTexturesPerShaderStage","maxStorageTexturesPerShaderStage","maxBufferSize","maxTextureArrayLayers","maxComputeWorkgroupSizeX","maxComputeInvocationsPerWorkgroup"])a[r]=t[r];return{requiredFeatures:e,requiredLimits:a}}const Gu=65536,yr=10;function Wu(i){for(const[e,t]of[["sampling-resource-table","resource_table"],["chromium-experimental-sampling-resource-table","chromium_experimental_resource_table"]])if(i.has(e))return{feature:e,enable:t}}function to(i,e=0){if(i.limits.maxStorageBuffersPerShaderStage<9)return"Bindless textures require 9 storage buffers per shader stage.";if(e+yr>Gu)return"Scene exceeds resource-table slot capacity.";const t=Math.max(1,e)*48;if(t>i.limits.maxStorageBufferBindingSize||t>i.limits.maxBufferSize)return"Texture metadata exceeds device buffer limits."}function ju(i,e){return i.createResourceTable({size:e,label:"Material textures"})}function nr(i,e){i.setResourceTable(e)}function ms(i){return{...i,usesResourceTable:!0}}const Pl=new WeakMap;function Tp(i,e){let t=Pl.get(i);return t||(t=Pp(i,e),Pl.set(i,t)),t}async function Pp(i,e){const t=to(i);if(t)return t;if(typeof i.createResourceTable!="function")return"Resource-table API is unavailable.";let a;const r=[],n=[];i.pushErrorScope("validation");let s;try{a=ju(i,3);for(let m=0;m<2;m++){const y=i.createTexture({size:[1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});r.push(y),i.queue.writeTexture({texture:y},new Uint8Array(m?[0,255,0,255]:[255,0,0,255]),{bytesPerRow:4},[1,1]),a.update(m,y.createView())}a.update(2,i.createSampler({minFilter:"linear",magFilter:"linear"}));const l=i.createShaderModule({code:`enable ${e.enable};
@group(0) @binding(0) var<storage, read_write> result: array<vec4f>;
@compute @workgroup_size(2) fn main(@builtin(local_invocation_index) index: u32) {
  let tex = getResource<texture_2d<f32>>(index);
  let samp = getResource<sampler>(2);
  result[index] = textureSampleLevel(tex, samp, vec2f(0.5), 0.0);
}`}),c=await i.createComputePipelineAsync({layout:"auto",compute:{module:l}}),u=i.createBuffer({size:32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),f=i.createBuffer({size:32,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});n.push(u,f);const d=i.createBindGroup({layout:c.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u}}]}),h=i.createCommandEncoder(),p=h.beginComputePass();p.setPipeline(c),nr(p,a),p.setBindGroup(0,d),p.dispatchWorkgroups(1),p.end(),h.copyBufferToBuffer(u,0,f,0,32),i.queue.submit([h.finish()]),await f.mapAsync(GPUMapMode.READ);const v=new Float32Array(f.getMappedRange());[1,0,0,1,0,1,0,1].some((m,y)=>v[y]!==m)&&(s="Resource-table sampling probe returned incorrect pixels."),f.unmap()}catch(l){s=l instanceof Error?l.message:String(l)}finally{a?.destroy(),r.forEach(l=>l.destroy()),n.forEach(l=>l.destroy())}const o=await i.popErrorScope();return s??o?.message}function sr(i){const e=i.clone(),t=i.transform;return e.transform=(t instanceof Float32Array,t.slice()),e}const $a=["depth","position","roughness","diffuseAlbedo","specularAlbedo","id","motion","diffuseColor","specularColor","centerNormal","centerDepth","centerPosition"],or=4,Rp=24,Ip=384,Rl=3584;function Hu(i){return i==="id"||i==="motion"||i==="centerNormal"||i==="centerDepth"||i==="centerPosition"}const Bp=31|Ip,Vu=["depth","diffuseColor","specularColor"],oa={accumulatedBytes:64,centerBytes:32,primaryBytes:32};function br(i){return i==="diffuseColor"?3:i==="specularColor"?4:$a.indexOf(i)}function _t(i){let e=0;for(const t of i){const a=$a.indexOf(t);if(a<0)throw new RangeError(`Unknown AOV: ${t}`);e|=1<<a}if(e&8&&e&128)throw new RangeError("diffuseAlbedo and diffuseColor cannot be requested together");if(e&16&&e&256)throw new RangeError("specularAlbedo and specularColor cannot be requested together");return e}class Lp{captureDeformation;frame;instances=new Map;constructor(e=!1){this.captureDeformation=e}clear(){this.frame=void 0,this.instances.clear()}previous(e){const t=this.frame;return t&&t.width===e.width&&t.height===e.height?t:void 0}match(e,t){const a=this.previous(e)?this.instances.get(`${t.object}:${t.instance}`):void 0;return a&&a.topology===t.topology?a:void 0}positions(e,t){return this.previous(e)?.geometryPositions?.get(t)}accept(e){const t=this.frame?.geometryPositions,a=this.frame?.geometryVersions,r=this.captureDeformation&&e.geometryPositions?new Map([...e.geometryPositions].map(([n,s])=>[n,a?.get(n)===e.geometryVersions?.get(n)?t?.get(n)??s.slice():s.slice()])):void 0;this.frame={...e,cameraEye:e.cameraEye?.slice(),cameraForward:e.cameraForward?.slice(),viewProjection:e.viewProjection.slice(),instances:e.instances.map(n=>({...n,transform:n.transform.slice()})),geometryPositions:r,geometryVersions:this.captureDeformation?new Map(e.geometryVersions):void 0},this.instances.clear();for(const n of this.frame.instances)this.instances.set(`${n.object}:${n.instance}`,n)}}const Op={depthRange:[0,10],positionScale:1,motionScale:16,idComponent:"object"},qu=["object","instance","material","primitive"];function Kt(i){return $a.find(e=>e===i)}function Yu(i){const e=i.depthRange;if(!Array.isArray(e)||e.length!==2||!e.every(Number.isFinite)||e[0]<0||e[1]<=e[0])throw new RangeError("aovDepthRange requires 0 <= near < far");if(!e.map(Math.fround).every(Number.isFinite)||Math.fround(e[1])<=Math.fround(e[0]))throw new RangeError("aovDepthRange must remain finite and increasing in float32");for(const t of[i.positionScale,i.motionScale])if(!Number.isFinite(t)||!Number.isFinite(Math.fround(t))||Math.fround(t)<=0)throw new RangeError("AOV display scales must be finite and positive in float32");if(!qu.includes(i.idComponent))throw new RangeError("Unknown AOV ID component")}function Dp(i,e,t,a,r,n){Yu(r);const s=new Uint32Array(12),o=new Float32Array(s.buffer);return s.set([i,e,t,br(a)]),o.set([...r.depthRange,r.positionScale,r.motionScale],4),s[8]=qu.indexOf(r.idComponent),s[9]=+n,s}const Qe=["webgpu","webgl"],Up={toneMapping:{key:"toneMapping",default:"agx",kind:"display",backends:Qe,group:"toneMapping",parameter:"toneMapping"},agxContrast:{key:"agxContrast",default:1,kind:"display",backends:Qe,group:"toneMapping",parameter:"agxContrast"},toneMappingExposure:{key:"toneMappingExposure",default:1,kind:"display",backends:Qe,group:"toneMapping",parameter:"exposure"},contrast:{key:"contrast",default:1,kind:"display",backends:Qe,group:"toneMapping",parameter:"contrast"},saturation:{key:"saturation",default:1,kind:"display",backends:Qe,group:"toneMapping",parameter:"saturation"},temperature:{key:"temperature",default:0,kind:"display",backends:Qe,group:"toneMapping",parameter:"temperature"},tint:{key:"tint",default:0,kind:"display",backends:Qe,group:"toneMapping",parameter:"tint"},vignette:{key:"vignette",default:0,kind:"display",backends:Qe,group:"toneMapping",parameter:"vignette"},bloomIntensity:{key:"bloomIntensity",default:0,kind:"display",backends:Qe,group:"bloom",parameter:"intensity"},bloomThreshold:{key:"bloomThreshold",default:1,kind:"display",backends:Qe,group:"bloom",parameter:"threshold"},bloomRadius:{key:"bloomRadius",default:.6,kind:"display",backends:Qe,group:"bloom",parameter:"radius"},hdrOutputEnabled:{key:"hdrOutputEnabled",default:!1,kind:"display",backends:["webgpu"],group:"hdr",parameter:"enabled"},aovDepthRange:{key:"aovDepthRange",default:[0,10],kind:"display",backends:Qe,group:"aov",parameter:"depthRange"},aovPositionScale:{key:"aovPositionScale",default:1,kind:"display",backends:Qe,group:"aov",parameter:"positionScale"},aovMotionScale:{key:"aovMotionScale",default:16,kind:"display",backends:Qe,group:"aov",parameter:"motionScale"},aovIdComponent:{key:"aovIdComponent",default:"object",kind:"display",backends:Qe,group:"aov",parameter:"idComponent"},channel:{key:"channel",default:"final",kind:"display",backends:Qe,group:"channel",parameter:"channel"},shadowCatcherColor:{key:"shadowCatcherColor",default:[0,0,0],kind:"display",backends:Qe,group:"catcher",parameter:"color"},shadowCatcherAlpha:{key:"shadowCatcherAlpha",default:1,kind:"display",backends:Qe,group:"catcher",parameter:"alpha"}},io=Object.values(Up);function Xu(i){return JSON.stringify(io.map(e=>i[e.key]))}const zp=io.filter(i=>i.group!=="channel"&&i.group!=="aov");function kp(i){return JSON.stringify(zp.map(e=>i[e.key]))}function Np(i,e){const t=new Map;for(const a of io){let r=t.get(a.group);r||t.set(a.group,r={}),r[a.parameter]=i[a.key]}e.setToneMappingParams(t.get("toneMapping")),e.setBloomParams(t.get("bloom")),e.setHDROutputEnabled?.(t.get("hdr").enabled),e.setOutput(t.get("channel").channel),e.setAovDisplayOptions?.(t.get("aov")),e.setShadowCatcherParams(t.get("catcher").color,t.get("catcher").alpha)}class ao{engine;canvas;toneMapping="agx";agxContrast=1;toneMappingExposure=1;contrast=1;saturation=1;temperature=0;tint=0;vignette=0;bloomIntensity=0;bloomThreshold=1;bloomRadius=.6;hdrOutputEnabled=!1;channel="final";aovDepthRange=[0,10];aovPositionScale=1;aovMotionScale=16;aovIdComponent="object";shadowCatcherColor=[0,0,0];shadowCatcherAlpha=1;constructor(e,t){this.engine=e,this.canvas=t}static _create(e,t){return new ao(e,t)}_snapshotSettings(){return{agxContrast:this.agxContrast,toneMapping:this.toneMapping,toneMappingExposure:this.toneMappingExposure,contrast:this.contrast,saturation:this.saturation,temperature:this.temperature,tint:this.tint,vignette:this.vignette,bloomIntensity:this.bloomIntensity,bloomThreshold:this.bloomThreshold,bloomRadius:this.bloomRadius,hdrOutputEnabled:this.hdrOutputEnabled,channel:this.channel,aovDepthRange:[...this.aovDepthRange],aovPositionScale:this.aovPositionScale,aovMotionScale:this.aovMotionScale,aovIdComponent:this.aovIdComponent,shadowCatcherColor:[...this.shadowCatcherColor],shadowCatcherAlpha:this.shadowCatcherAlpha}}_withSettings(e,t){const a=this._snapshotSettings();Object.assign(this,e);try{return t()}finally{Object.assign(this,a)}}setSize(e,t){if(!Number.isFinite(e)||!Number.isFinite(t)||e<1||t<1)throw new Error("Display dimensions must be positive.");e=Math.round(e),t=Math.round(t),this.canvas.width!==e&&(this.canvas.width=e),this.canvas.height!==t&&(this.canvas.height=t)}_filterSettings=new WeakMap;settings=new WeakMap;_configure(e){if(e._engine!==this.engine)throw new Error("Render belongs to another engine.");const t=e._output;if(!t)return;const a=Kt(this.channel);if(!a&&!["final","normal","albedo","shadow","shadowCatcher"].includes(this.channel))throw new RangeError("Unknown display channel");if(a&&!e.aovs.includes(a))throw new Error(`AOV ${a} is not enabled on the selected render`);Yu({depthRange:this.aovDepthRange,positionScale:this.aovPositionScale,motionScale:this.aovMotionScale,idComponent:this.aovIdComponent});const r=Xu(this),n=kp(this),s=this.settings.get(e);s!==r&&(this.settings.set(e,r),s!==void 0&&this._filterSettings.get(e)!==n&&e._displayChanged(),this._filterSettings.set(e,n)),t.activate(),Np(this,t)}_postProcesses=[];_onPresent;_warnedPostProcess=!1;addPostProcess(e,t={}){const a={pass:e,options:{...t}};return this._postProcesses.push(a),this.engine.backend==="webgl"&&this.warnPostProcess(),()=>{const r=this._postProcesses.indexOf(a);r>=0&&this._postProcesses.splice(r,1)}}warnPostProcess(){this._warnedPostProcess||(this._warnedPostProcess=!0,console.warn("Display post-processing requires WebGPU; passes are ignored on WebGL."))}compose(e,t=!1){if(e._engine!==this.engine)throw new Error("Render belongs to another engine.");const a=e._output;if(!a)return;const r=Kt(this.channel);if(!(!r&&!a.presentationComplete)){if(r&&!e.aovs.includes(r))throw new Error(`AOV ${r} is not enabled on the selected render`);if(!(r&&a.aovReady&&!a.aovReady(r))){this._configure(e),a.drawPostProcess(),this._postProcesses.length&&this.engine.backend==="webgl"&&this.warnPostProcess();try{a.applyPostProcesses?.(this._postProcesses.map(n=>n.pass),e,this._postProcesses.map(n=>n.options),t?e._exportCrop:e._regionCrop)}catch(n){a.applyPostProcesses?.([],e,[],t?e._exportCrop:e._regionCrop),this.engine._notifyError(n)}return a}}}present(e){if("_temporalFrame"in e){if(this.channel!=="final")throw new Error("AOV display channels do not accept temporal frames.");return e._withPresentation(o=>{const l=this.compose(o);return l&&this.engine._present(l),!!l})?(this._onPresent?.(e),e):void 0}if(e._engine!==this.engine)throw new Error("Render belongs to another engine.");const t=this.channel==="final"&&e.fallback?e._presentable:e._completeFor(this.channel),a=e.fallback,r=t?e:a&&(this.channel==="final"?a._presentable:a._completeFor(this.channel))?a:void 0;if(!r)return;const n=this.compose(r);if(n)return this.engine._present(n),this._onPresent?.(r),r}_readPresentedSDR(){return this.engine._readPresentedImage()?.then(e=>Il(e))}async toBlob(e,t={}){if("_temporalFrame"in e){if(this.channel!=="final")throw new Error("AOV display channels do not accept temporal frames.");return e._withPresentation(l=>this.toBlob(l,t))}const a=this.compose(e,!0);if(!a)throw new Error("Render has no complete image.");const r=await a.readPresentation(),n=this.engine.backend==="webgpu"?r:e._cropOutput(r),s=li(n.width,n.height,"convertToBlob"in this.canvas),o=s.getContext("2d");if(!o)throw new Error("The image encoding context is not available.");return o.putImageData(Il(n),0,0),"convertToBlob"in s?s.convertToBlob({type:t.type??"image/png",quality:t.quality}):new Promise((l,c)=>s.toBlob(u=>u?l(u):c(new Error("The image could not be encoded")),t.type??"image/png",t.quality))}}function Il(i){const e=new Uint8ClampedArray(i.data.length);for(let t=0;t<e.length;t++)e[t]=Math.round(Math.min(1,Math.max(0,i.data[t]))*255);return new ImageData(e,i.width,i.height)}class ro{listeners=new Map;on(e,t){let a=this.listeners.get(e);return a||this.listeners.set(e,a=new Set),a.add(t),()=>{a.delete(t)}}emit(e,t){for(const a of[...this.listeners.get(e)??[]])try{a(t)}catch(r){console.error("Event listener failed.",r)}}clear(){this.listeners.clear()}}function re(i,e){if(!Array.isArray(i)&&!ArrayBuffer.isView(i))return!1;const t=i;if(!Array.isArray(e)||t.length!==e.length)return!1;for(let a=0;a<t.length;a++)if(!Object.is(t[a],e[a]))return!1;return!0}function Ku(i,e){{const t=i.baseWeight,a=e[0];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.baseColor,a=e[1];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.baseDiffuseRoughness,a=e[2];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.baseMetalness,a=e[3];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularWeight,a=e[4];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularColor,a=e[5];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.specularRoughness,a=e[6];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularIor,a=e[7];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularAnisotropy,a=e[8];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.transmissionWeight,a=e[9];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.transmissionColor,a=e[10];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.transmissionDepth,a=e[11];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.transmissionScatter,a=e[12];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.transmissionScatterAnisotropy,a=e[13];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.transmissionDispersionScale,a=e[14];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.transmissionDispersionAbbeNumber,a=e[15];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.subsurfaceWeight,a=e[16];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.subsurfaceColor,a=e[17];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.subsurfaceRadius,a=e[18];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.subsurfaceRadiusScale,a=e[19];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.subsurfaceAnisotropy,a=e[20];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.fuzzWeight,a=e[21];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.fuzzColor,a=e[22];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.fuzzRoughness,a=e[23];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatWeight,a=e[24];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatColor,a=e[25];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.coatRoughness,a=e[26];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatAnisotropy,a=e[27];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatIor,a=e[28];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatDarkening,a=e[29];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinFilmWeight,a=e[30];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinFilmThickness,a=e[31];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinFilmIor,a=e[32];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.emissionColor,a=e[33];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.emissionLuminance,a=e[34];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.opacity,a=e[35];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinWalled,a=e[36];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.doubleSided,a=e[37];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.alphaMode,a=e[38];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.alphaCutoff,a=e[39];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.normalScale,a=e[40];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.shadowCatcher,a=e[41];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.unlit,a=e[42];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.bevelSize,a=e[43];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.mapAlphaUsage,a=e[44];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.uvProjection,a=e[45];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.uvProjectionScale,a=e[46];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.displacementUvProjection,a=e[47];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.displacementUvProjectionScale,a=e[48];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.displacementScale,a=e[49];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.displacementStepSize,a=e[50];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinFilmThicknessMinimum,a=e[51];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.thinFilmMapChannel,a=e[52];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularAnisotropyRotation,a=e[53];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatAnisotropyRotation,a=e[54];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.specularAnisotropyModel,a=e[55];if(!Object.is(t,a)&&!re(t,a))return!1}{const t=i.coatNormalScale,a=e[56];if(Array.isArray(t)||ArrayBuffer.isView(t)){const r=t;if(!Array.isArray(a)||r.length!==a.length)return!1;for(let n=0;n<r.length;n++)if(!Object.is(r[n],a[n]))return!1}else if(!Object.is(t,a))return!1}{const t=i.displacementBias,a=e[57];if(!Object.is(t,a)&&!re(t,a))return!1}return!0}function $p(i,e){let t=0;{const a=i.map;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.alphaMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.emissiveMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.normalMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.metallicRoughnessMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.roughnessMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.metalnessMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.transmissionMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.thinFilmMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.displacementMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.coatWeightMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.coatRoughnessMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.fuzzColorMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.fuzzRoughnessMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.specularWeightMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.specularColorMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.anisotropyMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}{const a=i.coatNormalMap;if(typeof a!="number"){if(a){if(e[t++]!==a||e[t++]!==a.version||e[t++]!==a.image||e[t++]!==a.flipY||e[t++]!==a.uvScale||e[t++]!==a.uvOffset||e[t++]!==a.uvChannel||e[t++]!==a.wrapS||e[t++]!==a.wrapT||e[t++]!==a.colorSpace||e[t++]!==a.normalMapFrame)return!0}else if(e[t++]!==void 0)return!0}}return t!==e.length}function ga(i,e){return i===void 0||e===void 0?i===void 0&&e===void 0:i===e}function Fp(i,e){return i===void 0||e===void 0?i===void 0&&e===void 0:i===e}function Gp(i,e){return i instanceof Uint16Array?e instanceof Uint16Array&&i===e:e instanceof Uint16Array?!1:i===e}function Dn(i){return i instanceof Uint16Array,i.length}function Wp(i,e,t){if(i instanceof Float32Array){for(let a=0;a<16;a++)if(!Object.is(i[a],e[t+a]))return!1}else for(let a=0;a<16;a++)if(!Object.is(i[a],e[t+a]))return!1;return!0}function jp(i,e,t){i instanceof Float32Array,e.set(i,t)}class Hp{position;positionSize;normal;normalSize;indices;indicesLength;indicesSize;tangent=void 0;tangentSize=0;uv=void 0;uvSize=0;uv1=void 0;uv1Size=0;color=void 0;colorSize=0;materialIndex=void 0;materialIndexSize=0;lengths=[0,0,0,0,0,0,0];constructor(e){this.position=e.position.array,this.positionSize=e.position.itemSize,this.normal=e.normal.array,this.normalSize=e.normal.itemSize,this.indices=e.indices.array,this.indicesLength=Dn(e.indices.array),this.indicesSize=e.indices.itemSize,this.capture(e)}capture(e){this.position=e.position.array,this.positionSize=e.position.itemSize,this.normal=e.normal.array,this.normalSize=e.normal.itemSize,this.indices=e.indices.array,this.indicesLength=Dn(e.indices.array),this.indicesSize=e.indices.itemSize;const t=e.tangent,a=e.uv,r=e.uv1,n=e.color,s=e.materialIndex;this.tangent=t?t.array:void 0,this.tangentSize=t?t.itemSize:0,this.uv=a?a.array:void 0,this.uvSize=a?a.itemSize:0,this.uv1=r?r.array:void 0,this.uv1Size=r?r.itemSize:0,this.color=n?n.array:void 0,this.colorSize=n?n.itemSize:0,this.materialIndex=s?s.array:void 0,this.materialIndexSize=s?s.itemSize:0;const o=this.lengths;o[0]=e.position.array.length,o[1]=e.normal.array.length,o[2]=t?t.array.length:-1,o[3]=a?a.array.length:-1,o[4]=r?r.array.length:-1,o[5]=n?n.array.length:-1,o[6]=s?s.array.length:-1}matches(e){const t=e.tangent,a=e.uv,r=e.uv1,n=e.color,s=e.materialIndex,o=this.lengths;return this.position===e.position.array&&this.positionSize===e.position.itemSize&&o[0]===e.position.array.length&&this.normal===e.normal.array&&this.normalSize===e.normal.itemSize&&o[1]===e.normal.array.length&&Gp(this.indices,e.indices.array)&&this.indicesLength===Dn(e.indices.array)&&this.indicesSize===e.indices.itemSize&&ga(this.tangent,t?t.array:void 0)&&this.tangentSize===(t?t.itemSize:0)&&o[2]===(t?t.array.length:-1)&&ga(this.uv,a?a.array:void 0)&&this.uvSize===(a?a.itemSize:0)&&o[3]===(a?a.array.length:-1)&&ga(this.uv1,r?r.array:void 0)&&this.uv1Size===(r?r.itemSize:0)&&o[4]===(r?r.array.length:-1)&&ga(this.color,n?n.array:void 0)&&this.colorSize===(n?n.itemSize:0)&&o[5]===(n?n.array.length:-1)&&Fp(this.materialIndex,s?s.array:void 0)&&this.materialIndexSize===(s?s.itemSize:0)&&o[6]===(s?s.array.length:-1)}}class Vp{aovId;visible;mesh;geometry;version;dynamic;storage;materials=[];instanced=!1;instanceCount=0;instanceVersion=0;colorVersion=0;instanceTransforms=void 0;instanceColors=void 0;constructor(e){this.aovId=e.aovId,this.visible=e.visible,this.mesh=e,this.geometry=e.geometry,this.version=e.geometry.version,this.dynamic=e.geometry.dynamic,this.storage=new Hp(e.geometry)}capture(e){this.aovId=e.aovId,this.visible=e.visible,this.mesh=e,this.geometry=e.geometry,this.version=e.geometry.version,this.dynamic=e.geometry.dynamic,this.storage.capture(e.geometry);const t=e.instanceData;this.instanced=t!==void 0,this.instanceCount=t?t.count:0,this.instanceVersion=t?t.transformsVersion:0,this.colorVersion=t?t.colorsVersion:0,this.instanceTransforms=t?t.transforms:void 0,this.instanceColors=t?t.colors:void 0,this.materials.length=0;for(let a=0;a<e.materials.length;a++)this.materials.push(e.materials[a])}}class qp{meshList;meshes=[];matrices;materials=new Map;lightList;lights=[];background;constructor(e,t,a){this.meshList=e,this.matrices=new Float64Array(e.length*16),this.lightList=t,this.background=a}}class Yp{adapter;snapshot=void 0;pending=void 0;spare=void 0;seen=new Set;constructor(e){this.adapter=e}detect(e){const t=this.adapter,a=this.snapshot,r=e.meshes;let n=a===void 0,s=a!==void 0&&(a.meshList!==r||a.meshes.length!==r.length),o,l=0;const c=[],u=[],f=[],d=[],h=new Set,p=[],v=this.seen;v.clear();for(let b=0;b<r.length;b++){const x=r[b];let w=-1;if(a!==void 0)if(b<a.meshes.length&&a.meshes[b].mesh===x)w=b;else{if(s=!0,o===void 0){o=new Map;for(let T=a.meshes.length-1;T>=0;T--)o.set(a.meshes[T].mesh,T)}const P=o.get(x);P!==void 0&&(w=P)}const S=a!==void 0&&w>=0?a.meshes[w]:void 0;S!==void 0?l++:a!==void 0&&c.push(x),S!==void 0&&S.visible!==x.visible&&u.push(x);let M=!1;const E=x.instanceData;if(E&&(t.validateMesh(x),S!==void 0&&(!S.instanced||S.instanceCount!==E.count)&&(n=!0),S!==void 0&&S.mesh===x&&(S.colorVersion!==E.colorsVersion||!ga(S.instanceColors,E.colors))&&d.push(x),S!==void 0&&S.mesh===x&&(S.instanceVersion!==E.transformsVersion||S.instanceTransforms!==E.transforms)&&(f.push(x),M=!0)),S!==void 0){if(S.aovId!==x.aovId||S.geometry!==x.geometry||S.dynamic!==x.geometry.dynamic||!S.storage.matches(x.geometry)||S.materials.length!==x.materials.length)n=!0;else for(let P=0;P<x.materials.length;P++)if(S.materials[P]!==x.materials[P]){n=!0;break}}S!==void 0&&S.geometry===x.geometry&&S.version!==x.geometry.version&&h.add(x.geometry),S!==void 0&&S.mesh===x&&a!==void 0&&!Wp(x.transform,a.matrices,w*16)&&(M||f.push(x));for(let P=0;P<x.materials.length;P++){const T=x.materials[P];if(v.has(T))continue;v.add(T);const R=a!==void 0?a.materials.get(T):void 0;(R===void 0||!t.materialMatches(T,R))&&p.push(T)}}const m=[];for(let b=0;b<e.lights.length;b++)m.push(t.captureLight(e.lights[b]));const y=t.captureBackground(e.background);let g=a===void 0||a.lightList!==e.lights||m.length!==a.lights.length;if(a!==void 0&&!g){for(let b=0;b<m.length;b++)if(!t.lightsEqual(m[b],a.lights[b])){g=!0;break}}a!==void 0&&l<a.meshes.length&&(s=!0);const _={meshes:n||s?"full":f.length>0||d.length>0||p.length>0||h.size>0||u.length>0?"incremental":"none",membershipOnly:s&&!n,added:c,visibility:u,transforms:f,colors:d,materials:p,geometries:[...h],lights:g,background:a===void 0||!t.backgroundsEqual(y,a.background)};if(_.meshes!=="none"||_.lights||_.background){let b=this.spare;(b===void 0||b.meshList!==r||b.meshes.length!==r.length)&&(b=new qp(r,e.lights,y),this.spare=b);for(let S=0;S<r.length;S++){const M=r[S];let E=S<b.meshes.length?b.meshes[S]:void 0;E===void 0&&(E=new Vp(M),b.meshes.push(E)),E.capture(M),jp(M.transform,b.matrices,S*16)}const x=b.materials;b.materials=new Map;const w=new Set(p);for(const S of v){const M=a!==void 0?a.materials.get(S):void 0;if(M!==void 0&&!w.has(S))b.materials.set(S,M);else{const E=x.get(S);b.materials.set(S,t.captureMaterial(S,M,E!==M?E:void 0))}}b.lightList=e.lights,b.lights=m,b.background=y,this.pending=b}else this.pending=a;return _}commit(){this.pending!==void 0&&this.pending!==this.snapshot&&(this.spare=this.snapshot,this.snapshot=this.pending),this.pending=void 0}reset(){this.snapshot=void 0,this.pending=void 0,this.spare=void 0,this.seen.clear()}}function Ai(i){const e=[i];for(const t of Object.keys(i)){const a=i[t];e.push(t),a instanceof dt?e.push(...xr(a)):Array.isArray(a)||ArrayBuffer.isView(a)?e.push(...Array.from(a)):e.push(a)}return e}function xr(i){return i?[i,i.version,i.image,i.flipY,i.uvScale,i.uvOffset,i.uvChannel,i.wrapS,i.wrapT,i.colorSpace,i.normalMapFrame]:[void 0]}function pt(i,e){return i.length===e.length&&i.every((t,a)=>Object.is(t,e[a]))}function Xp(i){return i instanceof dt?xr(i):Array.isArray(i)?[i,...i]:i?Ai(i):[void 0]}function Kp(i,e){let t=0;for(const a of xu){const r=i[a];if(typeof r!="number"){if(!r){e[t++]=void 0;continue}e[t++]=r,e[t++]=r.version,e[t++]=r.image,e[t++]=r.flipY,e[t++]=r.uvScale,e[t++]=r.uvOffset,e[t++]=r.uvChannel,e[t++]=r.wrapS,e[t++]=r.wrapT,e[t++]=r.colorSpace,e[t++]=r.normalMapFrame}}e.length=t}const Zp=bu.filter(i=>i.type!=="texture").map(i=>i.key);function Zu(i,e){return Zp.map((t,a)=>{const r=i[t];if(Array.isArray(r)||ArrayBuffer.isView(r)){const n=r,s=e?.[a];if(Array.isArray(s)&&s.length===n.length){let o=!0;for(let l=0;l<n.length;l++)if(!Object.is(n[l],s[l])){o=!1;break}if(o)return s}return Array.from(n)}return r})}const Jp={validateMesh:i=>{i instanceof Mt&&i.validate()},captureMaterial:(i,e,t)=>{const a=t??{aovId:i.aovId,values:[],textures:[]};return a.aovId=i.aovId,a.graph=i.graph,a.graphRevision=a.graph?.revision,a.values=Zu(i,e?.values),a.graphTextures=a.graph?.nodes.flatMap(r=>Object.values(r.inputs??{}).flatMap(n=>n.value instanceof dt?xr(n.value):[])),Kp(i,a.textures),a},materialMatches:(i,e)=>i.graph===e.graph&&i.graph?.revision===e.graphRevision&&pt(i.graph?.nodes.flatMap(t=>Object.values(t.inputs??{}).flatMap(a=>a.value instanceof dt?xr(a.value):[]))??[],e.graphTextures??[])&&i.aovId===e.aovId&&Ku(i,e.values)&&!$p(i,e.textures),captureLight:i=>Ai(i),lightsEqual:pt,captureBackground:Xp,backgroundsEqual:pt};class Qp{_tracker=new Yp(Jp);detect(e){return this._tracker.detect(e)}commit(){this._tracker.commit()}reset(){this._tracker.reset()}}const Sr=new WeakMap;function em(i){i.markVerticesUpdated(),Sr.set(i,i.version)}function Ju(i){return Sr.get(i)===i.version}function tm(i,e){Ju(i)?Sr.set(e,e.version):Sr.delete(e)}const lr=new WeakMap;function im(i,e){const t=je(i),a=lr.get(i)??(t?{builder:t.builder??"builtin",layout:t.layout??"bvh2",spatialSplits:!1}:void 0);return!!a&&a.builder===e.builder&&a.layout===e.layout&&a.spatialSplits===e.spatialSplits}const gs=new WeakMap;function je(i){return gs.get(i)}function ei(i,e,t){e?(gs.set(i,e),t?lr.set(i,{...t}):lr.delete(i)):(gs.delete(i),lr.delete(i))}function $e(i){return i instanceof Float64Array?i:i instanceof Float32Array?new Float64Array(i):new Float64Array(i)}function Bl(i,e){return i instanceof Float32Array||i instanceof Float64Array,Un(i,e)}function Un(i,e){for(let t=0;t<e.length;t++)De(i,t,e[t])}const cr=new WeakMap;function am(i,e,t,a,r){if(!e||e.length!==t.length||a===void 0){cr.delete(i);return}const n=[];for(let o=0;o<t.length;o+=16){let l=!1;for(let f=o;f<Math.min(o+16,t.length);f++)if(!Object.is(e[f],t[f])){l=!0;break}if(!l)continue;const c=o/16,u=n[n.length-1];u?.end===c?u.end++:n.push({start:c,end:c+1})}const s=cr.get(i)??[];s.length&&s[s.length-1].to!==a&&(s.length=0),s.push({from:a,to:r,ranges:n}),s.length>16&&s.shift(),cr.set(i,s)}const no=new WeakMap;function Qu(i,e){const t=new Map;for(const{mesh:a}of e){const r=a.instanceData;r&&t.set(a,{version:r.transformsVersion,storage:r.transforms,parent:$e(a.transform).slice()})}no.set(i,t)}function rm(i){no.delete(i)}function nm(i,e){return!Array.isArray(i)&&i.bindingSlots.length===e.length&&i.bindingSlots.every((t,a)=>t.length===(e[a].mesh.instanceData?.count??1))}function sm(i,e){const t=e.instanceData,a=no.get(i)?.get(e);if(!t||!a||a.storage!==t.transforms||a.version===t.transformsVersion)return;const r=$e(e.transform);for(let l=0;l<16;l++)if(!Object.is(a.parent[l],r[l]))return;const n=cr.get(e);let s=a.version;const o=[];for(const l of n??[])if(l.from===s){for(const c of l.ranges)o.push(c);s=l.to}return s===t.transformsVersion?o:void 0}class om{copies=new WeakMap;geometryVersions=new WeakMap;instanceVersions=new WeakMap;value;copying=new WeakSet;copy(e,t=!1){if(!e||typeof e!="object")return e;const a=e;if(typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof OffscreenCanvas<"u"&&a instanceof OffscreenCanvas||typeof ImageBitmap<"u"&&a instanceof ImageBitmap){const n=a;let s=this.copies.get(a);s||(s=li(n.width,n.height),this.copies.set(a,s)),s.width=n.width,s.height=n.height;const o=s.getContext("2d");if(!o)throw new Error("Texture snapshot context is not available.");return o.drawImage(n,0,0),s}if(typeof Node<"u"&&a instanceof Node)return e;if(e instanceof Qt&&this.geometryVersions.get(e)===e.version)return this.copies.get(e);if(ArrayBuffer.isView(e)){const n=this.copies.get(a);if(n?.constructor===e.constructor&&n.length===e.length)return n.set(e),n;const s=e.slice();return this.copies.set(a,s),s}if(e instanceof ArrayBuffer)return e.slice(0);let r=this.copies.get(a);if(r||(r=Array.isArray(e)?[]:Object.create(Object.getPrototypeOf(e)),this.copies.set(a,r)),(e instanceof hu||e instanceof wu)&&(r.aovId=e.aovId),e instanceof ka&&(r.graph=this.copy(e.graph)),this.copying.has(a))return r;this.copying.add(a);try{for(const n of Object.keys(e))if(e instanceof Mt&&(n==="transforms"||n==="colors")){const s=this.instanceVersions.get(e),o=n==="transforms"?e.transformsVersion:e.colorsVersion,l=n==="transforms"?s?.transformsVersion:s?.colorsVersion,c=e[n];(!s||l!==o||s[n]!==c)&&(n==="transforms"&&c&&am(r,r.transforms,c,s?.transformsVersion,e.transformsVersion),c?s?.[n]===c&&r[n]?.length===c.length?r[n].set(c):r[n]=c.slice():r[n]=void 0)}else r[n]=e instanceof dt&&n==="source"?e.source:this.copy(e[n],t)}finally{this.copying.delete(a)}if(Array.isArray(e)&&(r.length=e.length),e instanceof Mt&&this.instanceVersions.set(e,{transformsVersion:e.transformsVersion,transforms:e.transforms,colorsVersion:e.colorsVersion,colors:e.colors}),e instanceof Qt){this.geometryVersions.set(e,e.version);const n=je(e);(n||!t)&&ei(r,n),tm(e,r)}return r}mirror(e){return this.copies.get(e)}capture(e,t){if(this.value&&t.meshes==="full"&&t.membershipOnly){const a=new Set(t.added),r=e.meshes.map(n=>!a.has(n)&&this.copies.has(n)?this.copies.get(n):this.copy(n));this.copies.set(e.meshes,r),this.value.meshes=r,this.applyIncremental(e,t)}else!this.value||t.meshes==="full"?this.value={meshes:this.copy(e.meshes),lights:this.copy(e.lights),background:this.copy(e.background)}:this.applyIncremental(e,t);return this.value}applyIncremental(e,t){const a=this.value;for(const r of t.visibility)this.copies.get(r).visible=r.visible;for(const r of t.transforms)this.copy(r.transform),r instanceof Mt&&this.copy(r,!0);for(const r of t.colors)this.copy(r,!0);for(const r of t.geometries)this.copy(r,!0);for(const r of t.materials)this.copy(r);t.lights&&(a.lights=this.copy(e.lights)),t.background&&(a.background=this.copy(e.background))}}const ur=1,Aa=2,Xi=3,lm=0,cm=1,um=2,Ll=1024,so=1,oo=2,lo=3,co=4,uo=5,fo=6;function bx(i,e,t,a,r){mo(i);const n=i.length,s=6,o=new Float32Array(n*s*4);function l(c,u){for(let f=0;f<3;f++)o[f+c*4]=L(u,f)}for(let c=0;c<n;c++){const u=i[c],f=u.color,d=u.intensity,h=c*s;l(h,[L(u.transform,12),L(u.transform,13),L(u.transform,14)]),o[h*4+3]=t(c)??1/Math.max(n,1);const p=u.type==="SpotLight"?Kr(u):u.type==="DiskLight"?Ji(d,Ki(u),u.normalize):u.type==="CylinderLight"?Ji(d,Zi(u),u.normalize):d;if(l(h+1,[f[0]*p,f[1]*p,f[2]*p]),o[(h+1)*4+3]=a(c)??(c+1)/n,u.type==="RectLight")l(h+2,wr(u,0)),o[(h+2)*4+3]=u.spread,l(h+3,wr(u,1)),o[(h+3)*4+3]=e[c]??-1,l(h+4,[u.spread,ho(u),lo]);else if(u.type==="SphereLight")l(h+4,[u.radius,po(u),oo]);else if(u.type==="DiskLight"){const v=ni(u);l(h+2,v.x.map(m=>m*u.radius)),l(h+3,v.y.map(m=>m*-u.radius)),l(h+4,[u.radius,Ki(u),uo])}else if(u.type==="CylinderLight"){const v=ni(u);l(h+2,v.x.map(m=>m*u.length)),l(h+3,v.y.map(m=>m*u.radius)),l(h+4,[u.radius,Zi(u),fo])}else u.type==="SpotLight"?(l(h+2,Mr(u)),l(h+3,[Math.cos(u.outerAngle*Math.PI/180),Math.cos(Math.min(u.innerAngle,u.outerAngle)*Math.PI/180),0]),o[(h+3)*4+3]=r(c)??-1,l(h+4,[u.radius,Xr(u),co])):u.type==="DirectionalLight"&&(l(h+2,Mr(u)),l(h+4,[0,0,so]));l(h+5,ni(u).x)}return o}function ni(i){const e=$e(i.transform),t=(o,l)=>{const c=Math.hypot(L(o,0),L(o,1),L(o,2));return c>1e-12?[L(o,0)/c,L(o,1)/c,L(o,2)/c]:l},a=t([L(e,8),L(e,9),L(e,10)],[0,0,1]),r=L(e,0)*L(a,0)+L(e,1)*L(a,1)+L(e,2)*L(a,2);let n=[L(e,0)-r*L(a,0),L(e,1)-r*L(a,1),L(e,2)-r*L(a,2)];Math.hypot(...n)<=1e-12&&(n=Math.abs(L(a,1))<.99?[L(a,2),0,-L(a,0)]:[1,0,0]),n=t(n,[1,0,0]);const s=[L(a,1)*L(n,2)-L(a,2)*L(n,1),L(a,2)*L(n,0)-L(a,0)*L(n,2),L(a,0)*L(n,1)-L(a,1)*L(n,0)];return{x:n,y:s,direction:[-L(a,0)||0,-L(a,1)||0,-L(a,2)||0]}}function Mr(i){return ni(i).direction}function wr(i,e){const t=ni(i),a=e?t.y:t.x,n=$e(i.size)[e]*(e?-1:1);return[L(a,0)*n,L(a,1)*n,L(a,2)*n]}function ho(i){const e=$e(i.size);return e[0]*e[1]}function po(i){return 4*Math.PI*i.radius**2}function Xr(i){return 4*Math.PI*i.radius**2}function Ki(i){return Math.PI*i.radius**2}function Zi(i){return 2*Math.PI*i.radius*i.length}function Ji(i,e,t){return t?i/Math.max(e,1e-8):i}function Kr(i){return i.radius===0?i.intensity:i.intensity/(Math.PI*i.radius**2)}function Ol(i){const e=Math.cos(i.outerAngle*Math.PI/180);return .5*(1-.5*(Math.cos(Math.min(i.innerAngle,i.outerAngle)*Math.PI/180)+e))}const Dl=new WeakSet;function mo(i,e){for(const t of i){if(t.type==="EnvironmentLight")continue;let a=!1;const r=(n,s,o,l)=>{const c=Math.min(o,Math.max(s,Number.isFinite(n)?n:l));return a||=!Object.is(c,n),c};switch(t.type){case"AmbientLight":pi(t,r);break;case"DirectionalLight":pi(t,r);break;case"RectLight":pi(t,r);break;case"SphereLight":pi(t,r);break;case"SpotLight":pi(t,r);break;case"DiskLight":pi(t,r);break;case"CylinderLight":pi(t,r);break}if(t.type!=="AmbientLight"){const n=t.transform;a=(n instanceof Float32Array,Ul(n)||a)}if(t.type==="RectLight"){const n=t.size;n instanceof Float32Array,n[0]=r(n[0],0,Number.MAX_VALUE,1),n[1]=r(n[1],0,Number.MAX_VALUE,1),t.spread=r(t.spread,0,1,1)}if(t.type==="SphereLight"&&(t.radius=r(t.radius,0,Number.MAX_VALUE,1)),t.type==="DiskLight"&&(t.radius=r(t.radius,Number.EPSILON,Number.MAX_VALUE,.5)),t.type==="CylinderLight"&&(t.radius=r(t.radius,Number.EPSILON,Number.MAX_VALUE,.5),t.length=r(t.length,Number.EPSILON,Number.MAX_VALUE,1),t.normalize=!!t.normalize,t.treatAsLine=!!t.treatAsLine),t.type==="DiskLight"&&(t.normalize=!!t.normalize),t.type==="SpotLight"&&(t.radius=r(t.radius,0,Number.MAX_VALUE,.01)),t.type==="SpotLight"&&(t.outerAngle=r(t.outerAngle,Number.EPSILON,180,45),t.innerAngle=r(t.innerAngle,0,t.outerAngle,30)),a&&!Dl.has(t)){Dl.add(t);const n=new Error(`Invalid ${t.type} values were clamped.`);console.warn(n.message),e?.(n)}}}function pi(i,e){i.intensity=e(i.intensity,0,Number.MAX_VALUE,1),i.color[0]=e(i.color[0],0,Number.MAX_VALUE,1),i.color[1]=e(i.color[1],0,Number.MAX_VALUE,1),i.color[2]=e(i.color[2],0,Number.MAX_VALUE,1)}function Ul(i){let e=!1;for(let t=0;t<16;t++)Number.isFinite(L(i,t))||(De(i,t,t%5===0?1:0),e=!0);return e}function Zr(i){return i.specularAnisotropy>0||i.coatAnisotropy>0||i.coatWeight>0&&!!i.coatNormalMap}function fm(i){return i.some(({geometry:e,materials:t})=>!e.tangent&&!!e.uv&&!!e.position?.array.length&&t.some(Zr))}class Ea{min;max;constructor(){this.min=new Float64Array([1/0,1/0,1/0]),this.max=new Float64Array([-1/0,-1/0,-1/0])}}class Ei{length=0;transforms;colors;bounds;blasIndices;materials;displacement;sourceIndices;bindingSlots=[];bindingIndices;localIndices;view={blasIndex:0,bounds:new Ea,transform:new Float64Array(16),materialsIndices:[0],color:[1,1,1]};constructor(e){this.bindingIndices=new Uint32Array(e),this.localIndices=new Uint32Array(e),this.colors=new Float32Array(e*3),this.transforms=new Float64Array(e*16),this.bounds=new Float32Array(e*6),this.blasIndices=new Uint32Array(e),this.materials=new Int32Array(e),this.displacement=new Float64Array(e),this.sourceIndices=new Uint32Array(e)}copy(){const e=new Ei(this.transforms.length/16);return e.length=this.length,e.bindingSlots=this.bindingSlots,e.transforms.set(this.transforms),e.bounds.set(this.bounds),e.colors.set(this.colors),e.blasIndices.set(this.blasIndices),e.materials.set(this.materials),e.displacement.set(this.displacement),e.sourceIndices.set(this.sourceIndices),e.bindingIndices.set(this.bindingIndices),e.localIndices.set(this.localIndices),e}read(e){const t=this.view;t.blasIndex=this.blasIndices[e],t.materialsIndices[0]=this.materials[e],t.displacementScale=this.displacement[e];for(let r=0;r<16;r++)De(t.transform,r,this.transforms[e*16+r]);const a=t.color;a[0]=this.colors[e*3],a[1]=this.colors[e*3+1],a[2]=this.colors[e*3+2];for(let r=0;r<3;r++)De(t.bounds.min,r,this.bounds[e*6+r]),De(t.bounds.max,r,this.bounds[e*6+r+3]);return t}}function wi(i,e){return Array.isArray(i)?i[e]:i.read(e)}function hm(i,e){if(Yt(i)!==Yt(e))return!1;if(!Array.isArray(i)&&!Array.isArray(e)){for(let t=0;t<i.length;t++)if(i.sourceIndices[t]!==e.sourceIndices[t])return!1}return!0}function Yt(i){return Array.isArray(i),i.length}function Zt(i){return i.instanceData?.count??1}function Ar(i,e,t,a=$e(i.transform)){const r=i.instanceData;if(!r)return Wr(t,a);const n=r.transforms,s=e*16;for(let o=0;o<4;o++){const l=s+o*4,c=n[l],u=n[l+1],f=n[l+2],d=n[l+3];for(let h=0;h<4;h++)De(t,o*4+h,L(a,h)*c+L(a,h+4)*u+L(a,h+8)*f+L(a,h+12)*d)}return t}const zl=new WeakSet;function go(i,e,t){const a=i.materialIndex;if(!a)return 0;const r=a.array[e];return a.itemSize===1&&Number.isInteger(r)&&r>=0&&r<t?r:(zl.has(a.array)||(zl.add(a.array),console.warn("Invalid geometry.materialIndex; expected itemSize 1 and an index within mesh.materials. Falling back to material 0.")),0)}function ef(i,e,t,a=0,r=!1){const n=i.vertexCount;if(t.fill(0,a*4,(a+n)*4),!(!i.materialIndex&&!r))for(let s=0;s<n;s++){const o=go(i,s,e.length);t[(a+s)*4]=Er(e[o]??0,1)}}function Er(i,e){return Math.round(e*255)+(i<<8)}const zn=[.2126,.7152,.0722];function ut(i){return Math.max(i[0]*zn[0]+i[1]*zn[1]+i[2]*zn[2],0)}function vs(i){const e=ut(i.color)*i.intensity;if(!(e>0))return 0;if(i.type==="RectLight")return e*Math.PI*Math.max(ho(i),0);if(i.type==="DiskLight")return ut(i.color)*Ji(i.intensity,Ki(i),i.normalize)*Math.PI*Ki(i);if(i.type==="CylinderLight")return ut(i.color)*Ji(i.intensity,Zi(i),i.normalize)*Math.PI*Zi(i);if(i.type==="SphereLight")return i.radius===0?e*4*Math.PI:e*Math.PI*Math.max(po(i),0);if(i.type==="SpotLight"){const t=ut(i.color)*Kr(i);return i.radius===0?e*4*Math.PI*Ol(i):t*Math.PI*Xr(i)*Ol(i)}return e*4*Math.PI}function dm(i,e=0){const t=new Int32Array(i.length).fill(-1),a=[],r=new Map;i.forEach((s,o)=>{if(s.type!=="SpotLight"||!s.iesProfile)return;let l=r.get(s.iesProfile);l==null&&(l=a.length,r.set(s.iesProfile,l),a.push(s.iesProfile)),t[o]=e+l*(16384/4)});const n=new Float32Array(a.length*128*128);return a.forEach((s,o)=>n.set(s.data,o*128*128)),{data:n,offsets:t,texelCount:n.length/4}}const kl=new WeakMap;function Nl(i){if(!i?.data||!i.width||!i.height)return 0;const e=kl.get(i);if(e!==void 0)return e;const{data:t,width:a,height:r}=i,n=bm(t,a,r);return kl.set(i,n),n}class Ia{count=0;sourceTypes=new Uint32Array(0);sourceIndices=new Uint32Array(0);weights=new Float64Array(0);reserve(e){this.count=0,this.weights.length<e&&(this.sourceTypes=new Uint32Array(e),this.sourceIndices=new Uint32Array(e),this.weights=new Float64Array(e))}push(e,t,a){if(!(a>0)||!isFinite(a))return;const r=this.count++;this.sourceTypes[r]=e,this.sourceIndices[r]=t,this.weights[r]=a}}function vo(i){let e;if(!Array.isArray(i))e=i;else{e=new Ia,e.reserve(i.length);for(const h of i)e.push(h.sourceType,h.sourceIndex,h.weight)}const t=e.count;let a=0;for(let h=0;h<t;h++)a+=e.weights[h];if(!t||!(a>0))return{choices:new Uint32Array(4),pmfs:new Float32Array(0),totalWeight:0};const r=new Float32Array(t),n=new Float64Array(t),s=new Uint32Array(t),o=new Uint32Array(t);let l=0,c=0;for(let h=0;h<t;h++)r[h]=e.weights[h]/a,n[h]=r[h]*t,n[h]<1?s[l++]=h:o[c++]=h;const u=new ArrayBuffer(t*16),f=new Float32Array(u),d=new Int32Array(u);for(;l&&c;){const h=s[--l]+0,p=o[--c]+0;f[h*4]=n[h],d[h*4+1]=p,n[p]=n[p]+n[h]-1,n[p]<1?s[l++]=p:o[c++]=p}for(let h=0;h<l;h++){const p=s[h];f[p*4]=1,d[p*4+1]=p}for(let h=0;h<c;h++){const p=o[h];f[p*4]=1,d[p*4+1]=p}for(let h=0;h<t;h++)d[h*4+2]=e.sourceTypes[h],d[h*4+3]=e.sourceIndices[h];return{choices:new Uint32Array(u),pmfs:r,totalWeight:a}}function pm(i,e=new Ia){let t=0;for(let a=0;a<i.count;a++)i.sourceTypes[a]===Xi&&t++;if(t){e.reserve(i.count-t);for(let a=0;a<i.count;a++)i.sourceTypes[a]!==Xi&&e.push(i.sourceTypes[a],i.sourceIndices[a],i.weights[a]);return vo(e)}}function mm(i,e,t,a){return go(i,e[t],a)}function gm(i,e,t){const a=[],r=[Ce(),Ce(),Ce()],n=[Ce(),Ce(),Ce()],s=Ce(),o=Ce(),l=Ce();for(const{mesh:c,geometry:u,materialIndices:f}of i){const d=[];for(let v=0;v<Math.max(1,f.length);v++){const m=e[f[v]??f[0]??0];d.push(!m||m.shadowCatcher||m.unlit?0:t?t(m):ut(ri(m)))}const h=new Float64Array(16),p=$e(c.transform);for(let v=0;v<Zt(c);v++){Ar(c,v,h,p);const m=u.indexArray,y=u.position.array,g=u.uv?.array,_=u.uv1?.array??g;for(let b=0;b<Ht(m);b+=3){const x=mm(u,m,b,f.length),w=f[x]??f[0]??0,S=d[x];if(!(S>1e-8))continue;const M=[se(m,b),se(m,b+1),se(m,b+2)];for(let R=0;R<3;R++){const B=M[R];Ke(r[R],y[B*u.position.itemSize],y[B*u.position.itemSize+1],y[B*u.position.itemSize+2]),Fs(n[R],r[R],h)}fs(s,n[1],n[0]),fs(o,n[2],n[0]),lu(l,s,o);const E=.5*vd(l);if(!(E>1e-10)||!isFinite(E))continue;const P=M.map(R=>g?[g[R*2],g[R*2+1]]:[0,0]),T=M.map(R=>_?[_[R*2],_[R*2+1]]:[0,0]);a.push({p0:Sn(n[0]),p1:Sn(n[1]),p2:Sn(n[2]),uv0:P[0],uv1:P[1],uv2:P[2],secondaryUv0:T[0],secondaryUv1:T[1],secondaryUv2:T[2],materialIndex:w,instanceIndex:v,area:E,samplingLuminance:S,selectionPmf:0})}}}return a}function kn(i,e,t){if(i.buffer===t.buffer){i.set(t,e);return}i[e]=t[0],i[e+1]=t[1],i[e+2]=t[2]}function vm(i,e,t=!1){const a=e??new Float32Array(Math.max(i.length,1)*(t?28:24));return i.forEach((r,n)=>{const s=n*(t?28:24);kn(a,s,r.p0),a[s+3]=r.selectionPmf,kn(a,s+4,r.p1),a[s+7]=r.area,kn(a,s+8,r.p2),a[s+11]=r.materialIndex,a[s+12]=r.uv0[0],a[s+13]=r.uv0[1],a[s+14]=r.uv1[0],a[s+15]=r.uv1[1],a[s+16]=r.uv2[0],a[s+17]=r.uv2[1],a[s+18]=r.secondaryUv0[0],a[s+19]=r.secondaryUv0[1],a[s+20]=r.secondaryUv1[0],a[s+21]=r.secondaryUv1[1],a[s+22]=r.secondaryUv2[0],a[s+23]=r.secondaryUv2[1],t&&(a[s+24]=r.instanceIndex??-1)}),a}const $l=new WeakMap;class Fl{samplingWeight;constructor(e){this.samplingWeight=e,$l.set(this,new WeakMap)}_triangles=[];collect(e,t){const a=$l.get(this);this._triangles.length=0;for(const r of e){const{mesh:n,geometry:s,materialIndices:o}=r,l=h=>{const p=t[h];return!!p&&!p.unlit&&!p.shadowCatcher&&(this.samplingWeight?this.samplingWeight(p):ut(ri(p)))>1e-8},c=n.instanceData?.transformsVersion??0,u=Zt(n),f=n.instanceData?.transforms;let d=a.get(n);if(!d||d.geometry!==s||d.version!==s.version||d.instanceVersion!==c||d.instanceCount!==u||d.instanceTransforms!==f||d.indices.length!==o.length||o.some((h,p)=>d.indices[p]!==h||d.activity[p]!==l(h))||ym(n,d.matrix))d={geometry:s,version:s.version,instanceVersion:c,instanceCount:u,instanceTransforms:f,matrix:_m(n),indices:o.slice(),activity:o.map(l),triangles:gm([r],t,this.samplingWeight),localInstances:[]},d.localInstances=d.triangles.map(h=>h.instanceIndex),a.set(n,d);else for(const h of d.triangles){const p=t[h.materialIndex];h.samplingLuminance=this.samplingWeight?this.samplingWeight(p):ut(ri(p))}for(let h=0;h<d.triangles.length;h++){const p=d.triangles[h],v=d.localInstances[h];p.instanceIndex=r.instanceSlots?r.instanceSlots[v]??-1:v,!(r.instanceSlots&&p.instanceIndex<0)&&this._triangles.push(p)}}return this._triangles}}function _m(i){return $e(i.transform)}function ym(i,e){const t=$e(i.transform);for(let a=0;a<t.length;a++)if(!Object.is(t[a],e[a]))return!0;return!1}function bm(i,e,t){return i instanceof Uint8Array||i instanceof Uint8ClampedArray?Za(i,e,t,1/255):(i instanceof Float32Array,Za(i,e,t,1))}function Za(i,e,t,a){const r=Math.max(Math.floor(qr(i)/(e*t)),1);let n=0;for(let s=0;s<t;s++){const o=Math.sin(Math.PI*(s+.5)/t);for(let l=0;l<e;l++){const c=(s*e+l)*r;n+=ut([Mi(i,c)*a,Mi(i,c+Math.min(1,r-1))*a,Mi(i,c+Math.min(2,r-1))*a])*o}}return n*(2*Math.PI*Math.PI)/(e*t)}function _o(i){let e=1/0,t=1/0,a=1/0,r=-1/0,n=-1/0,s=-1/0;const o=i.position.array,l=i.position.itemSize;for(let c=0;c+2<o.length;c+=l){const u=o[c],f=o[c+1],d=o[c+2];!Number.isFinite(u)||!Number.isFinite(f)||!Number.isFinite(d)||(e=Math.min(e,u),t=Math.min(t,f),a=Math.min(a,d),r=Math.max(r,u),n=Math.max(n,f),s=Math.max(s,d))}return[tl(e,t,a),tl(r,n,s)]}function Jr(i){const e=je(i),t=new Float32Array(e.buffer);if(e.layout==="bvh4")return[[t[0],t[1],t[2]],[t[0]+t[3],t[1]+t[4],t[2]+t[5]]];if(e.layout==="bvh-gpu")return new Uint32Array(e.buffer)[11]===0?[[Math.min(t[0],t[8]),Math.min(t[1],t[9]),Math.min(t[2],t[10])],[Math.max(t[4],t[12]),Math.max(t[5],t[13]),Math.max(t[6],t[14])]]:_o(i);if(e.layout==="cwbvh"){const a=new Uint32Array(e.buffer),r=a[3],n=c=>c<<24>>24,s=[2**n(r),2**n(r>>8),2**n(r>>16)],o=[t[0],t[1],t[2]],l=[...o];for(let c=0;c<8;c++){if(!(a[6+(c>>2)]>>(c&3)*8&255))continue;const f=(c&3)*8,d=c>>2;l[0]=Math.max(l[0],o[0]+(a[14+d]>>f&255)*s[0]),l[1]=Math.max(l[1],o[1]+(a[16+d]>>f&255)*s[1]),l[2]=Math.max(l[2],o[2]+(a[18+d]>>f&255)*s[2])}return[o,l]}return[[t[0],t[1],t[2]],[t[4],t[5],t[6]]]}function fr(i,e,t,a=ys(),r=Ce()){const n=$e(e),s=$e(t[0]),o=$e(t[1]),{min:l,max:c}=a;Ke(l,1/0,1/0,1/0),Ke(c,-1/0,-1/0,-1/0);for(let u=0;u<8;u++)Ke(r,u&1?o[0]:s[0],u&2?o[1]:s[1],u&4?o[2]:s[2]),Fs(r,r,n),vt(r)&&(uu(l,l,r),cu(c,c,r));return a}function Cr(i,e,t){if(e&&!Array.isArray(e)&&t&&e.bindingSlots.length===i.length&&e.bindingSlots.every((n,s)=>n.length===Zt(i[s].mesh))){const n=e.copy(),s=new Float64Array(16),o=ys(),l=Ce();let c=!1;const u=new Map;for(const f of t){const d=i[e.bindingIndices[f]],h=e.localIndices[f];if(!d||h>=Zt(d.mesh)){c=!0;break}let p=u.get(d.mesh);p||(p=$e(d.mesh.transform),u.set(d.mesh,p)),Ar(d.mesh,h,s,p);const v=fr(d.geometry,s,d.bvhBounds,o,l);if(!vt(v.min)||!vt(v.max)||!vt(s)){c=!0;break}n.transforms.set(s,f*16),n.bounds.set(v.min,f*6),n.bounds.set(v.max,f*6+3)}if(!c)return n}if(i.some(n=>n.mesh.instanceData!=null)){const n=new Ei(i.reduce((u,f)=>u+Zt(f.mesh),0)),s=new Float64Array(16),o=ys(),l=Ce();let c=0;for(let u=0;u<i.length;u++){const f=i[u],d=[];n.bindingSlots.push(d);const{mesh:h,geometry:p,bvhBounds:v,blasIndex:m,materialIndices:y,displacementScale:g}=f,_=$e(h.transform);for(let b=0;b<Zt(h);b++,c++){Ar(h,b,s,_);const x=fr(p,s,v,o,l);if(!vt(x.min)||!vt(x.max)||!vt(s))continue;const w=n.length++;n.sourceIndices[w]=c,n.bindingIndices[w]=u,n.localIndices[w]=b,d.push(w),n.transforms.set(s,w*16),n.bounds.set(x.min,w*6),n.bounds.set(x.max,w*6+3),n.blasIndices[w]=m,n.materials[w]=Er(y[0],1),n.displacement[w]=g;const S=h.instanceData?.colors;for(let M=0;M<3;M++)n.colors[w*3+M]=S?.[b*3+M]??1}}return n}const a=({mesh:n,geometry:s,blasIndex:o,materialIndices:l,displacementScale:c,bvhBounds:u})=>({bounds:fr(s,n.transform,u),blasIndex:o,transform:$e(n.transform),materialsIndices:l.map(f=>Er(f,1)),displacementScale:c});if(!e||!t||!Array.isArray(e))return i.map(a);const r=e.slice();return t.forEach(n=>{const s=i[n];s&&(r[n]=a(s))}),r}function tf(i){return i.materials.some(e=>!e.unlit&&!e.shadowCatcher&&ut(e.emissionColor)*e.emissionLuminance>1e-8)}function af(i,e){const t=new Map;for(const l of i.residentBindings)t.set(l.mesh,l);const a=[];let r=!1;for(const l of e){if(!l.visible)continue;l.instanceData!=null&&(r=!0);const c=t.get(l);c&&a.push(c)}let n=a,s;if(r)s=Cr(a);else{const l=Cr(a),c=[];n=[];for(let u=0;u<l.length;u++){const f=l[u];!vt(f.bounds.min)||!vt(f.bounds.max)||!vt(f.transform)||(c.push(f),n.push(a[u]))}s=c}const o=[];for(const l of n)tf(l.mesh)&&o.push({mesh:l.mesh,geometry:l.geometry,materialIndices:l.materialIndices});return{...i,instances:s,instanceBindings:n,emissiveBindings:o}}function xm(i,e,t=Jr,a=!0,r=!0){const n=new Map,s=new Map,o=new Map,l=[],c=[],u=[],f=[],d=[],h=[],p=i.filter(y=>y.geometry.position?.array.length>0).map(y=>{let{geometry:g,displacementScale:_}=e(y),b=o.get(g);if(!b){const T=t(g);b=[$e(T[0]),$e(T[1])],o.set(g,b)}const x=[b[0].slice(),b[1].slice()],w=fr(g,y.transform,x);let S=s.get(g);const M=y.materials.map(T=>{const R=T;return n.has(R)||(n.set(R,c.length),c.push(T)),n.get(R)});if(S!=null&&g.materialIndex&&(M.length!==u[S].length||M.some((T,R)=>T!==u[S][R]))){const T=je(g);g=new Qt(g),ei(g,T),S=void 0}S==null&&(S=l.length,s.set(g,l.length),l.push(g),u.push(M));const E={bounds:w,blasIndex:S,transform:$e(y.transform),materialsIndices:M.map(T=>Er(T,1)),displacementScale:_};if(y.instanceData==null&&(!vt(w.min)||!vt(w.max)||!vt(y.transform)))return;const P={mesh:y,geometry:g,blasIndex:S,materialIndices:M,displacementScale:_,bvhBounds:x};if(h.push(P),!!y.visible)return tf(y)&&f.push({mesh:y,geometry:g,materialIndices:M}),d.push(P),E}).filter(y=>y!=null),v=new Map,m=r?_s(l,u,v):Sm(l);if(!r){let y=0,g=0;l.forEach((_,b)=>{v.set(_,{vertexOffset:y,indexOffset:g,materialIndices:u[b]}),y+=_.vertexCount,g+=_.indexArray.length})}return{geometry:m,mergedAttributes:r,geometries:l,geometryRegions:v,geometryStates:new Map(d.map(y=>{const g=y.mesh.geometry;return[g,{topologyVersion:g.topologyVersion,indices:g.indices.array,indexCount:g.indexArray.length}]})),instances:i.some(y=>y.visible&&y.instanceData!=null)?Cr(d):p,materials:c,instanceBindings:d,residentBindings:h,emissiveBindings:f,blases:a?l.map(y=>({bvh:je(y),verticesCount:y.vertexCount,trainglesCount:y.indexArray.length/3})):[]}}function Sm(i){const e=new Float32Array(0);return new Qt({position:new ve(e,3),normal:new ve(e,3),indices:new ve(new Uint32Array(0),1),tangent:i.some(t=>t.tangent)?new ve(e,4):void 0})}function _s(i,e,t,a=!1){const r=i.reduce((_,b)=>_+b.vertexCount,0),n=i.reduce((_,b)=>_+b.indexArray.length,0),s=new ve(new Float32Array(3*r),3),o=new ve(new Float32Array(3*r),3),l=new ve(new Float32Array(2*r),2),c=new ve(new Float32Array(2*r),2),u=new ve(new Uint32Array(n),1),f=new ve(new Int32Array(4*r),4),d=a?i.find(_=>_.color||_.tangent):void 0,h=a?!!d?.color:i.some(_=>_.color),p=a?!d?.color&&!!d?.tangent:i.some(_=>_.tangent),v=a?3:4,m=new Qt({position:s,normal:o,uv:l,uv1:c,materialIndex:f,color:h?new ve(new Float32Array(3*r).fill(1),3):void 0,tangent:p?new ve(new Float32Array(v*r),v):void 0,indices:u});let y=0,g=0;return i.forEach((_,b)=>{const x=_.vertexCount,w=e[b];if(t.set(_,{vertexOffset:y,indexOffset:g,materialIndices:w}),s.array.set(_.position.array,y*3),o.array.set(_.normal.array,y*3),_.uv&&l.array.set(_.uv.array,y*2),c.array.set((_.uv1??_.uv)?.array??new Float32Array(x*2),y*2),m.color&&_.color&&m.color.array.set(_.color.array,y*3),m.tangent&&_.tangent){const M=_.tangent;if(a)m.tangent.array.set(M.array,y*v);else for(let E=0;E<x;E++)for(let P=0;P<4;P++)m.tangent.array[(y+E)*4+P]=P<M.itemSize?M.array[E*M.itemSize+P]:js(_)?0:2}ef(_,w,f.array,y,a);const S=_.indexArray;for(let M=0;M<Ht(S);M++)u.array[g+M]=y+se(S,M);y+=x,g+=Ht(S)}),m}const yo=new WeakMap,Gl=i=>Math.max(1,Math.ceil(i+Math.min(i>>1,16*1024*1024)));function rf(i,e,t,a){const r=new Qt({position:new ve(e.position.subarray(0,t*3),3),normal:new ve(e.normal.subarray(0,t*3),3),uv:new ve(e.uv.subarray(0,t*2),2),uv1:new ve(e.uv1.subarray(0,t*2),2),color:e.color?new ve(e.color.subarray(0,t*3),3):void 0,tangent:e.tangent?new ve(e.tangent.subarray(0,t*i.tangent.itemSize),i.tangent.itemSize):void 0,materialIndex:new ve(e.materialIndex.subarray(0,t*i.materialIndex.itemSize),i.materialIndex.itemSize),indices:new ve(e.indices.subarray(0,a),1)});return yo.set(r,e),r}function Wl(i){if(yo.has(i)||!i.vertexCount)return i;const e=Gl(i.vertexCount),t=Gl(i.indexArray.length),a=(o,l)=>{const c=new Float32Array(l);return c.set(o),c},r=(o,l)=>{const c=new Int32Array(l);return c.set(o),c},n=(o,l)=>{const c=new Uint32Array(l);return c.set(o),c},s={vertexCapacity:e,indexCapacity:t,position:a(i.position.array,e*3),normal:a(i.normal.array,e*3),uv:a(i.uv.array,e*2),uv1:a(i.uv1.array,e*2),color:i.color?a(i.color.array,e*3):void 0,tangent:i.tangent?a(i.tangent.array,e*i.tangent.itemSize):void 0,materialIndex:r(i.materialIndex.array,e*i.materialIndex.itemSize),indices:n(i.indices.array,t)};return rf(i,s,i.vertexCount,i.indexArray.length)}function xx(i,e,t){const a=e.geometries.slice(t);if(!a.length)return i;if(!i.color&&!i.tangent&&a.some(d=>d.color||d.tangent))return;const r=new Map,n=_s(a,a.map(d=>e.geometryRegions.get(d).materialIndices),r);let s=Wl(i),o=yo.get(s);const l=i.vertexCount+n.vertexCount,c=i.indexArray.length+n.indexArray.length;if(l>o.vertexCapacity||c>o.indexCapacity)return Wl(_s(e.geometries,e.geometries.map(h=>e.geometryRegions.get(h).materialIndices),new Map));const u=i.vertexCount,f=i.indexArray.length;o.position.set(n.position.array,u*3),o.normal.set(n.normal.array,u*3),o.uv.set(n.uv.array,u*2),o.uv1.set(n.uv1.array,u*2),o.color&&o.color.set(n.color?.array??new Float32Array(n.vertexCount*3).fill(1),u*3),o.tangent&&n.tangent&&o.tangent.set(n.tangent.array,u*i.tangent.itemSize),o.materialIndex.set(n.materialIndex.array,u*i.materialIndex.itemSize);for(let d=0;d<n.indexArray.length;d++)o.indices[f+d]=n.indexArray[d]+u;return rf(i,o,l,c)}function nf(i){i.normal=new ve(pu(i.position.array,i.indexArray,i.vertexCount),3)}function vt(i){return i instanceof Float32Array||i instanceof Float64Array,Nn(i)}function Nn(i){const e=i.length;for(let t=0;t<e;t++)if(!Number.isFinite(L(i,t)))return!1;return!0}function ys(){return new Ea}function Mm(i,e){if(e===0)return i;const t=i.position.array.slice(),a=i.normal.array;for(let n=0;n<i.vertexCount;n++){const s=n*i.position.itemSize,o=n*i.normal.itemSize,l=Math.hypot(a[o],a[o+1],a[o+2]);if(l>0)for(let c=0;c<3;c++)t[s+c]+=a[o+c]/l*e}const r=new Qt(i);return r.position=new ve(t,i.position.itemSize),r}function wm(i,e,t){const a=[],r=Math.log2(i);let n=i;for(let s=0;s<=r;s++){const o=a[Math.max(0,s-1)],l=new Uint8Array(n*n*2);a.push(l);const c=s===0?e:2;for(let u=0;u<n;u++)for(let f=0;f<n;f++){const d=u*n+f,h=d*c;let p=0,v=0;if(s==0){if(p=t(h),v=p,u<n-1&&f<n-1){const m=t(h+(n+1)*c);p=Math.min(p,m),v=Math.max(v,m)}if(u<n-1){const m=t(h+n*c);p=Math.min(p,m),v=Math.max(v,m)}if(f<n-1){const m=t(h+c);p=Math.min(p,m),v=Math.max(v,m)}}else{const m=f*2,y=u*2,g=n*2,_=(y*g+m)*c,b=_,x=_+c,w=_+g*c,S=_+g*c+c;p=Math.min(o[b],o[x],o[w],o[S]),v=Math.max(o[b+1],o[x+1],o[w+1],o[S+1])}l[d*2]=p,l[d*2+1]=v}n=n/2}return a}function $n(i,e){const t=Math.atan2(L(i,0),L(i,2))/(2*Math.PI)+.5,a=Math.acos(L(i,1))/Math.PI;Xe(e,t,1-a)}function Am(i,e,t,a,r,n){$n(i,a),$n(e,r),$n(t,n);let s=!1;for(let o=0;o<2;o++)if(Math.abs(L(a,o)-L(r,o))>.5||Math.abs(L(a,o)-L(n,o))>.5||Math.abs(L(r,o)-L(n,o))>.5){const l=Math.max(L(a,o),L(r,o),L(n,o));l-L(a,o)>.5&&(De(a,o,L(a,o)+1),s=!0),l-L(r,o)>.5&&(De(r,o,L(r,o)+1),s=!0),l-L(n,o)>.5&&(De(n,o,L(n,o)+1),s=!0)}return s}function Fn(i){const e=Math.abs(L(i,0)),t=Math.abs(L(i,1)),a=Math.abs(L(i,2));return e>t&&e>a?0:t>a?1:2}function Em(i,e,t,a,r,n,s,o,l){const c=Math.max(Math.abs(L(a,0)),Math.abs(L(r,0)),Math.abs(L(n,0))),u=Math.max(Math.abs(L(a,1)),Math.abs(L(r,1)),Math.abs(L(n,1))),f=Math.max(Math.abs(L(a,2)),Math.abs(L(r,2)),Math.abs(L(n,2)));c>u&&c>f?(Xe(s,L(i,1),L(i,2)),Xe(o,L(e,1),L(e,2)),Xe(l,L(t,1),L(t,2))):u>c&&u>f?(Xe(s,L(i,0),L(i,2)),Xe(o,L(e,0),L(e,2)),Xe(l,L(t,0),L(t,2))):(Xe(s,L(i,0),L(i,1)),Xe(o,L(e,0),L(e,1)),Xe(l,L(t,0),L(t,1)))}function Cm(i,e,t,a){let r=pd(ki(),e,i),n=Math.max(r[0],r[1]),s=t-Math.floor(Math.log2(Math.floor(1/n)))-1;isFinite(s)||(s=t),s=Math.max(s,0);let o=0;for(;;){const l=Math.pow(2,t-s),c=Math.floor(l*L(i,0)),u=Math.floor(l*L(i,1)),f=Math.floor(l*L(e,0)),d=Math.floor(l*L(e,1));if(f-c<2&&d-u<2&&s>=0||s>=t){for(let h=u;h<=d;h++)for(let p=c;p<=f;p++)o<a.length&&(Ke(a[o],Math.floor(p),Math.floor(h),s),o++);break}s++}return o}function sf(i){if(i<1e5)return;const e=new Float32Array(i*2);for(let t=0;t<i;t++)e[t*2+1]=1;return e}function Tm(i,e,t,a,r){const n=i.indexArray,s=i.uv?.array,o=r.displacementUvProjection;if(!s&&o==="none")throw new Error("UV displacement requires texture coordinates; use triplanar, spherical, or cylindrical projection for a UV-less mesh.");const l=sf(Ht(n)/3);if(l)return l;const c=Math.log2(t),u=new Float32Array(Ht(n)/3*2),f=i.normal.array,d=i.position.array,h=ki(),p=ki(),v=ki(),m=Ce(),y=Ce(),g=Ce(),_=Ce(),b=Ce(),x=Ce(),w=o==="triplanar",S=o==="spherical",M=o==="cylindrical",E=r.displacementUvProjectionScale,P=ki(),T=ki(),R=[];for(let B=0;B<100;B++)R.push(new Float64Array(3));for(let B=0;B<Ht(n);B+=3){const U=se(n,B),D=se(n,B+1),I=se(n,B+2),z=U*2,C=D*2,$=I*2,G=U*3,F=D*3,X=I*3;s?(Xe(h,se(s,z),se(s,z+1)),Xe(p,se(s,C),se(s,C+1)),Xe(v,se(s,$),se(s,$+1))):(Xe(h,0,0),Xe(p,0,0),Xe(v,0,0));let j=!1;if(w||S||M)if(Ke(_,se(f,G),se(f,G+1),se(f,G+2)),Ke(b,se(f,F),se(f,F+1),se(f,F+2)),Ke(x,se(f,X),se(f,X+1),se(f,X+2)),_i(_,_),_i(b,b),_i(x,x),(w||S||M)&&(Ke(m,se(d,G),se(d,G+1),se(d,G+2)),Ke(y,se(d,F),se(d,F+1),se(d,F+2)),Ke(g,se(d,X),se(d,X+1),se(d,X+2))),w){const we=Fn(_),ie=Fn(b),fe=Fn(x);we===ie&&ie===fe||(j=!0),Em(m,y,g,_,b,x,h,p,v)}else if(S)_i(m,m),_i(y,y),_i(g,g),j=Am(m,y,g,h,p,v);else{const we=Math.atan2(m[2],m[0])/(Math.PI*2)+.5,ie=Math.atan2(y[2],y[0])/(Math.PI*2)+.5,fe=Math.atan2(g[2],g[0])/(Math.PI*2)+.5;Xe(h,we,m[1]),Xe(p,ie,y[1]),Xe(v,fe,g[1]),j=Math.max(we,ie,fe)-Math.min(we,ie,fe)>.5}xn(h,h,E),xn(p,p,E),xn(v,v,E);let Z=1/0,ce=-1/0;if(j)Z=0,ce=255;else{Zo(T,h),Zo(P,h),Qo(P,P,p),Qo(P,P,v),Jo(T,T,p),Jo(T,T,v);const we=Cm(P,T,c,R);for(let ie=0;ie<we;ie++){const fe=L(R[ie],2),oe=Math.pow(2,c-fe),_e=e[fe],ue=(L(R[ie],0)%oe+oe)%oe;let Re=(L(R[ie],1)%oe+oe)%oe;a&&(Re=oe-Re-1);const Ue=(Re*oe+ue)*2;Z=Math.min(Z,_e[Ue]),ce=Math.max(ce,_e[Ue+1])}}u[B/3*2]=Math.max((Math.floor(Z)-4)/255,0),u[B/3*2+1]=Math.min((Math.ceil(ce)+4)/255,1)}return u}const ea=8,jl=1,Pm=1,Oe=1e30,Rm=new Float64Array(3*ea*3),Im=new Float64Array(3*ea*3),Bm=new Uint32Array(3*ea),Lm=new Float64Array(ea-1),Om=new Float64Array(ea-1);function Ja(i,e,t,a){const r=(i-e)*t|0;return r<0?0:r>a-1?a-1:r}function Gn(i,e,t,a,r,n,s,o,l){i[t]=Math.min(i[t],a),i[t+1]=Math.min(i[t+1],r),i[t+2]=Math.min(i[t+2],n),e[t]=Math.max(e[t],s),e[t+1]=Math.max(e[t+1],o),e[t+2]=Math.max(e[t+2],l)}function of(i,e,t=ea){const a=t,r=t===8?Rm:new Float64Array(3*t*3),n=t===8?Im:new Float64Array(3*t*3),s=t===8?Bm:new Uint32Array(3*t),o=t===8?Lm:new Float64Array(t-1),l=t===8?Om:new Float64Array(t-1),c=Math.max(1,e*2-1),u=new Float32Array(c*6),f=new Uint32Array(c),d=new Uint32Array(c),h=new Uint32Array(e);if(e===0)return{nodeCount:0,bounds:u,leftFirst:f,primCount:d,primIndices:h};const p=new Float32Array(e*3);let v=Oe,m=Oe,y=Oe,g=-Oe,_=-Oe,b=-Oe;for(let T=0;T<e;T++){const R=T*6,B=T*3,U=i[R],D=i[R+1],I=i[R+2],z=i[R+3],C=i[R+4],$=i[R+5];p[B]=(U+z)*.5,p[B+1]=(D+C)*.5,p[B+2]=(I+$)*.5,U<v&&(v=U),D<m&&(m=D),I<y&&(y=I),z>g&&(g=z),C>_&&(_=C),$>b&&(b=$),h[T]=T}u[0]=v,u[1]=m,u[2]=y,u[3]=g,u[4]=_,u[5]=b,f[0]=0,d[0]=e;const x=(g-v)*1e-20,w=(_-m)*1e-20,S=(b-y)*1e-20;let M=1;const E=[];let P=0;for(;;){for(;;){const T=P*6,R=u[T],B=u[T+1],U=u[T+2],D=u[T+3]-R,I=u[T+4]-B,z=u[T+5]-U,C=D*I+I*z+z*D;if(C===0)break;const $=f[P],G=d[P];if(G===1)break;const F=D>x?a/D:0,X=I>w?a/I:0,j=z>S?a/z:0;for(let W=0;W<3*a*3;W++)r[W]=Oe,n[W]=-Oe;s.fill(0);for(let W=$,he=$+G;W<he;W++){const xe=h[W],H=xe*3,be=xe*6,et=i[be],Ie=i[be+1],pe=i[be+2],Te=i[be+3],Y=i[be+4],le=i[be+5],Le=Ja(p[H],R,F,a),ze=a+Ja(p[H+1],B,X,a),Fe=2*a+Ja(p[H+2],U,j,a);s[Le]++,s[ze]++,s[Fe]++,Gn(r,n,Le*3,et,Ie,pe,Te,Y,le),Gn(r,n,ze*3,et,Ie,pe,Te,Y,le),Gn(r,n,Fe*3,et,Ie,pe,Te,Y,le)}let Z=Oe,ce=0,we=0;for(let W=0;W<3;W++){if(!((W===0?D:W===1?I:z)>(W===0?x:W===1?w:S)))continue;let H=Oe,be=Oe,et=Oe,Ie=-Oe,pe=-Oe,Te=-Oe,Y=Oe,le=Oe,Le=Oe,ze=-Oe,Fe=-Oe,Se=-Oe,Ge=0,yt=0;for(let We=0;We<a-1;We++){const rt=(W*a+We)*3,bt=(W*a+a-1-We)*3;H=Math.min(H,r[rt]),be=Math.min(be,r[rt+1]),et=Math.min(et,r[rt+2]),Ie=Math.max(Ie,n[rt]),pe=Math.max(pe,n[rt+1]),Te=Math.max(Te,n[rt+2]),Y=Math.min(Y,r[bt]),le=Math.min(le,r[bt+1]),Le=Math.min(Le,r[bt+2]),ze=Math.max(ze,n[bt]),Fe=Math.max(Fe,n[bt+1]),Se=Math.max(Se,n[bt+2]),Ge+=s[W*a+We],yt+=s[W*a+a-1-We];const mt=Ie-H,Wa=pe-be,ci=Te-et,ia=ze-Y,nt=Fe-le,tt=Se-Le;o[We]=Ge===0?Oe:(mt*Wa+Wa*ci+ci*mt)*Ge,l[a-2-We]=yt===0?Oe:(ia*nt+nt*tt+tt*ia)*yt}for(let We=0;We<a-1;We++){const rt=o[We]+l[We];rt<Z&&(Z=rt,ce=W,we=We)}}if(Z=Pm+jl*Z/C,!(Z<G*jl))break;const ie=ce===0?F:ce===1?X:j,fe=ce===0?R:ce===1?B:U;let oe=$+G,_e=$;for(let W=0;W<G;W++){const he=h[_e];Ja(p[he*3+ce],fe,ie,a)<=we?_e++:(h[_e+0]=h[--oe],h[oe]=he)}const ue=_e-$,Re=G-ue;if(ue===0||Re===0)break;const Ue=M;M+=2;const He=Ue*6,de=He+6;for(let W=0;W<3;W++)u[He+W]=u[de+W]=Oe,u[He+3+W]=u[de+3+W]=-Oe;for(let W=0;W<a;W++){const he=(ce*a+W)*3,xe=W<=we?He:de;for(let H=0;H<3;H++)r[he+H]<u[xe+H]&&(u[xe+H]=r[he+H]),n[he+H]>u[xe+3+H]&&(u[xe+3+H]=n[he+H])}f[Ue]=$,d[Ue]=ue,f[Ue+1]=oe,d[Ue+1]=Re,f[P]=Ue,d[P]=0,E.push(Ue+1),P=Ue}if(!E.length)break;P=E.pop()}return{nodeCount:M,bounds:u,leftFirst:f,primCount:d,primIndices:h}}function lf(i){const{nodeCount:e,leftFirst:t,primCount:a}=i,r=new Uint32Array(e),n=new Uint32Array(e);let s=0,o=0,l=0;if(!e)return{order:r,offsets:n,vec4Count:s,maxDepth:o,maxLeafPrimitives:l};const c=[0,1];let u=0;for(;c.length;){const f=c.pop(),d=c.pop();r[u++]=d,n[d]=s,f>o&&(o=f);const h=a[d];s+=2+h,h?h>l&&(l=h):c.push(t[d]+1,f+1,t[d],f+1)}return{order:r,offsets:n,vec4Count:s,maxDepth:o,maxLeafPrimitives:l}}function Dm(i,e){const t=Math.fround(i),a=Math.fround(e),r=Math.max(0,Math.min(255,Math.floor(Math.fround(t*255)))),n=Math.abs(Math.fround(a-t))<Math.fround(1e-6)?r:Math.max(0,Math.min(255,Math.ceil(Math.fround(a*255))));return r<<8|n}const Be=10,Ba=Be*4,Um=30,zm=1073741823,km={bvh2:0,bvh4:1,"bvh-gpu":2,cwbvh:3};function Nm(i,e){if(!Number.isSafeInteger(i)||i<0||i>zm)throw new Error(`BLAS offset ${i} exceeds the packed 30-bit range`);return i|km[e]<<Um|0}function $m(i,e,t){return uu(i.min,e.min,t.min),cu(i.max,e.max,t.max),i}const Fm=64,Tr=64;function Wn(i,e){return{tlas:Math.min(Tr,Math.max(1,i.maxDepth)),blas:Math.min(Tr,e.reduce((t,a)=>Math.max(t,a.bvh.maxDepth),1))}}function Sx(i){const e=i.map(n=>new Float32Array(n.bvh.buffer)),t=e.reduce((n,s)=>n+s.length,0),a=new Float32Array(t);let r=0;for(let n=0;n<i.length;n++)a.set(e[n],r),r+=e[n].length;return a.buffer}function cf(i,e){const t=Math.min(Math.floor(i*255),255),a=Math.abs(e-i)<1e-6?t:Math.min(Math.ceil(e*255),255);return(t<<8)+a}function uf(i,e,t,a,r,n,s,o,l,c,u){let f=1/0,d=1/0,h=1/0,p=-1/0,v=-1/0,m=-1/0;for(let y=0;y<3;y++){const g=y===0?r:y===1?n:s,_=g*e,b=i[_],x=i[_+1],w=i[_+2];if(t){const S=g*a;let M=t[S],E=t[S+1],P=t[S+2];const T=Math.sqrt(M*M+E*E+P*P);T>0&&(M/=T,E/=T,P/=T);for(let R=0;R<2;R++){const B=R===0?o:l,U=b+M*B,D=x+E*B,I=w+P*B;f=Math.min(f,U),d=Math.min(d,D),h=Math.min(h,I),p=Math.max(p,U),v=Math.max(v,D),m=Math.max(m,I)}}else f=Math.min(f,b),d=Math.min(d,x),h=Math.min(h,w),p=Math.max(p,b),v=Math.max(v,x),m=Math.max(m,w)}return c[u]=f,c[u+1]=d,c[u+2]=h,c[u+3]=p,c[u+4]=v,c[u+5]=m,isFinite(f)&&isFinite(d)&&isFinite(h)&&isFinite(p)&&isFinite(v)&&isFinite(m)}function bs(i){return{builder:"builtin",buildSurfaceArea:i?void 0:0,maxDepth:0,maxLeafPrimitives:0,buffer:new ArrayBuffer(0),layout:"bvh2",instancesBuffer:i?new ArrayBuffer(0):void 0}}function bo(i,e=0,t){const a=i.position,r=i.indices;if(!a||!r||!a.array.length)return bs(!1);const n=Gs(r.array),s=a.array,o=a.itemSize,l=t?i.normal:void 0,c=l?.array,u=l?.itemSize??0,f=Math.floor(Ht(n)/3),d=new Float32Array(f*6),h=new Uint32Array(f);let p=0;for(let U=0;U<f;U++){let D=0,I=0;c&&(D=t[U*2]*e,I=t[U*2+1]*e,(isNaN(D)||isNaN(I))&&(D=0,I=e)),uf(s,o,c,u,se(n,U*3),se(n,U*3+1),se(n,U*3+2),D,I,d,p*6)&&(h[p++]=U)}if(!p)return bs(!1);const v=of(d,p),{order:m,offsets:y,vec4Count:g,maxDepth:_,maxLeafPrimitives:b}=lf(v),{bounds:x,leftFirst:w,primCount:S,primIndices:M}=v,E=new ArrayBuffer(g*16),P=new Float32Array(E),T=new Int32Array(E);let R=0;const B=[];for(let U=0;U<m.length;U++){const D=m[U],I=y[D]*4,z=D*6;P[I]=x[z],P[I+1]=x[z+1],P[I+2]=x[z+2],P[I+4]=x[z+3],P[I+5]=x[z+4],P[I+6]=x[z+5];const C=x[z+3]-x[z],$=x[z+4]-x[z+1],G=x[z+5]-x[z+2];R+=2*(C*G+C*$+G*$);const F=S[D];if(!F){T[I+3]=y[w[D]+1];continue}T[I+3]=-F;for(let X=0;X<F;X++){const j=h[M[w[D]+X]],Z=I+8+X*4;t&&B.push(Z/4,j),T[Z]=se(n,j*3),T[Z+1]=se(n,j*3+1),T[Z+2]=se(n,j*3+2),T[Z+3]=t?cf(t[j*2],t[j*2+1]):0}}return{builder:"builtin",triangleIds:t?new Uint32Array(B):void 0,buildSurfaceArea:R,maxDepth:_,maxLeafPrimitives:b,buffer:E,layout:"bvh2"}}function ff(i){let e=0,t=0;const a={blasOffsets:[],vertexOffsets:[],layouts:[]};return i.forEach(r=>{a.blasOffsets.push(e),a.vertexOffsets.push(t),a.layouts.push(r.bvh.layout??"bvh2"),e+=r.bvh.buffer.byteLength/16,t+=r.verticesCount}),a}function hr(i,e,t){const{min:a,max:r}=i.bounds;let n=0,s=0,o=0;const l=i.displacementScale;if(l){const c=i.transform;n=Math.max(0,l*Math.hypot(L(c,0),L(c,1),L(c,2))),s=Math.max(0,l*Math.hypot(L(c,4),L(c,5),L(c,6))),o=Math.max(0,l*Math.hypot(L(c,8),L(c,9),L(c,10)))}e[t]=L(a,0)-n,e[t+1]=L(a,1)-s,e[t+2]=L(a,2)-o,e[t+3]=L(r,0)+n,e[t+4]=L(r,1)+s,e[t+5]=L(r,2)+o}function hf(i,e,t){const a=t.color;i[e]=a?a[0]:1,i[e+1]=a?a[1]:1,i[e+2]=a?a[2]:1}function xs(i,e,t,a,r,n=new Float64Array(16)){const s=t*Ba;i[s]=Nm(r.blasOffsets[a.blasIndex],r.layouts[a.blasIndex]),i[s+1]=r.vertexOffsets[a.blasIndex],i[s+2]=a.materialsIndices[0]||0,e[s+3]=a.displacementScale||0,hf(e,s+36,a),e[s+39]=0;const o=bi(n,a.transform);for(let l=0;l<16;l++)e[s+4+l]=o[l],e[s+20+l]=L(a.transform,l)}function Gm(i,e,t=8,a=!1){if(!Yt(i))return bs(!0);const r=ff(e),n=new Float32Array(Yt(i)*6);for(let S=0;S<Yt(i);S++)hr(wi(i,S),n,S*6);const s=of(n,Yt(i),t),{order:o,offsets:l,vec4Count:c,maxDepth:u,maxLeafPrimitives:f}=lf(s),{bounds:d,leftFirst:h,primCount:p,primIndices:v}=s,m=new ArrayBuffer((c+(a?Yt(i)*2:0))*16),y=new Float32Array(m),g=new Int32Array(m),_=new ArrayBuffer(Yt(i)*Ba*4),b=new Int32Array(_),x=new Float32Array(_);let w=0;for(let S=0;S<o.length;S++){const M=o[S],E=l[M]*4,P=M*6;y[E]=d[P],y[E+1]=d[P+1],y[E+2]=d[P+2],y[E+4]=d[P+3],y[E+5]=d[P+4],y[E+6]=d[P+5];const T=p[M];if(!T){g[E+3]=l[h[M]+1];continue}g[E+3]=-T;for(let R=0;R<T;R++){const B=v[h[M]+R],U=wi(i,B),D=E+8+R*4;if(g[D]=w,g[D+1]=r.blasOffsets[U.blasIndex],g[D+2]=B,a){const I=c+w*2;g[D+3]=I,y.set(n.subarray(B*6,B*6+3),I*4),y.set(n.subarray(B*6+3,B*6+6),I*4+4)}xs(b,x,w,U,r),w++}}return{builder:"builtin",maxDepth:u,maxLeafPrimitives:f,buffer:m,layout:"bvh2",instancesBuffer:_}}function jn(i,e){return Gm(i,e,Fm,!0)}const Hl=new WeakMap;function xo(i,e){const t=Hl.get(i);if(t)return t;const a={parent:new Map,depth:new Map,leavesBySource:new Map,instancesByLeaf:new Map},r=(n,s,o)=>{a.depth.set(n,o),s!=null&&a.parent.set(n,s);const l=n*4,c=e[l+3];if(c>=0){r(n+2,n,o+1),r(c,n,o+1);return}const u=[];for(let f=0;f<-c;f++){const d=l+8+f*4,h=e[d],p=e[d+2];u.push({source:p,target:h});const v=a.leavesBySource.get(p)??new Set;v.add(n),a.leavesBySource.set(p,v)}a.instancesByLeaf.set(n,u)};return r(0,void 0,0),Hl.set(i,a),a}function Wm(i){const e=new Map;if(!i.buffer.byteLength)return e;const t=xo(i,new Int32Array(i.buffer));for(const a of t.instancesByLeaf.values())for(const{source:r,target:n}of a)e.set(r,n);return e}function Ss(i){const e=i.filter(({size:a})=>a>0).sort((a,r)=>a.offset-r.offset),t=[];for(const a of e){const r=t[t.length-1];r&&a.offset<=r.offset+r.size?r.size=Math.max(r.size,a.offset+a.size-r.offset):t.push({offset:a.offset,size:a.size})}return t}function Vl(i,e,t,a,r=!1){if(!i.instancesBuffer||!i.buffer.byteLength)return{tlasRanges:[],instanceRanges:[]};const n=new Float32Array(i.buffer),s=new Int32Array(i.buffer),o=new Float32Array(i.instancesBuffer),l=new Int32Array(i.instancesBuffer),c=ff(t),u=new Float32Array(6),f=new Float64Array(16),d=r&&!!a&&a.size>Math.max(64,Yt(e)/8);function h(E,P){xs(l,o,E,wi(e,P),c,f)}function p(E,P){hr(P,u,0),De(E.min,0,Math.min(L(E.min,0),u[0])),De(E.min,1,Math.min(L(E.min,1),u[1])),De(E.min,2,Math.min(L(E.min,2),u[2])),De(E.max,0,Math.max(L(E.max,0),u[3])),De(E.max,1,Math.max(L(E.max,1),u[4])),De(E.max,2,Math.max(L(E.max,2),u[5]))}const v=[];function m(E,P){const T=s[E+3];T&&(hr(P,u,0),n.set(u.subarray(0,3),T*4),n.set(u.subarray(3,6),T*4+4),a&&!d&&v.push({offset:T*16,size:32}))}function y(E,P){const T=E*4;n[T]=L(P.min,0),n[T+1]=L(P.min,1),n[T+2]=L(P.min,2),n[T+4]=L(P.max,0),n[T+5]=L(P.max,1),n[T+6]=L(P.max,2)}function g(E){const P=E*4,T=new Ea;return Ke(T.min,n[P],n[P+1],n[P+2]),Ke(T.max,n[P+4],n[P+5],n[P+6]),T}function _(E){const P=E*4,T=s[P+3];if(T>=0){_(E+2),_(T);const C=P+8,$=T*4;for(let G=0;G<3;G++)n[P+G]=Math.min(n[C+G],n[$+G]),n[P+4+G]=Math.max(n[C+4+G],n[$+4+G]);return}let R=1/0,B=1/0,U=1/0,D=-1/0,I=-1/0,z=-1/0;for(let C=0;C<-T;C++){const $=P+8+C*4,G=s[$+2],F=wi(e,G);F&&(hr(F,u,0),R=Math.min(R,u[0]),B=Math.min(B,u[1]),U=Math.min(U,u[2]),D=Math.max(D,u[3]),I=Math.max(I,u[4]),z=Math.max(z,u[5]),(!a||a.has(G))&&(m($,F),xs(l,o,s[$],F,c,f)))}n[P]=R,n[P+1]=B,n[P+2]=U,n[P+4]=D,n[P+5]=I,n[P+6]=z}if(!a||d)return _(0),{tlasRanges:[{offset:0,size:i.buffer.byteLength}],instanceRanges:[{offset:0,size:i.instancesBuffer.byteLength}]};const b=xo(i,s),x=new Set,w=[];for(const E of a){const P=b.leavesBySource.get(E);if(P){P.forEach(T=>x.add(T));for(const T of P)for(const R of b.instancesByLeaf.get(T)??[])R.source===E&&(h(R.target,E),w.push({offset:R.target*Ba*4,size:Ba*4}))}}const S=new Set;for(const E of x){const P=new Ea,T=b.instancesByLeaf.get(E)??[];for(let B=0;B<T.length;B++){const{source:U}=T[B],D=wi(e,U);D&&(p(P,D),a.has(U)&&m(E*4+8+B*4,D))}y(E,P),S.add(E);let R=b.parent.get(E);for(;R!=null;)S.add(R),R=b.parent.get(R)}const M=[...S].filter(E=>s[E*4+3]>=0).sort((E,P)=>(b.depth.get(P)??0)-(b.depth.get(E)??0));for(const E of M){const P=s[E*4+3],T=new Ea;$m(T,g(E+2),g(P)),y(E,T)}return{tlasRanges:Ss([...v,...[...S].map(E=>({offset:E*16,size:32}))]),instanceRanges:Ss(w)}}const jm=2,ql=new WeakMap;function Hm(i){const e=ql.get(i);if(e)return e;const t=new Int32Array(i),a=new Int32Array(t.length/4),r=[],n=[],s=[0];for(;s.length;){const l=s.pop();n.push(l);const c=l*4,u=t[c+3];if(u>=0){s.push(u,l+2);continue}a[l]=r.length;const f=r.length;r.push(0);for(let d=0;d<-u;d++)for(let h=0;h<3;h++){const p=t[c+8+d*4+h];let v=!1;for(let m=f+1;m<r.length;m++)if(r[m]===p){v=!0;break}v||r.push(p)}r[f]=r.length-f-1}const o={offsets:a,vertices:new Uint32Array(r),postorder:new Int32Array(n.reverse())};return ql.set(i,o),o}function df(i,e,t){if((i.layout??"bvh2")!=="bvh2"||!i.buffer.byteLength)return!1;const{offsets:a,vertices:r,postorder:n}=Hm(i.buffer),s=new Float32Array(i.buffer),o=new Int32Array(i.buffer),l=e.position.array,c=e.position.itemSize,u=new Int32Array(t?s.length/4:0).fill(-1),f=new Float32Array(6);if(t){const h=i.triangleIds;if(!(h instanceof Uint32Array))return!1;for(let p=0;p<h.length;p+=2){const v=Number(h[p]);u[v]=h[p+1]}}if(i.buildSurfaceArea==null){let h=0;for(const p of n){const v=p*4,m=s[v+4]-s[v],y=s[v+5]-s[v+1],g=s[v+6]-s[v+2];h+=2*(m*g+m*y+g*y)}i.buildSurfaceArea=h}let d=0;for(let h=0;h<n.length;h++){const p=n[h],v=p*4,m=o[v+3];let y=1/0,g=1/0,_=1/0,b=-1/0,x=-1/0,w=-1/0;if(m>=0){const P=v+8,T=m*4;y=Math.min(s[P],s[T]),g=Math.min(s[P+1],s[T+1]),_=Math.min(s[P+2],s[T+2]),b=Math.max(s[P+4],s[T+4]),x=Math.max(s[P+5],s[T+5]),w=Math.max(s[P+6],s[T+6])}else if(t)for(let P=0;P<-m;P++){const T=v+8+P*4,R=o[T],B=o[T+1],U=o[T+2],D=u[T/4];if(D<0)return!1;const I=t.ranges[D*2],z=t.ranges[D*2+1];if(!uf(l,c,t.normal,3,R,B,U,I*t.scale,z*t.scale,f,0))return!1;o[T+3]=i.builder==="tinybvh"?Dm(I,z):cf(I,z),y=Math.min(y,f[0]),g=Math.min(g,f[1]),_=Math.min(_,f[2]),b=Math.max(b,f[3]),x=Math.max(x,f[4]),w=Math.max(w,f[5])}else{const P=a[p],T=P+1+r[P];for(let R=P+1;R<T;R++){const B=r[R]*c,U=l[B],D=l[B+1],I=l[B+2];!isFinite(U)||!isFinite(D)||!isFinite(I)||(y=Math.min(y,U),g=Math.min(g,D),_=Math.min(_,I),b=Math.max(b,U),x=Math.max(x,D),w=Math.max(w,I))}}const S=b-y,M=x-g,E=w-_;d+=2*(S*E+S*M+E*M),s[v]=y,s[v+1]=g,s[v+2]=_,s[v+4]=b,s[v+5]=x,s[v+6]=w}return!e.dynamic||!(d>i.buildSurfaceArea*jm)}function Vm(i,e,t){if(!i.instancesBuffer||!i.buffer.byteLength||!t.size)return[];const a=xo(i,new Int32Array(i.buffer)),r=new Float32Array(i.instancesBuffer),n=[];for(const s of t){const o=a.leavesBySource.get(s);if(o)for(const l of o)for(const c of a.instancesByLeaf.get(l)??[]){if(c.source!==s)continue;const u=c.target*Ba+36;hf(r,u,wi(e,s)),n.push({offset:u*4,size:16})}}return Ss(n)}function Pr(i){return i.materials[0]}function Qr(i){return Pr(i).displacementMap}function Fa(i){return i.materials[0].displacementScale}const Ms=new WeakMap;let qm=1;const Yl=new WeakMap;function Xl(i){let e=Yl.get(i);return e==null&&(e=qm++,Yl.set(i,e)),e}function en(i){const e=i.image;return[Xl(i.source??i),Xl(e),i.version,e.width,e.height].join("|")}const la=new Map;function tn(i){const e=i.geometry,t=Pr(i),a=t?.displacementMap;if(!t)return;const r=Fa(i);if(a&&(r!==0||t.displacementBias!==0))return["displacement",e.version,en(a),+a.flipY,a.uvScale.join(","),a.uvOffset.join(","),a.uvChannel,a.wrapS,a.wrapT,a.colorSpace,r,t.displacementBias,t.displacementUvProjectionScale,t.displacementUvProjection].join("|")}function Ym(i){const e=tn(i);if(e==null)return i.geometry;const t=Ms.get(i.geometry)?.get(e);if(!t){const a=new Qt(i.geometry);return a.dynamic=i.geometry.dynamic,a.version=i.geometry.version,Xm(i,a)}return t}function Xm(i,e){const t=tn(i);if(t==null)return i.geometry;let a=Ms.get(i.geometry);return a||(a=new Map,Ms.set(i.geometry,a)),a.size>=4&&!a.has(t)&&a.clear(),a.set(t,e),e}function La(i){return Ym(i)??i.geometry}function Km(i,e){const t=e.width;let a,r,n;if(Vt(e))a=e.data,r=Math.max(1,Math.floor(e.data.length/(e.width*e.height))),n=e.data instanceof Uint8Array||e.data instanceof Uint8ClampedArray?o=>o:o=>Math.round(Math.min(Math.max(o,0),1)*255);else{const s=li(),o=s.getContext("2d");if(!o)throw new Error("The displacement texture is not CPU-readable.");if(s.width=t,s.height=t,Na(e))throw new Error("ProceduralSky is only supported as an environment or background.");o.drawImage(e,0,0,t,t),a=o.getImageData(0,0,t,t).data,r=4,n=l=>l}return wm(t,r,s=>n(a[s]))}function Zm(i,e,t){const a=i.indexArray,r=i.uv?.array,n=t.displacementUvProjection;if(!e)return;if(!r&&n==="none")throw new Error("UV displacement requires texture coordinates; use triplanar, spherical, or cylindrical projection for a UV-less mesh.");const s=e.image,o=e.flipY;if(!s.width||!s.height)return;const l=a.length/3,c=sf(l);if(c)return c;const u=en(e);let f=la.get(u);return f||(f=Km(i,s),la.size>=4&&la.delete(la.keys().next().value),la.set(u,f)),Tm(i,f,s.width,o,t)}const Kl=new WeakSet;function Jm(i){for(const{geometry:e,materials:t}of i)!e.tangent&&!Kl.has(e)&&t.some(a=>a.anisotropyMap||a.specularAnisotropyRotation!==0||a.coatAnisotropyRotation!==0||a.specularAnisotropyModel==="gltf"&&a.specularAnisotropy>0)&&(console.warn("MuTracer: anisotropy direction has no vertex tangent; deriving a frame from the selected UV set with a stable fallback for degenerate UVs."),Kl.add(e)),e.position?.array.length&&(e.normal||nf(e),!e.tangent&&e.uv&&t.some(Zr)&&gu(e))}function pf(i,e=!0){const t=e?La(i):i.geometry;return t.normal||nf(t),!t.tangent&&t.uv&&i.materials.some(Zr)&&gu(t),t}function mf(i){const e=pf(i),t=Qr(i),a=t?Fa(i):0,r=a!==0?Zm(e,t,Pr(i)):void 0,n=t?Pr(i).displacementBias:0;return{geometry:Mm(e,n),displacementScale:a,trianglesDisplacement:r}}function ws(i,e){return!!i.geometry.position?.array.length&&!i.geometry.dynamic&&(!je(La(i))||!!e&&!im(La(i),e))}function Qm(i,e){const t=Qr(i);return{geometry:i.geometry,version:i.geometry.version,cacheKey:tn(i),bvh:je(e),displacementMap:t,displacementScale:Fa(i),displacementTextureKey:t?en(t):void 0}}function Hn(i,e,t){return i.geometry===t.geometry&&i.geometry.version===t.version&&tn(i)===t.cacheKey&&je(e)===t.bvh&&Qr(i)===t.displacementMap&&Fa(i)===t.displacementScale&&(!t.displacementMap||en(t.displacementMap)===t.displacementTextureKey)}function eg(i,e=!0){const t=pf(i,e),a=e&&Qr(i)?Fa(i):0;if(t.dynamic&&je(t)?.builder!=="builtin"&&ei(t,void 0),!je(t)){const r=e?mf(i):{geometry:t,displacementScale:a,trianglesDisplacement:void 0};ei(t,bo(r.geometry,r.displacementScale,r.trianglesDisplacement))}return{geometry:t,displacementScale:a}}function tg(i,e={}){const t=xm(i,a=>eg(a,e.displacement!==!1),Jr,!0,e.mergeAttributes!==!1);return Qu(t.instances,t.instanceBindings),t}function ig(i,e,t){const a=new Set;for(let r=0;r<i.length;r++){const n=i[r].mesh;if(!e.has(n))continue;if(Array.isArray(t)){a.add(r);continue}const s=t.bindingSlots[r]??[],o=s.length===Zt(n)?sm(t,n):void 0;if(o)for(const{start:l,end:c}of o)for(let u=l;u<Math.min(c,s.length);u++)a.add(s[u]);else for(const l of s)a.add(l)}return a}function Zl(i,e,t){const a=Cr(i,e,t);return Qu(a,i),a}function ag(i,e,t){const a=new Set;if(Array.isArray(e))return a;let r=0,n=0;for(const{mesh:s}of i){const o=Zt(s),l=r+o;for(;n<e.length&&e.sourceIndices[n]<l;){if(t.has(s)){const c=e.sourceIndices[n]-r,u=s instanceof Mt?s.colors:void 0;for(let f=0;f<3;f++)e.colors[n*3+f]=u?.[c*3+f]??1;a.add(n)}n++}r=l}return a}async function rg(i,e){const t={geometryCount:0,bvhTimeMs:0,failedMeshes:[],workerUnavailable:!1,tinyBvhUnavailable:!1},a=new Map;for(const f of i){if(!f.geometry.position?.array.length||f.geometry.dynamic)continue;const d=La(f);if(!(a.has(d)||!ws(f,e.config??e)&&!e.rebuild))try{a.set(d,{mesh:f,snapshot:Qm(f,d)})}catch{t.failedMeshes.push(f)}}const r=e.useWorker?e.workerPool??new eo(1):void 0;async function n(f,d,h){const{geometry:p,displacementScale:v,trianglesDisplacement:m}=f;let y;if(h)y=await Mp(p,v,m,d,d==="tinybvh"?e.layout:"bvh2",e.spatialSplits,r);else if(d==="tinybvh"){const{buildTinyBvh:g}=await Bt(async()=>{const{buildTinyBvh:_}=await import("./TinyBvhBuilder-39mcJOJR.js");return{buildTinyBvh:_}},__vite__mapDeps([3,4,1]),import.meta.url);y=await g(p,v,m,e.layout,e.spatialSplits)}else{const g=performance.now();y={...bo(p,v,m),bvhTimeMs:performance.now()-g}}if(d==="tinybvh"&&(y.builder!=="tinybvh"||!y.buffer.byteLength))throw new Error("TinyBVH did not build every scene geometry.");return t.bvhTimeMs+=y.bvhTimeMs??0,y}async function s(f){let d=e.builder,h=e.useWorker&&!t.workerUnavailable;for(;;){if(e.isCancelled?.())throw new wa;try{return await n(f,d,h)}catch(p){if(p instanceof wa)throw p;if(p instanceof xi&&h)t.workerUnavailable=!0,h=!1;else if(d==="tinybvh")t.tinyBvhUnavailable=!0,d="builtin",h=e.useWorker&&!t.workerUnavailable;else throw p}}}let o=0;const l=[...a].sort(([f],[d])=>(d.indices?.array.length??0)-(f.indices?.array.length??0));let c=0;async function u(){for(;c<l.length&&!e.isCancelled?.();){const[f,{mesh:d,snapshot:h}]=l[c++];try{if(!Hn(d,f,h))continue;const p=mf(d),v=e.config??e,m=e.cache?await e.cache.load(p,v).catch(()=>{}):void 0;if(e.isCancelled?.()||!Hn(d,f,h))continue;const y=m??await s(p);!e.isCancelled?.()&&Hn(d,f,h)&&(ei(f,y,v),t.geometryCount++,m||await e.cache?.store(p,v,y).catch(()=>{}))}catch(p){p instanceof wa||t.failedMeshes.push(d)}finally{if(!e.isCancelled?.())try{e.onProgress?.(++o/a.size)}catch{}}}}try{await Promise.allSettled(Array.from({length:Math.min(r?.size??1,a.size)},u))}finally{e.workerPool||r?.dispose()}return t}const va=7,gf=va**2;function As(i,e){if(![i.x,i.y,i.size,e].every(Number.isFinite)||i.x<0||i.x>1||i.y<0||i.y>1||i.size<0||e<=0)throw new RangeError("Depth sampling requires a viewport center in 0..1, a non-negative size and a positive aspect.");return new Float32Array([i.x,1-i.y,i.size/e,i.size])}function ng(i){const e=new Float32Array(gf);for(let t=0;t<e.length;t++)e[t]=i[t*4];return e}const Oa=16,sg=48;function og(i,e){if(!i||![e.width,e.height,i.x,i.y,i.width,i.height].every(Number.isSafeInteger)||i.x<0||i.y<0||i.width<1||i.height<1||i.x+i.width>e.width||i.y+i.height>e.height)throw new RangeError("region must be an integer rectangle inside the fixed render dimensions.");return Object.freeze({x:i.x,y:i.y,width:i.width,height:i.height})}function lg(i,e,t,a){const r=a==="webgpu"?Oa:1,n=a==="webgpu"?sg:1,s=m=>Math.ceil(m/r)*r,o=m=>Math.floor(m/n)*n,l=s(i.width),c=s(i.height),u=e.x+Math.floor((l-i.width)/2),f=e.y+Math.floor((c-i.height)/2),d=Math.max(0,o(u-t)),h=Math.max(0,o(f-t)),p=Math.min(l,s(u+e.width+t))-d,v=Math.min(c,s(f+e.height+t))-h;return{x:d,y:c-h-v,width:p,height:v,fullWidth:l,fullHeight:c,crop:{x:u-d,y:f-h,width:e.width,height:e.height}}}function vf(i,e){const t=i.getProjectionMatrix(e.fullWidth/e.fullHeight),a=e.fullWidth/e.width,r=e.fullHeight/e.height,n=a-1-2*e.x/e.width,s=r-1-2*e.y/e.height;for(let o=0;o<16;o+=4)t[o]=a*t[o]+n*t[o+3],t[o+1]=r*t[o+1]+s*t[o+3];return t}const cg=`
fn oidnRadiancePeak(rgb:vec3f)->f32{
return max(max(rgb.r,rgb.g),rgb.b);
}
fn oidnHighlightLimit(rgb:vec3f,Bz:f32)->vec3f{
let limit=max(8.0,16.0*Bz);
return rgb*min(1.0,limit/max(oidnRadiancePeak(rgb),1e-8));
}
`,ug=[.5,2],Qa={agx:0,aces:1,cineon:2,reinhard:3,linear:4},mi=[[.7,1.15],[.8,1.1],[.9,1.05],[1,1],[1.2,1],[1.4,.95],[1.57,.9]];function fg(i){if(i<=mi[0][0])return mi[0][1];for(let e=1;e<mi.length;e++){const[t,a]=mi[e];if(i<=t){const[r,n]=mi[e-1];return n+(a-n)*((i-r)/(t-r))}}return mi[mi.length-1][1]}function Jl(i={}){const e=i.toneMapping??"agx",t=Object.hasOwn(Qa,e)?Qa[e]:Qa.agx,[a,r]=ug,n=i.agxContrast??1,s=t===Qa.agx&&Number.isFinite(n)?Math.min(r,Math.max(a,n)):1;return{toneMappingMode:t,agxParams:[s,fg(s)],exposure:i.exposure??1,contrast:i.contrast??1,saturation:i.saturation??1,temperature:i.temperature??0,tint:i.tint??0,vignette:i.vignette??0}}function hg(i,e){return i.toneMappingMode===e.toneMappingMode&&i.agxParams[0]===e.agxParams[0]&&i.exposure===e.exposure&&i.contrast===e.contrast&&i.saturation===e.saturation&&i.temperature===e.temperature&&i.tint===e.tint&&i.vignette===e.vignette}const _f=.18,Es=10,yf=6.5,bf=2.4,dg=15,xf=2.4/(Es+yf),Ql=.08,pg=.4,ec=1e-14,Vn=_f**(1/bf);function tc(i,e){return e**-1.5-(i*xf)**-1.5}function mg(i){const e=i==="wgsl",t=e?"vec3f":"vec3",a=e?"mat3x3f":"mat3",r=e?"let":t,n=e?"let":"float";return`${e?"fn agxToneMapping(inputColor: vec3f) -> vec3f":"vec3 agxToneMapping(vec3 inputColor)"} {
  // Linear Rec.709 to inset Rec.2020. Grade in stops relative to middle gray.
  ${r} inset = ${a}(
    ${t}(0.54481474, 0.14041692, 0.08881043),
    ${t}(0.37378741, 0.75413757, 0.17887179),
    ${t}(0.08139784, 0.10544543, 0.73231777)
  ) * inputColor;
  ${r} stops = log2(clamp(inset / ${_f}, ${t}(${2**-Es}), ${t}(${2**dg})));
  ${r} neutral = ${t}(dot(stops, ${t}(0.2126, 0.7152, 0.0722)));
  ${r} graded = exp2(mix(neutral, stops, agxParams.y) * agxParams.x);

  // Contrast can push a Rec.2020 channel below zero. The inset preserves
  // white, so the neutral offset and luminance scale apply directly to graded.
  ${r} wide = ${a}(
    ${t}(1.19744108, -0.19647463, -0.14655742),
    ${t}(-0.14426151, 1.35409513, -0.10828406),
    ${t}(-0.05317956, -0.15762051, 1.25484148)
  ) * graded;
  ${n} lift = max(0.0, -min(wide.r, min(wide.g, wide.b)));
  ${n} luminance = dot(graded, ${t}(0.18082768, 0.75734235, 0.06182997));
  ${r} color = (graded + ${t}(lift)) * ((luminance + 0.5 * lift) / (luminance + lift));

  // Both sides of the sigmoid share the tangent at middle gray.
  ${r} t = log2(color) * ${xf};
  ${r} k = mix(${t}(${tc(Es,Vn)}), ${t}(${tc(yf,1-Vn)}), step(${t}(0.0), t));
  ${r} denominator = pow(${t}(1.0) + k * abs(t) * sqrt(abs(t)), ${t}(2.0 / 3.0));
  ${r} formed = pow(max(${t}(${Vn}) + t / denominator, ${t}(0.0)), ${t}(${bf}));

  // A monotone curve preserves channel order. Remapping the input to the
  // new range mixes hue within that same HSV sector without converting to HSV.
  ${n} low = min(graded.r, min(graded.g, graded.b));
  ${n} span = max(graded.r, max(graded.g, graded.b)) - low;
  ${n} black = min(formed.r, min(formed.g, formed.b));
  ${n} rangeOut = max(formed.r, max(formed.g, formed.b)) - black;
  ${r} originalHue = ${t}(black) + (graded - ${t}(low)) * (rangeOut / max(span, ${ec}));

  // Combined outset and Rec.2020 to Rec.709, then compensate negative RGB.
  ${r} rgb = ${a}(
    ${t}(1.96489400, -0.29930907, -0.16435643),
    ${t}(-0.85600789, 1.32639187, -0.23820740),
    ${t}(-0.10888611, -0.02708280, 1.40256383)
  ) * mix(originalHue, formed, ${pg});
  ${n} offset = max(0.0, -min(rgb.r, min(rgb.g, rgb.b)));
  // Fade the opponent-luminance correction toward white.
  ${n} y = max(0.0, dot(rgb, ${t}(0.21035243, 0.64979105, 0.13985651)));
  ${n} raised = y + offset;
  ${n} before = y + raised * (1.0 - pow(min(y, 1.0), ${Ql}));
  ${n} after = raised * (2.0 - pow(min(raised, 1.0), ${Ql}));
  return clamp((rgb + ${t}(offset)) * (before / max(after, ${ec})), ${t}(0.0), ${t}(1.0));
}`}const Sf=`
fn linearToSrgb(color:vec3f)->vec3f{
let linear=max(color,vec3f(0.0));
let low=linear*12.92;
let high=1.055*pow(linear,vec3f(1.0/2.4))-0.055;
return select(high,low,linear<=vec3f(0.0031308));
}
`,gg=`
fn lW(color:vec3f)->vec3f{
return clamp(color,vec3f(0.0),vec3f(1.0));
}
fn kl(color:vec3f)->vec3f{
return clamp(color/(vec3f(1.0)+color),vec3f(0.0),vec3f(1.0));
}
fn lF(inputColor:vec3f)->vec3f{
let color=max(vec3f(0.0),inputColor-0.004);
return pow((color*(6.2*color+0.5))/
(color*(6.2*color+1.7)+0.06),vec3f(2.2));
}
fn tf(value:vec3f)->vec3f{
let jY=value*(value+0.0245786)-0.000090537;
let denominator=value*(0.983729*value+0.4329510)+0.238081;
return jY/denominator;
}
fn oD(inputColor:vec3f)->vec3f{
let uw=mat3x3f(
vec3f(0.59719,0.07600,0.02840),
vec3f(0.35458,0.90834,0.13383),
vec3f(0.04823,0.01566,0.83777)
);
let outputMatrix=mat3x3f(
vec3f(1.60475,-0.10208,-0.00327),
vec3f(-0.53108,1.10813,-0.07276),
vec3f(-0.07367,-0.00605,1.07602)
);
let color=uw*(inputColor/0.6);
return clamp(outputMatrix*tf(color),vec3f(0.0),vec3f(1.0));
}
${mg("wgsl")}
fn bK(color:vec3f)->vec3f{
let toneMappingMode=i32(toneMappingParams.x);
if(toneMappingMode==1){return oD(color);}
if(toneMappingMode==2){return lF(color);}
if(toneMappingMode==3){return kl(color);}
if(toneMappingMode==4){return lW(color);}
return agxToneMapping(color);
}
${Sf}
fn fR(inputColor:vec3f)->vec3f{
let contrast=colorGradingParams.x;
let saturation=colorGradingParams.y;
let temperature=colorGradingParams.z;
let tint=colorGradingParams.w;
let BV=vec3f(
1.0+temperature*0.16+tint*0.04,
1.0-tint*0.12,
1.0-temperature*0.16+tint*0.04
);
var color=max(inputColor*BV,vec3f(0.0));
color=max((color-0.18)*contrast+0.18,vec3f(0.0));
let luminance=dot(color,vec3f(0.2126,0.7152,0.0722));
return max(mix(vec3f(luminance),color,saturation),vec3f(0.0));
}
`;function Mf(i="srgb",e=!1,{temporalCoverage:t=!1,toneLayout:a="separate"}={}){return`
${a==="packed"?`let exposure=toneMappingParams.z;
let hdrOutputEnabled=toneMappingParams.w;
`:""}var finalColor=load_colorTex(uv,0);
var kT=vec4(0.0);
if(bloomIntensity>0.0){
kT=load_bloomTex(uv,0)*bloomIntensity;
finalColor=vec4f(finalColor.rgb+kT.rgb,finalColor.a);
}

var gradedColor=fR(finalColor.rgb*exposure);
let kc=smoothstep(0.2,0.72,distance(${e?"select(vec2f(uv) / vec2f(colorTexRegion()), (vec2f(uv) + rasterWindow.xy) / max(rasterWindow.zw, vec2f(1.0)), rasterWindow.z > 0.0)":"vec2f(uv) / vec2f(colorTexRegion())"},vec2f(0.5)));
gradedColor*=1.0-toneMappingParams.y*kc;
let hv=hdrOutputEnabled>0.5;
if(!hv){
gradedColor=bK(gradedColor);
}
let pT=select(
${i==="srgb"?"linearToSrgb(gradedColor)":"pow(max(gradedColor, vec3f(0.0)), vec3f(1.0 / 2.2))"},
linearToSrgb(gradedColor),
hv
);
var sz=pT;
if(flatBackgroundColor.a>0.5){
let kO=clamp(
${t?"select(load_flatBackgroundMaskTex(uv, 0).a, finalColor.a, useTemporalCoverage > .5)":"load_flatBackgroundMaskTex(uv, 0).a"},
0.0,
1.0
);
${t?`  if (useTemporalCoverage > .5) { finalColor.a = 1.; }
`:""}  let tV=linearToSrgb(max(flatBackgroundColor.rgb,vec3f(0.0)));
sz=mix(tV,pT,kO);
if(bloomIntensity>0.0){
var unbloomedColor=fR(
max(finalColor.rgb-kT.rgb,vec3f(0.0))
*exposure
);
unbloomedColor*=1.0-toneMappingParams.y*kc;
if(!hv){
unbloomedColor=bK(unbloomedColor);
}
let yt=select(
${i==="srgb"?"linearToSrgb(unbloomedColor)":"pow(max(unbloomedColor, vec3f(0.0)), vec3f(1.0 / 2.2))"},
linearToSrgb(unbloomedColor),
hv
);
sz+=max(pT-yt,vec3f(0.0))
*(1.0-kO);
}
}
finalColor=vec4f(sz,finalColor.a);
if(bloomIntensity>0.0){
finalColor.a=max(finalColor.a,min(dot(kT.rgb,vec3f(0.2125,0.7154,0.0721)),1.0));
}

if(shadowCatcherEnabled>0.5){
let shadowCatcher=load_shadowCatcherTex(uv,0);
let coverage=clamp(shadowCatcher.r,0.0,1.0);
let opacity=max(clamp(shadowCatcher.a/max(coverage,0.000001),0.0,1.0)-(1.0-shadowCatcherAlpha),0.0);
if(coverage>0.0||flatBackgroundColor.a>0.5){
let foreground=load_foregroundTex(uv,0);
let background=load_catcherBackgroundTex(uv,0);

let nj=select(0.0,clamp(background.a-coverage,0.0,1.0-coverage),flatBackgroundColor.a>0.5);
var foregroundColor=fR((foreground.rgb+kT.rgb)*exposure);
var backgroundColor=fR((background.rgb/max(background.a,0.000001)+kT.rgb)*exposure);
foregroundColor*=1.0-toneMappingParams.y*kc;
backgroundColor*=1.0-toneMappingParams.y*kc;
if(!hv){
foregroundColor=bK(foregroundColor);
backgroundColor=bK(backgroundColor);
}
foregroundColor=select(${i==="srgb"?"linearToSrgb(foregroundColor)":"pow(max(foregroundColor, vec3f(0.0)), vec3f(1.0 / 2.2))"},linearToSrgb(foregroundColor),hv);
backgroundColor=select(${i==="srgb"?"linearToSrgb(backgroundColor)":"pow(max(backgroundColor, vec3f(0.0)), vec3f(1.0 / 2.2))"},linearToSrgb(backgroundColor),hv);
if(flatBackgroundColor.a>0.5){
var unbloomedBackground=fR(background.rgb/max(background.a,0.000001)*exposure);
unbloomedBackground*=1.0-toneMappingParams.y*kc;
if(!hv){unbloomedBackground=bK(unbloomedBackground);}
let pU=select(${i==="srgb"?"linearToSrgb(unbloomedBackground)":"pow(max(unbloomedBackground, vec3f(0.0)), vec3f(1.0 / 2.2))"},linearToSrgb(unbloomedBackground),hv);
let DB=select(vec3f(0.0),max(backgroundColor-pU,vec3f(0.0)),bloomIntensity>0.0);
backgroundColor=linearToSrgb(max(flatBackgroundColor.rgb,vec3f(0.0)))+DB;
}

let gM=coverage*opacity;
let pK=clamp(dot(kT.rgb,vec3f(0.2125,0.7154,0.0721)),0.0,1.0);
let iC=max(foreground.a,pK*(1.0-coverage-nj));
let kK=max(background.a,pK*coverage);
let mG=(kK-nj)*(1.0-opacity)+nj;
let alpha=iC+mG+gM;
let premultiplied=foregroundColor*iC
+backgroundColor*mG
+shadowCatcherColor*gM;
finalColor=vec4f(premultiplied/max(alpha,0.000001),alpha);
}
}

output.color=finalColor;

`}Mf();function vg(i="output.denoiseColor",e="finalColor",t="srgb"){const a="select(pow((encoded + 0.055) / 1.055, vec3f(2.4)), encoded / 12.92, encoded <= vec3f(0.04045))";return`
let encoded=max(${e}.rgb,vec3f(0.0));
let displayLinear= ${t==="srgb"?a:`select(pow(encoded,vec3f(2.2)), ${a},hv)`};
${i} =vec4f(displayLinear, ${e}.a);

`}function _g(i="output.denoiseAlbedo"){return`
let rawAlbedo=load_flatBackgroundMaskTex(uv,0);
var tE=rawAlbedo.rgb;
if(shadowCatcherEnabled>0.5&&flatBackgroundColor.a<0.5){
let coverage=clamp(load_shadowCatcherTex(uv,0).r,0.0,1.0);
let background=load_catcherBackgroundTex(uv,0);
if(coverage>0.0&&background.a>0.0){
var jO=fR(background.rgb/background.a*exposure);
jO*=1.0-toneMappingParams.y*kc;
if(!hv){jO=bK(jO);}

let yn=clamp(background.a,0.0,coverage);
tE+=yn*(clamp(jO,vec3f(0.0),vec3f(1.0))-vec3f(1.0));
}
}
${i} =vec4f(clamp(tE,vec3f(0.0),vec3f(1.0)),rawAlbedo.a);
`}const yg=vg()+_g();function bg(i="srgb"){return`
let denoised=load_colorTex(uv,0);

let alpha=select(load_composedTex(uv,0).a,clamp(denoised.a,0.0,1.0),denoisedAlpha>0.5);
let linear=max(denoised.rgb,vec3f(0.0));
let encoded= ${i==="srgb"?"linearToSrgb(linear)":"select(pow(linear, vec3f(1.0 / 2.2)), linearToSrgb(linear), hdrOutputEnabled > 0.5)"};
output.color=vec4f(select(vec3f(0.0),encoded,alpha>0.0),alpha);
`}const xg=bg(),Cs=`
fn hdr_resolve_component(color:f32,count:f32,hit:f32,Bx:f32,rgb:bool)->f32{
if(count<=0.0){
return 0.0;
}
let total=max(count,Bx);
let divisor=select(total,hit,(rgb&&(hit>0.0)));
return(color/divisor);
}
fn kY(color:f32,coverage:f32,flat:bool,rgb:bool)->f32{
if((flat&&rgb)&&(coverage>0.0)){
return(color*coverage);
}
return color;
}
`;function Ca(i,e=0,t=8){return Math.max(e,t,2**Math.ceil(Math.log2(Math.max(1,i))))}class wf{device;modules=new Map;moduleIds=new Map;bindGroupLayouts=new Map;layouts=new Map;pipelines=new Map;renderPipelines=new Map;computePipelines=new Map;ids=new WeakMap;nextId=0;constructor(e){this.device=e}id(e){let t=this.ids.get(e);return t===void 0&&(t=++this.nextId,this.ids.set(e,t)),t}remember(e,t,a,r){return e.delete(t),e.set(t,a),e.size>r&&e.delete(e.keys().next().value),a}createShaderModule(e){const t=e.code,a=this.remember(this.modules,t,this.modules.get(t)??this.device.createShaderModule(e),8),r=this.remember(this.moduleIds,t,this.moduleIds.get(t)??this.id(a),128);return this.ids.set(a,r),a}createBindGroupLayout(e){const t=Array.from(e.entries),a=JSON.stringify(t);return this.remember(this.bindGroupLayouts,a,this.bindGroupLayouts.get(a)??this.device.createBindGroupLayout({...e,entries:t}),32)}createPipelineLayout(e){const t=Array.from(e.bindGroupLayouts),{bindGroupLayouts:a,label:r,...n}=e,s=JSON.stringify([n,t.map(o=>o==null?null:this.id(o))]);return this.remember(this.layouts,s,this.layouts.get(s)??this.device.createPipelineLayout({...e,bindGroupLayouts:t}),16)}createComputePipelineAsync(e){const{compute:t,layout:a}=e,r=JSON.stringify([this.id(t.module),a==="auto"?"auto":this.id(a),t.entryPoint,Object.entries(t.constants??{}).sort(([s],[o])=>s.localeCompare(o))]);let n=this.pipelines.get(r);if(!n){n=this.device.createComputePipelineAsync(e);const s=n;s.catch(()=>{this.pipelines.get(r)===s&&this.pipelines.delete(r)})}return this.remember(this.pipelines,r,n,128)}createRenderPipeline(e){const{label:t,vertex:a,fragment:r,...n}=e,s=JSON.stringify([n,{...a,module:this.id(a.module)},r&&{...r,module:this.id(r.module)}]);return this.remember(this.renderPipelines,s,this.renderPipelines.get(s)??this.device.createRenderPipeline(e),128)}createComputePipeline(e){const{label:t,compute:a,...r}=e,n=JSON.stringify([r,{...a,module:this.id(a.module)}]);return this.remember(this.computePipelines,n,this.computePipelines.get(n)??this.device.createComputePipeline(e),128)}clear(){this.modules.clear(),this.moduleIds.clear(),this.bindGroupLayouts.clear(),this.layouts.clear(),this.pipelines.clear(),this.renderPipelines.clear(),this.computePipelines.clear()}}const ic=new WeakMap;function Rt(i){let e=ic.get(i);return e||ic.set(i,e=new wf(i)),e}function Sg(i,e,t=!1){return i.map((a,r)=>`
fn ${a}Region()->vec2u{
return ${t?`imageRegions[${r}].xy`:`textureDimensions(${a})`};
}
fn load_${a}(pixel:vec2i,level:i32)->vec4f{
${t?`if(any(pixel<vec2i(0))||any(pixel>=vec2i(${a}Region()))){return vec4f(0.0);}`:""}
return textureLoad(${a},pixel,level);
}
${e.map(n=>`
fn sample_${a}_${n}(coord:vec2f)->vec4f{
${t?`
let mk=textureDimensions(${a});
if(all(mk== ${a}Region())){return textureSampleLevel(${a}, ${n},coord,0.0);}
let pixel=clamp(coord*vec2f(${a}Region()),vec2f(0.5),vec2f(${a}Region())-vec2f(0.5));
return textureSampleLevel(${a}, ${n},pixel/vec2f(mk),0.0);`:`return textureSample(${a}, ${n},coord);`}
}`).join("")}`).join("")}function Mx(i,e=!1){return i.map(t=>`
ivec2 ${t}Region(){
return ${e?`${t}RegionSize`:`textureSize(${t},0)`};
}
vec4 load_${t}(ivec2 pixel,int level){
${e?`if(any(lessThan(pixel,ivec2(0)))||any(greaterThanEqual(pixel, ${t}Region())))return vec4(0.0);`:""}
return texelFetch(${t},pixel,level);
}
vec4 sample_${t}(vec2 coord){
${e?`
ivec2 mk=textureSize(${t},0);
if(all(equal(mk, ${t}Region())))return texture(${t},coord);
vec2 pixel=clamp(coord*vec2(${t}Region()),vec2(0.5),vec2(${t}Region())-vec2(0.5));
return texture(${t},pixel/vec2(mk));`:`return texture(${t},coord);`}
}`).join("")}const Af=new WeakMap;function Ef(i,e,t){Af.set(i,{width:e,height:t})}function Mg(i){return Af.get(i)??{width:i.width,height:i.height}}function ta(i){if(!i)return 0;const e=i.format==="rgba32float"?16:i.format==="rgba16float"||i.format==="rg32float"?8:(i.format==="r32float",4);return i.width*i.height*i.depthOrArrayLayers*e}const _a=`
@vertex
fn main(
@builtin(vertex_index)vertexIndex:u32
)->@builtin(position)vec4f{
const pos=array(
vec2(-1.0,-1.0),vec2(1.0,-1.0),vec2(-1.0,1.0),
vec2(-1.0,1.0),vec2(1.0,-1.0),vec2(1.0,1.0),
);

return vec4<f32>(pos[vertexIndex],0.0,1.0);
}
`;function wg(i,e){return i.format===e.format}function Rr(i,e){return i instanceof Float32Array||i instanceof Int32Array||i instanceof Uint32Array?i:(typeof i=="number"&&(i=[i]),e==="i32"||e.endsWith("i")?new Int32Array(i):e==="u32"||e.endsWith("u")?new Uint32Array(i):new Float32Array(i))}class Pt{_label;_device;_outputTextures={};_outputParams={};_pipeline;_bindGroups=[];_needsUpdatePipeline=!0;_needsUpdateOutputTextures=!0;_renderToScreen;_inputs=[];_inputViewDimensions={};_outputs=[];_uniforms=[];_uniformsMap={};_uniformBuffers={};_samplers={};_capacityWidth=0;_capacityHeight=0;_reserveCapacity=!1;_regionNames=[];_width=10;_height=10;_fsCode="";_fsMain;_fsDefine;_textureWillBeRead;constructor(e,t,a){this._label=e,this._device=t,this._fsMain=a.fsMain,this._fsDefine=a.fsDefine,this._inputs=a.inputs,this._inputViewDimensions=a.inputViewDimensions||{},this._outputs=a.outputs,this._uniforms=(a.uniforms||[]).concat({label:"viewportSize",type:"vec2f",data:[0,0]}),this._samplers=a.samplers||{},this._uniformsMap=this._uniforms.reduce((r,n)=>(r[n.label]=n,r),{}),this._textureWillBeRead=a.textureWillBeRead||!1,this._uniforms.forEach(r=>{const n=Rr(r.data,r.type);this._uniformBuffers[r.label]=t.createBuffer({label:this._label,size:n.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._device.queue.writeBuffer(this._uniformBuffers[r.label],0,n)})}reserveCapacity(){if(this._reserveCapacity)return;this._reserveCapacity=!0,this._capacityWidth=this._width,this._capacityHeight=this._height;const e=this._inputs.filter(t=>!this._inputViewDimensions[t]||this._inputViewDimensions[t]==="2d");if(this._regionNames=e,e.length){const t={label:"imageRegions",type:`array<vec4u, ${e.length}>`,data:new Uint32Array(e.length*4)};this._uniforms.push(t),this._uniformsMap[t.label]=t,this._uniformBuffers[t.label]=this._device.createBuffer({label:`${this._label}.${t.label}`,size:e.length*16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}this._needsUpdatePipeline=!0,this._fsCode=""}setSize(e,t){e=Math.max(1,Math.ceil(e)),t=Math.max(1,Math.ceil(t));const a=e!==this._width||t!==this._height;if(this._width=e,this._height=t,a){const r=Math.max(this._capacityWidth,e),n=Math.max(this._capacityHeight,t);this._needsUpdateOutputTextures||=!this._reserveCapacity||r!==this._capacityWidth||n!==this._capacityHeight,this._capacityWidth=r,this._capacityHeight=n,this._needsUpdatePipeline=!0,this.setUniform("viewportSize",[e,t])}}setOutputParams(e){const t=!!this._renderToScreen;this._renderToScreen=void 0;const a=Object.keys(e).some(r=>!wg(e[r],this._outputParams[r]||{}));this._needsUpdateOutputTextures||=a,this._needsUpdatePipeline||=a||t,(a||t)&&(this._fsCode=""),this._outputParams=e}setRenderToScreen(e,t){(!this._renderToScreen||this._renderToScreen.presentationFormat!==t)&&(this._needsUpdatePipeline=!0,this._fsCode=""),this._renderToScreen={screenTexture:e,presentationFormat:t}}setUniform(e,t){const a=this._uniformBuffers[e];this._device.queue.writeBuffer(a,0,Rr(t,this._uniformsMap[e].type))}_retainedOutputs=new Set;retainOutput(e){Object.values(this._outputTextures).includes(e)&&this._retainedOutputs.add(e)}releaseOutput(e){this._retainedOutputs.delete(e)&&(Object.values(this._outputTextures).includes(e)||this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>e.destroy()))}getOutput(e){return this._outputTextures[e]}getMemoryBytes(){return Object.values(this._uniformBuffers).reduce((e,t)=>e+t.size,0)+Array.from(new Set([...Object.values(this._outputTextures),...this._retainedOutputs])).reduce((e,t)=>e+ta(t),0)}dispose(){Object.keys(this._uniformBuffers).forEach(e=>{this._uniformBuffers[e].destroy()}),new Set([...Object.values(this._outputTextures),...this._retainedOutputs]).forEach(e=>e.destroy()),this._retainedOutputs.clear()}_createTexture(e){return this._device.createTexture({label:this._label,size:{width:this._reserveCapacity?this._capacityWidth:this._width,height:this._reserveCapacity?this._capacityHeight:this._height,depthOrArrayLayers:1},format:e.format,usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|(this._textureWillBeRead?GPUTextureUsage.COPY_SRC:0)})}_updateOutputTextures(e){const t=this._outputParams;for(const a in t){if(e?.includes(a))continue;const r=t[a];this._retainedOutputs.has(this._outputTextures[a])||this._outputTextures[a]?.destroy(),this._outputTextures[a]=this._createTexture(r)}}_updatePipeline(){if(!this._needsUpdatePipeline)return;this._needsUpdatePipeline=!1;const e=this._outputParams,t=this._device,a=this._getFullFs();if(a===this._fsCode)return;const{screenTexture:r,presentationFormat:n}=this._renderToScreen||{};this._fsCode=a,this._pipeline=Rt(t).createRenderPipeline({label:this._label,layout:"auto",vertex:{module:Rt(t).createShaderModule({label:this._label,code:_a}),entryPoint:"main"},fragment:{module:Rt(t).createShaderModule({label:this._label,code:a}),entryPoint:"main",targets:r?[{format:n}]:this._outputs.map(s=>({format:e[s].format}))},primitive:{topology:"triangle-list"}}),this._updateBindGroups()}_getFullFs(){const e=this._inputs,t=e.length,a=t>0;return`
${e.sort().map((n,s)=>{const l=this._inputViewDimensions[n]==="3d"?"texture_3d":"texture_2d";return`@group(0)@binding(${s})var ${n}: ${l}<f32>;`}).join(`
`)}

${a?Object.keys(this._samplers).sort().map((n,s)=>`@group(0)@binding(${s+t})var ${n}:sampler;`).join(`
`):""}
${this._uniforms.map((n,s)=>`@group(${a?1:0})@binding(${s})var<uniform> ${n.label}: ${n.type};`).join(`
`)}
struct tZ{
${this._outputs.map((n,s)=>`@location(${s}) ${n}:vec4f,`).join(`
`)}
}
${Sg(this._reserveCapacity?this._regionNames:e.filter(n=>!this._inputViewDimensions[n]||this._inputViewDimensions[n]==="2d"),Object.keys(this._samplers),this._reserveCapacity)}
${this._fsDefine??""}
@fragment
fn main(
@builtin(position)coord:vec4f
)->tZ{
let uv=vec2i(floor(coord.xy));
let uv2=coord.xy/viewportSize;
var output:tZ;
${this._fsMain}
return output;
}
`}_updateBindGroups(){const e=[],t=this._device,a=this._inputs.length>0?1:0;this._uniforms.length>0&&(e[a]=t.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(a),entries:this._uniforms.map((r,n)=>({binding:n,resource:{buffer:this._uniformBuffers[r.label]}}))})),this._bindGroups=e}createPass(e,t,a){if(this._needsUpdateOutputTextures&&!this._renderToScreen&&(this._updateOutputTextures(Object.keys(a||{})),this._needsUpdateOutputTextures=!1),this._regionNames.length){const o=new Uint32Array(this._regionNames.length*4);for(const[l,c]of this._regionNames.entries()){const u=Mg(t[c]);o.set([u.width,u.height],l*4)}this.setUniform("imageRegions",o)}for(const o of Object.values(this._outputTextures))Ef(o,this._width,this._height);this._updatePipeline();const r=this._inputs.length;r>0&&(this._bindGroups[0]=this._device.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(0),entries:[...this._inputs.map((o,l)=>({binding:l,resource:t[o].createView(this._inputViewDimensions[o]?{dimension:this._inputViewDimensions[o]}:void 0)})),...Object.keys(this._samplers).map((o,l)=>({binding:l+r,resource:this._samplers[o]}))]}));const n={...this._outputTextures,...a},s=e.beginRenderPass({colorAttachments:this._renderToScreen?[{view:this._renderToScreen.screenTexture.createView(),clearValue:{r:0,g:0,b:0,a:0},storeOp:"store",loadOp:"clear"}]:this._outputs.map(o=>({view:n[o].createView(),clearValue:{r:0,g:0,b:0,a:0},loadOp:"clear",storeOp:"store"}))});s.setViewport(0,0,this._width,this._height,0,1),s.setScissorRect(0,0,this._width,this._height),s.setPipeline(this._pipeline),this._bindGroups.forEach((o,l)=>{s.setBindGroup(l,o)}),s.draw(6,1,0,0),s.end()}}function Ag(i,e){return i.channels===e.channels&&i.type===e.type&&i.count===e.count&&i.atomic===e.atomic}const ac=8;class Wi{_label;_device;_outputBuffers={};_outputParams={};_pipeline;_bindGroups=[];_needsUpdatePipeline=!0;_inputs=[];_outputs=[];_uniforms=[];_uniformsMap={};_uniformBuffers={};_capacityWidth=0;_capacityHeight=0;_reserveCapacity=!1;_width=10;_height=10;_execWidth;_execHeight;_workGroupSize=[ac,ac];_csCode="";_csMain;_csDefine;_groupOffsets={inputs:0,uniforms:1,outputs:2};constructor(e,t,a){this._label=e,this._device=t,this._csMain=a.csMain,this._csDefine=a.csDefine,this._inputs=a.inputs,this._outputs=a.outputs;const r=a.uniforms||[];this._uniforms=r,this._uniformsMap=this._uniforms.reduce((n,s)=>(n[s.label]=s,n),{}),r.forEach(n=>{const s=Rr(n.data,n.type);this._uniformBuffers[n.label]=t.createBuffer({label:this._label+"."+n.label,size:s.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._device.queue.writeBuffer(this._uniformBuffers[n.label],0,s)})}setCSCode({csDefine:e,csMain:t}){this._csDefine=e,this._csMain=t,this._needsUpdatePipeline=!0}reserveCapacity(){this._reserveCapacity=!0,this._capacityWidth=this._width,this._capacityHeight=this._height}setSize(e,t){e=Math.max(1,Math.ceil(e)),t=Math.max(1,Math.ceil(t));const a=e!==this._width||t!==this._height;if(this._width=e,this._height=t,a){this._needsUpdatePipeline=!0;const r=Math.max(this._capacityWidth,e),n=Math.max(this._capacityHeight,t),s=r!==this._capacityWidth||n!==this._capacityHeight;if(this._capacityWidth=r,this._capacityHeight=n,this._reserveCapacity&&!s)return;for(const o in this._outputBuffers)this._outputBuffers[o].destroy();this._outputBuffers={}}}setExecuteSize(e,t){e=Math.max(1,Math.ceil(e)),t=Math.max(1,Math.ceil(t)),this._execWidth=e,this._execHeight=t}setOutputParams(e){this._invalidateChangedOutputBuffers(e),this._outputParams=e,this._needsUpdatePipeline=!0}setUniform(e,t){const a=this._uniformBuffers[e];this._device.queue.writeBuffer(a,0,Rr(t,this._uniformsMap[e].type))}getOutput(e){const t=this._outputBuffers;return t[e]||(t[e]=this._createBuffer(e,this._outputParams[e]||{})),t[e]}getMemoryBytes(){return[...Object.values(this._uniformBuffers),...Object.values(this._outputBuffers)].reduce((e,t)=>e+t.size,0)}dispose(){Object.keys(this._uniformBuffers).forEach(e=>{this._uniformBuffers[e].destroy()}),Object.keys(this._outputBuffers).forEach(e=>{this._outputBuffers[e].destroy()})}setWorkGroupSize(e,t){this._needsUpdatePipeline=e!==this._workGroupSize[0]||t!==this._workGroupSize[1],this._workGroupSize=[e,t]}_getActualWorkgroupSize(){return[Math.min(this._workGroupSize[0],this._execWidth??this._width),Math.min(this._workGroupSize[1],this._execHeight??this._height)]}_createBuffer(e,t){const a=t.channels??4,r=(this._reserveCapacity?this._capacityWidth*this._capacityHeight:this._width*this._height)*a*(t.count??1)*4;return this._device.createBuffer({label:this._label+"."+e,size:Math.max(r,80),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC})}_invalidateChangedOutputBuffers(e){const t=this._outputBuffers,a=this._outputParams;for(const r in t)Ag(e[r]||{},a[r]||{})||(t[r].destroy(),delete t[r])}_updateOutputBuffers(e){const t=this._outputBuffers,a=this._outputParams;for(const r in a)!t[r]&&!e?.includes(r)&&(t[r]=this._createBuffer(r,a[r]))}_updatePipeline(e,t){if(!this._needsUpdatePipeline)return;this._needsUpdatePipeline=!1;const a=this._device,r=this._getFullCs(e,t);r!==this._csCode&&(this._csCode=r,this._pipeline=Rt(a).createComputePipeline({label:this._label,layout:"auto",compute:{module:Rt(a).createShaderModule({label:this._label,code:r}),entryPoint:"main"}}),this._updateBindGroups())}_getFullCs(e,t){const a=this._inputs,r=this._uniforms;let n=0;const s=this._groupOffsets={inputs:0,uniforms:0,outputs:0},o=this._getActualWorkgroupSize();a.length>0&&n++,r.length>0&&(s.uniforms=n,n++);function l(u){const{type:f="f32",channels:d}=u;let h=d===1?f:`vec${d}${f[0]}`;return u.atomic&&(h=`atomic<${h}>`),h}return s.outputs=n,`
${a.sort().map((u,f)=>{const d=`@group(${s.inputs})@binding(${f}) `,h=`in_${u}`;return t[u]==="texture"?`${d} var ${h}:texture_2d<f32>;`:`${d} var<storage,read> ${h}:array<${l(e[u])}>;`}).join(`
`)}
${this._uniforms.map((u,f)=>`@group(${s.uniforms})@binding(${f})var<uniform> ${u.label}: ${u.type};`).join(`
`)}

${this._outputs.map((u,f)=>`@group(${s.outputs})@binding(${f})var<storage,read_write>out_${u}:array<${l(this._outputParams[u]||{})}>;`).join(`
`)}
${this._csDefine??""}
@compute@workgroup_size(${o[0]}, ${o[1]},1)
fn main(@builtin(global_invocation_id)globalId:vec3u){
${this._csMain}
}
`}_updateBindGroups(){const e=[],t=this._device,a=this._groupOffsets;this._uniforms.length>0&&(e[a.uniforms]=t.createBindGroup({label:this._label+".uniforms",layout:this._pipeline.getBindGroupLayout(a.uniforms),entries:this._uniforms.map((r,n)=>({binding:n,resource:{buffer:this._uniformBuffers[r.label]}}))})),this._bindGroups=e}createPass(e,t,a){this._updateOutputBuffers(Object.keys(a||{}));const r={...this._outputBuffers,...a},n=this._inputs.reduce((c,u)=>(c[u]=t[u].buffer?"buffer":"texture",c),{});this._updatePipeline(t,n);const s=this._groupOffsets;this._inputs.length>0&&(this._bindGroups[s.inputs]=this._device.createBindGroup({label:this._label+".inputs",layout:this._pipeline.getBindGroupLayout(s.inputs),entries:this._inputs.map((c,u)=>({binding:u,resource:t[c].buffer?{buffer:t[c].buffer}:t[c].texture.createView()}))})),this._bindGroups[s.outputs]=this._device.createBindGroup({label:this._label+".outputs",layout:this._pipeline.getBindGroupLayout(s.outputs),entries:this._outputs.map((c,u)=>({binding:u,resource:{buffer:r[c]}}))});const o=e.beginComputePass();o.setPipeline(this._pipeline),this._bindGroups.forEach((c,u)=>{o.setBindGroup(u,c)});const l=this._getActualWorkgroupSize();o.dispatchWorkgroups(Math.ceil((this._execWidth??this._width)/l[0]),Math.ceil((this._execHeight??this._height)/l[1]),1),o.end()}}const qn=`
fn yL(value:vec3f)->vec3f{
let linear=clamp(value,vec3f(0.0),vec3f(1.0));
return select(1.055*pow(linear,vec3f(1.0/2.4))-0.055,
12.92*linear,linear<=vec3f(0.0031308));
}
fn yK(value:vec3f)->vec3f{
let encoded=clamp(value,vec3f(0.0),vec3f(1.0));
return select(pow((encoded+0.055)/1.055,vec3f(2.4)),
encoded/12.92,encoded<=vec3f(0.04045));
}
fn wQ(value:vec3f)->vec3f{
return clamp(value,vec3f(0.0),vec3f(1.0));
}
`;function ya(i,e,t){return i?`in_${e}[imageIndex(vec2i(${t}))]`:`textureLoad(in_${e}, ${t}, 0)`}const rc=`
fn imageIndex(pixel:vec2i)->u32{return u32(pixel.y*imageSize.x+pixel.x);}
`,Eg=i=>`
if(globalId.x>=u32(imageSize.x)||globalId.y>=u32(imageSize.y)){return;}
let index=globalId.x+globalId.y*u32(imageSize.x);
let raw= ${ya(i,"albedo","vec2u(globalId.xy)")};
let encoded=yL(raw.rgb);
out_albedo[index]=vec4f(encoded,raw.a);
`,Cg=i=>`
if(globalId.x>=u32(imageSize.x)||globalId.y>=u32(imageSize.y)){return;}
let index=globalId.x+globalId.y*u32(imageSize.x);
let filtered=in_albedo[index];
let linear=yK(filtered.rgb);
var result=linear;
let kO= ${ya(i,"rawAlbedo","vec2i(globalId.xy)")}.a;
if(preserveSurfaceTexture!=0u){

let pixel=vec2i(globalId.xy);
let center= ${ya(i,"rawNormal","pixel")};
let n=normalize(center.rgb*2.0-1.0+vec3f(1e-8));
var rf=0.0;
for(var y=-1;y<=1;y++){
for(var x=-1;x<=1;x++){
let bG= ${ya(i,"rawNormal","clamp(pixel + vec2i(x, y), vec2i(0), imageSize - 1)")};
let nn=normalize(bG.rgb*2.0-1.0+vec3f(1e-8));
rf=max(rf,
max(1.0-dot(n,nn),abs(center.a-bG.a)));
}
}
let DF=smoothstep(0.02,0.1,rf);
let raw=clamp(${ya(i,"rawAlbedo","pixel")}.rgb,
vec3f(0.0),vec3f(1.0));
result=mix(raw,linear,DF);
}
out_albedo[index]=vec4f(result,kO);
`,Tg=`
if(globalId.x>=u32(imageSize.x)||globalId.y>=u32(imageSize.y)){return;}
let index=globalId.x+globalId.y*u32(imageSize.x);
out_normal[index]=vec4f(wQ(in_normal[index].rgb),1.0);
`;function Cf(i,e,t=!1){const a=[{label:"imageSize",type:"vec2i",data:new Int32Array([1,1])}],r=i.get(t?"oidnBufferAlbedoEncodePass":"oidnAlbedoEncodePass",()=>{const o=new Wi("OIDN albedo sRGB encode",e,{inputs:["albedo"],outputs:["albedo"],uniforms:a,csDefine:qn+(t?rc:""),csMain:Eg(t)});return o.setOutputParams({albedo:{channels:4}}),o}),n=i.get(t?"oidnBufferAlbedoDecodePass":"oidnAlbedoDecodePass",()=>{const o=new Wi("OIDN albedo sRGB decode",e,{inputs:["albedo","rawAlbedo","rawNormal"],outputs:["albedo"],uniforms:[...a,{label:"preserveSurfaceTexture",type:"u32",data:0}],csDefine:qn+(t?rc:""),csMain:Cg(t)});return o.setOutputParams({albedo:{channels:4}}),o}),s=i.get("oidnNormalSanitizePass",()=>{const o=new Wi("OIDN normal sanitize",e,{inputs:["normal"],outputs:["normal"],uniforms:a,csDefine:qn,csMain:Tg});return o.setOutputParams({normal:{channels:4}}),o});return{albedoEncode:r,albedoDecode:n,normalSanitize:s}}const Tf=`
override AOV_COMPACT:bool=false;
fn vm(value:vec2u)->vec4f{return vec4f(unpack2x16float(value.x),unpack2x16float(value.y));}
fn Eo(value:vec4f)->vec2u{return vec2u(pack2x16float(value.xy),pack2x16float(value.zw));}
`;function nc(i,e,t){const a=new RegExp(e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&").replace(/\s+/g,"\\s*"));return Tf+i.replace(a,`@group(0)@binding(0)var<storage,read>accumulation:array<u32>;
fn Et(source:u32)-> ${t} {
if(AOV_COMPACT){let o=source*6u;return ${t}(vec4f(bitcast<f32>(accumulation[o]),0,0,0),
vec4f(0,0,0,bitcast<f32>(accumulation[o+1u])),vm(vec2u(accumulation[o+2u],accumulation[o+3u])),vm(vec2u(accumulation[o+4u],accumulation[o+5u])));}
let o=source*16u;
return ${t}(bitcast<vec4f>(vec4u(accumulation[o],accumulation[o+1u],accumulation[o+2u],accumulation[o+3u])),
bitcast<vec4f>(vec4u(accumulation[o+4u],accumulation[o+5u],accumulation[o+6u],accumulation[o+7u])),
bitcast<vec4f>(vec4u(accumulation[o+8u],accumulation[o+9u],accumulation[o+10u],accumulation[o+11u])),
bitcast<vec4f>(vec4u(accumulation[o+12u],accumulation[o+13u],accumulation[o+14u],accumulation[o+15u])));
}`).split("let pixel=accumulation[source];").join("let pixel=Et(source);").replace("let pixel=accumulation[index];","let pixel=Et(index);")}function Pg(i){return i.includes("struct DisplayAovAccum")?nc(i,"@group(0)@binding(0)var<storage,read>accumulation:array<DisplayAovAccum>;","DisplayAovAccum"):nc(i,"@group(0)@binding(0)var<storage,read>accumulation:array<AovResolvedAccumulation>;","AovResolvedAccumulation")}const Rg=`struct AovResolvedAccumulation{geometry:vec4f,position:vec4f,diffuse:vec4f,specular:vec4f,}
struct AovResolvedCenter{identity:vec4u,motion:vec4f,}`;function So(i,e=9,t=!0){return`
${Rg}
@group(0)@binding(0)var<storage,read>accumulation:array<AovResolvedAccumulation>;
@group(0)@binding(1)var<storage,read>center:array<AovResolvedCenter>;
@group(0)@binding(3)var<uniform>parameters:vec4u;
fn jN(source:u32,kind:u32)->vec4u{
if(kind==5u){return center[source].identity;}
var value=vec4f(0.0);
if(kind==6u){let motion=center[source].motion;value=${t?"vec4f(motion.xy,motion.w,select(0.0,3.0,motion.w!=0.0))":"vec4f(motion.xy,0.0,select(0.0,3.0,motion.w!=0.0))"};}
${i?`  else if(kind>=${e}u){
let primary=center[source+parameters.x*parameters.y];
let normalDepth=bitcast<vec4f>(primary.identity);
let hit=f32(primary.motion.w>0.0);
if(kind==${e}u){value=vec4f(normalDepth.xyz,hit);}
else if(kind==${e+1}u){value=vec4f(normalDepth.w,0.0,0.0,hit);}
else{value=vec4f(primary.motion.xyz,hit);}
}
`:""}  else{
let pixel=accumulation[source];let hits=pixel.position.w;
let scale=select(0.0,1.0/max(hits,1.0),hits>0.0);let coverage=hits/f32(max(parameters.z,1u));
if(kind==0u){value=vec4f(pixel.geometry.x*scale,0.0,0.0,coverage);}
else if(kind==1u){value=vec4f(pixel.position.xyz*scale,coverage);}
else if(kind==2u){value=vec4f(pixel.geometry.yzw*scale,coverage);}
else{let reflectance=select(pixel.diffuse,pixel.specular,kind==4u);
let inv=select(0.0,1.0/max(reflectance.w,1.0),reflectance.w>0.0);
value=vec4f(reflectance.xyz*inv,reflectance.w/f32(max(parameters.z,1u)));
}
}
return bitcast<vec4u>(value);
}
`}const Ig=So(!0),Bg=`
@group(0)@binding(2)var image:texture_storage_2d<rg32float,write>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)id:vec3u){
if(any(id.xy>=parameters.xy)){return;}
let source=id.x+(parameters.y-1u-id.y)*parameters.x;
let value=bitcast<vec4f>(jN(source,parameters.w));
textureStore(image,vec2i(id.xy),vec4f(value.x,value.w,0,0));
}`,Lg=`
@vertex fn vertex(@builtin(vertex_index)index:u32)->@builtin(position)vec4f{
let p=vec2f(f32((index<<1u)&2u),f32(index&2u));return vec4f(p*2.0-1.0,0,1);
}
@fragment fn fragment(@builtin(position)position:vec4f)->@location(0)vec4f{
let id=vec2u(position.xy);
let source=id.x+(parameters.y-1u-id.y)*parameters.x;
return clamp(bitcast<vec4f>(jN(source,parameters.w)),vec4f(0),vec4f(1));
}`,Og=So(!1)+Bg,Dg=So(!1)+Lg;function Ug(i,e=!1,t=!0){return`
struct DisplayAovAccum{geometry:vec4f,position:vec4f,diffuse:vec4f,specular:vec4f,}
struct DisplayAovCenter{identity:vec4u,motion:vec4f,}
struct DisplayAovParams{sizeKind:vec4u,mapping:vec4f,flags:vec4u,}
@group(0)@binding(0)var<storage,read>accumulation:array<DisplayAovAccum>;
@group(0)@binding(1)var<storage,read>center:array<DisplayAovCenter>;
@group(0)@binding(2)var image:texture_storage_2d<${i},write>;
@group(0)@binding(3)var<uniform>params:DisplayAovParams;

fn Ai(input:u32)->u32{
var v=input;
v=(v^(v>>16u))*0x7feb352du;
v=(v^(v>>15u))*0x846ca68bu;
return v^(v>>16u);
}
fn Aj(rgb:vec3f)->vec3f{
return select(1.055*pow(max(rgb,vec3f(0.0)),vec3f(1.0/2.4))-0.055,
12.92*rgb,rgb<=vec3f(0.0031308));
}
fn yr(rgb:vec3f)->vec3f{
return select(pow((rgb+0.055)/1.055,vec3f(2.4)),rgb/12.92,
rgb<=vec3f(0.04045));
}
@compute@workgroup_size(8,8)
fn main(@builtin(global_invocation_id)id:vec3u){
let size=params.sizeKind.xy;
if(any(id.xy>=size)){return;}
let index=id.x+(size.y-1u-id.y)*size.x;
let kind=params.sizeKind.w;
let pixel=accumulation[index];
let hit=pixel.position.w;
var color=vec3f(0.0);
var linearize=true;
var alpha=hit/f32(max(params.sizeKind.z,1u));
let inv=1.0/max(hit,1.0);
if(kind==0u){
color=vec3f(clamp((pixel.geometry.x*inv-params.mapping.x)/
(params.mapping.y-params.mapping.x),0.0,1.0));
}else if(kind==1u){
color=clamp(pixel.position.xyz*inv/params.mapping.z*0.5+0.5,
vec3f(0.0),vec3f(1.0));
}else if(kind==2u){
color=clamp(pixel.geometry.yzw*inv,vec3f(0.0),vec3f(1.0));
}else if(kind==3u||kind==4u){
let r=select(pixel.diffuse,pixel.specular,kind==4u);
alpha=r.w/f32(max(params.sizeKind.z,1u));
color=Aj(clamp(r.xyz/max(r.w,1.0),vec3f(0.0),vec3f(1.0)));
}else if(kind==5u){
let identity=center[index].identity;
alpha=select(1.0,0.0,identity.x==0xffffffffu);
let hash=Ai(identity[params.flags.x]);
color=0.2+0.8*vec3f(f32(hash&255u),f32((hash>>8u)&255u),
f32((hash>>16u)&255u))/255.0;
}${e?` else if(kind>=9u){
let primary=center[index+size.x*size.y];
let normalDepth=bitcast<vec4f>(primary.identity);
${t?"":"linearize = false;"}
alpha=f32(primary.motion.w>0.0);
if(kind==9u){color=clamp(normalDepth.xyz*0.5+0.5,vec3f(0.0),vec3f(1.0));}
else if(kind==10u){color=vec3f(clamp((normalDepth.w-params.mapping.x)/(params.mapping.y-params.mapping.x),0.0,1.0));}
else{color=clamp(primary.motion.xyz/params.mapping.z*0.5+0.5,vec3f(0.0),vec3f(1.0));}
}`:""} else{
let m=center[index].motion;
alpha=select(0.0,1.0,m.w!=0.0);
let magnitude=length(m.xy);
var hue=0.0;
if(magnitude>0.0){hue=fract(atan2(m.y,m.x)/6.28318530718+1.0);}
let p=abs(fract(vec3f(hue)+vec3f(0.0,2.0/3.0,1.0/3.0))*6.0-3.0);
color=clamp(p-1.0,vec3f(0.0),vec3f(1.0))*clamp(magnitude/params.mapping.w,0.0,1.0);
}
if(alpha<=0.0){color=vec3f(0.0);}
if(params.flags.y!=0u&&linearize){color=yr(color);}
textureStore(image,vec2i(id.xy),vec4f(color,clamp(alpha,0.0,1.0)));
}
`}const Ts=6,Pf=i=>i===0?2:i+3;function zg(i){if(!i.length||i.length>Ts)throw new RangeError("Invalid AOV snapshot batch size");return Ig+i.map((e,t)=>`@group(0)@binding(${Pf(t)})var<storage,read_write>output${t}:array<vec4u>;`).join(`
`)+`
@compute@workgroup_size(8,8)
fn main(@builtin(global_invocation_id)id:vec3u){
let width=parameters.x;let height=parameters.y;
if(id.x>=width||id.y>=height){return;}
let index=id.x+id.y*width;
let source=id.x+(height-1u-id.y)*width;
${i.map((e,t)=>`output${t}[index]=jN(source,${br(e)}u);`).join(`
  `)}
}
`}const sc=new WeakMap;class kg{device;history=new Lp;width=0;height=0;samples=0;centerReady=!1;compact=!1;primary=!1;reflections=!1;revision=0;scenePrimitives;scenePrimitiveOffset=0;borrowed=new Map;accumulation;center;previousCenter;scene;frame;displayPipeline;displayTexture;resolvePipelines=new Map;snapshotGeneration=0;snapshotPool=new Map;snapshotLeases=new WeakMap;snapshotBuffers=new Set;constructor(e){this.device=e}resolveCode(e){return this.compact?Pg(e):e}reset(){if(this.revision++,!this.compact&&this.centerReady&&this.center&&this.previousCenter){const e=this.device.createCommandEncoder();e.copyBufferToBuffer(this.center,0,this.previousCenter,0,this.previousCenter.size),this.device.queue.submit([e.finish()])}this.samples=0,this.centerReady=!1,this.frame=void 0}resize(e,t,a=!1,r=!1,n=!1){const s=oa.centerBytes+(r?oa.primaryBytes:0)+(n?32:0),o=a?24:oa.accumulatedBytes;if(e*t*Math.max(o,a?0:s)>Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize))throw new RangeError("AOV accumulation exceeds device buffer limits");if(e===this.width&&t===this.height&&a===this.compact){if(r===this.primary&&n===this.reflections)return;this.reset();const u=this.center;this.center=this.device.createBuffer({label:"AOV center",size:e*t*s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});const f=this.device.createCommandEncoder();f.copyBufferToBuffer(u,0,this.center,0,e*t*oa.centerBytes),this.device.queue.submit([f.finish()]),this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>u.destroy()),this.primary=r,this.reflections=n,this.displayPipeline=void 0;return}this.dispose(),this.history.clear(),this.reset(),this.width=e,this.height=t,this.compact=a,this.primary=r,this.reflections=n,this.displayPipeline=void 0;const c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.accumulation=this.device.createBuffer({label:"AOV accumulation",size:e*t*o,usage:c}),this.previousCenter=this.device.createBuffer({label:"Previous AOV center",size:a?32:e*t*oa.centerBytes,usage:c}),this.center=this.device.createBuffer({label:"AOV center",size:a?32:e*t*s,usage:c})}setScene(e,t){const a=e[17]*Uint32Array.BYTES_PER_ELEMENT,r=Math.max(e.byteLength,a+(t?.byteLength??0));if(r>this.device.limits.maxStorageBufferBindingSize)throw new RangeError("AOV scene metadata exceeds device storage binding limit");let n=!1;(!this.scene||this.scene.size<r)&&(this.scene?.destroy(),this.scene=this.device.createBuffer({label:"AOV identities/history",size:Math.max(16,r),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),n=!0),this.device.queue.writeBuffer(this.scene,0,e.subarray(0,a/4)),t&&(n||this.scenePrimitives!==t||this.scenePrimitiveOffset!==a)&&this.device.queue.writeBuffer(this.scene,a,t);const s=a+(t?.byteLength??0);e.byteLength>s&&this.device.queue.writeBuffer(this.scene,s,e.subarray(s/4)),this.scenePrimitives=t,this.scenePrimitiveOffset=a}get bytes(){return(this.accumulation?.size??0)+(this.center?.size??0)+(this.previousCenter?.size??0)+(this.scene?.size??0)+(this.displayTexture?this.width*this.height*8:0)+[...this.borrowed.values()].reduce((e,t)=>e+ta(t.image),0)+[...this.snapshotBuffers].reduce((e,t)=>e+t.size,0)}snapshot(e){if(!this.accumulation||!this.center||!this.samples)throw new Error("AOV output is not ready");const t=this.device;_t(e);const a=$a.filter(o=>e.includes(o)),r=[];for(let o=0;o<a.length;o+=Ts){const l=a.slice(o,o+Ts),c=`${this.compact}:${l.join(",")}`;let u=this.resolvePipelines.get(c);u||(u=t.createComputePipeline({label:"AOV snapshot",layout:"auto",compute:{module:t.createShaderModule({code:this.resolveCode(zg(l))}),entryPoint:"main",...this.compact?{constants:{AOV_COMPACT:1}}:{}}}),this.resolvePipelines.set(c,u)),r.push({kinds:l,pipeline:u})}const n={};if(!r.length)return n;const s=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(s.getMappedRange()).set([this.width,this.height,this.samples,0]),s.unmap();try{const o=t.createCommandEncoder({label:"AOV snapshot"}),l=o.beginComputePass();for(const{kinds:c,pipeline:u}of r){const f=[{binding:0,resource:{buffer:this.accumulation}},{binding:1,resource:{buffer:this.center}},{binding:3,resource:{buffer:s}}];c.forEach((d,h)=>{const p=this.snapshotPool.get(d)??t.createBuffer({label:`Custom ${d} input`,size:this.width*this.height*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});this.snapshotPool.delete(d),this.snapshotLeases.set(p,{kind:d,generation:this.snapshotGeneration}),this.snapshotBuffers.add(p),n[d]=p,f.push({binding:Pf(h),resource:{buffer:p}})}),l.setPipeline(u),l.setBindGroup(0,t.createBindGroup({layout:u.getBindGroupLayout(0),entries:f})),l.dispatchWorkgroups(Math.ceil(this.width/8),Math.ceil(this.height/8))}return l.end(),t.queue.submit([o.finish()]),n}catch(o){throw Object.values(n).forEach(l=>{l&&(this.snapshotLeases.delete(l),this.snapshotBuffers.delete(l),l.destroy())}),o}finally{s.destroy()}}releaseSnapshot(e){for(const t of Object.values(e)){if(!t)continue;const a=this.snapshotLeases.get(t);a&&(this.snapshotLeases.delete(t),a.generation===this.snapshotGeneration&&!this.snapshotPool.has(a.kind)?this.snapshotPool.set(a.kind,t):(this.snapshotBuffers.delete(t),t.destroy()))}}visualize(e,t,a){if(!this.accumulation||!this.center||!this.samples)throw new Error("AOV output is not ready");const r=this.device;this.displayPipeline??=r.createComputePipeline({label:"AOV visualization",layout:"auto",compute:{module:r.createShaderModule({code:this.resolveCode(Ug("rgba16float",this.primary))}),entryPoint:"main",...this.compact?{constants:{AOV_COMPACT:1}}:{}}}),(!this.displayTexture||this.displayTexture.width!==this.width||this.displayTexture.height!==this.height)&&(this.displayTexture?.destroy(),this.displayTexture=r.createTexture({label:"AOV display image",size:[this.width,this.height],format:"rgba16float",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}));const n=Dp(this.width,this.height,this.samples,e,t,a),s=r.createBuffer({size:48,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(s.getMappedRange()).set(n),s.unmap();const o=r.createBindGroup({layout:this.displayPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.accumulation}},{binding:1,resource:{buffer:this.center}},{binding:2,resource:this.displayTexture.createView()},{binding:3,resource:{buffer:s}}]}),l=r.createCommandEncoder(),c=l.beginComputePass();return c.setPipeline(this.displayPipeline),c.setBindGroup(0,o),c.dispatchWorkgroups(Math.ceil(this.width/8),Math.ceil(this.height/8)),c.end(),r.queue.submit([l.finish()]),s.destroy(),this.displayTexture}texture(e){if(!this.samples||!this.accumulation||!this.center)return;const t=this.device;let a=this.borrowed.get(e);if(!a){const r=e==="depth",n=r?"rg32float":"rgba8unorm-srgb",s=this.compact?{constants:{AOV_COMPACT:1}}:{};let o;if(r)o=t.createComputePipeline({label:`Borrow ${e}`,layout:"auto",compute:{module:t.createShaderModule({code:this.resolveCode(Og)}),entryPoint:"main",...s}});else{const c=t.createShaderModule({code:this.resolveCode(Dg)});o=t.createRenderPipeline({label:`Borrow ${e}`,layout:"auto",vertex:{module:c,entryPoint:"vertex",...s},fragment:{module:c,entryPoint:"fragment",targets:[{format:n}],...s}})}a={image:t.createTexture({label:`Borrow ${e}`,size:[this.width,this.height],format:n,usage:(r?GPUTextureUsage.STORAGE_BINDING:GPUTextureUsage.RENDER_ATTACHMENT)|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),pipeline:o,samples:-1,revision:-1},this.borrowed.set(e,a)}if(a.samples!==this.samples||a.revision!==this.revision){const r=t.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(r.getMappedRange()).set([this.width,this.height,this.samples,br(e)]),r.unmap();const n=t.createCommandEncoder(),s=[{binding:0,resource:{buffer:this.accumulation}},{binding:1,resource:{buffer:this.center}},{binding:3,resource:{buffer:r}}];if(e==="depth"){const o=a.pipeline,l=t.createBindGroup({layout:o.getBindGroupLayout(0),entries:[...s,{binding:2,resource:a.image.createView()}]}),c=n.beginComputePass({label:`Resolve ${e}`});c.setPipeline(o),c.setBindGroup(0,l),c.dispatchWorkgroups(Math.ceil(this.width/8),Math.ceil(this.height/8)),c.end()}else{const o=a.pipeline,l=t.createBindGroup({layout:o.getBindGroupLayout(0),entries:s}),c=n.beginRenderPass({label:`Resolve ${e}`,colorAttachments:[{view:a.image.createView(),loadOp:"clear",storeOp:"store"}]});c.setPipeline(o),c.setBindGroup(0,l),c.draw(3),c.end()}t.queue.submit([n.finish()]),r.destroy(),a.samples=this.samples,a.revision=this.revision,sc.set(a.image,(sc.get(a.image)??0)+1)}return a.image}async read(e){if(this.compact){const n=this.snapshot([e]),s=n[e],o=this.device.createBuffer({size:s.size,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const l=this.device.createCommandEncoder();return l.copyBufferToBuffer(s,0,o,0,s.size),this.device.queue.submit([l.finish()]),await o.mapAsync(GPUMapMode.READ),{width:this.width,height:this.height,data:new Float32Array(o.getMappedRange().slice(0))}}finally{o.mapState==="mapped"&&o.unmap(),o.destroy(),this.snapshotLeases.delete(s),this.snapshotBuffers.delete(s),s.destroy()}}const t=Hu(e),a=t?this.center:this.accumulation,r=this.device.createBuffer({size:a.size,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST});try{const n=this.device.createCommandEncoder();n.copyBufferToBuffer(a,0,r,0,a.size),this.device.queue.submit([n.finish()]),await r.mapAsync(GPUMapMode.READ);const s=new Float32Array(r.getMappedRange()),o=new Uint32Array(s.buffer),l=e==="id"?new Uint32Array(this.width*this.height*4):new Float32Array(this.width*this.height*4);for(let c=0;c<this.height;c++)for(let u=0;u<this.width;u++){const f=(c*this.width+u)*4,d=(this.height-1-c)*this.width+u,h=d*(t?8:16);if(e==="id")l.set(o.subarray(h,h+4),f);else if(e==="motion")l.set([s[h+4],s[h+5],s[h+7],s[h+7]!==0?3:0],f);else if(t){const p=h+this.width*this.height*8,v=+(s[p+7]>0);if(e==="centerDepth")l.set([s[p+3],0,0,v],f);else{const m=p+(e==="centerPosition"?4:0);l.set([s[m],s[m+1],s[m+2],v],f)}}else{const p=s[h+7],v=p/Math.max(1,this.samples),m=p>0?1/p:0;if(e==="depth")l.set([s[h]*m,0,0,v],f);else if(e==="position")l.set([s[h+4]*m,s[h+5]*m,s[h+6]*m,v],f);else if(e==="roughness")l.set([s[h+1]*m,s[h+2]*m,s[h+3]*m,v],f);else{const y=br(e)===3?h+8:h+12,g=s[y+3],_=g>0?1/g:0;l.set([s[y]*_,s[y+1]*_,s[y+2]*_,g/Math.max(1,this.samples)],f)}}}return{width:this.width,height:this.height,data:l}}finally{r.mapState==="mapped"&&r.unmap(),r.destroy()}}dispose(){const e=[...this.borrowed.values()];this.borrowed.clear();const t=this.displayTexture;this.displayTexture=void 0,this.snapshotGeneration++;const a=[...this.snapshotPool.values()];this.snapshotPool.clear(),a.forEach(n=>this.snapshotBuffers.delete(n));const r=[this.accumulation,this.center,this.scene,this.previousCenter,...a];this.accumulation=this.center=this.scene=this.previousCenter=void 0,this.scenePrimitives=void 0,this.scenePrimitiveOffset=0,this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{e.forEach(n=>n.image.destroy()),t?.destroy(),r.forEach(n=>n?.destroy())})}}class Ng{device;textures=new Map;image;constructor(e){this.device=e}get output(){return this.image}reset(){this.image=void 0}getMemoryBytes(){return[...this.textures.values()].flat().reduce((e,t)=>e+ta(t),0)}retire(e){e.length&&this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>e.forEach(t=>t.destroy()))}dispose(){this.reset(),this.retire([...this.textures.values()].flat()),this.textures.clear()}run(e,t,a,r=e,n=[],s){this.reset();const o=s&&(s.width!==e.width||s.height!==e.height);if(!t.length&&!o)return;const l=m=>{const y=this.device.limits.maxTextureDimension2D;if(!m||!Number.isInteger(m.width)||!Number.isInteger(m.height)||m.width<1||m.height<1||m.width>y||m.height>y)throw new RangeError("Post-process output dimensions must be positive integers within maxTextureDimension2D.");return{width:m.width,height:m.height}};let c=o?l(s):{width:e.width,height:e.height};const u=t.map((m,y)=>c=l(n[y]?.outputSize?n[y].outputSize({...c},{width:r.width,height:r.height}):c)),f=new Set,d=(m,y)=>{const g=`${m.width}:${m.height}:${e.format}`;f.add(g);const _=this.textures.get(g)??[];this.textures.set(g,_);const b=_[0]===y?1:0;return _[b]??=this.device.createTexture({label:`Display post-process ${b}`,size:m,format:e.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST}),_[b]},h=a._output?.getMemory()??e,p=this.device.createCommandEncoder();let v=e;try{if(o){const m=d(s,v);p.copyTextureToTexture({texture:e,origin:{x:s.x??Math.floor((e.width-s.width)/2),y:s.y??Math.floor((e.height-s.height)/2)}},{texture:m},s),v=m}for(let m=0;m<t.length;m++){const y=d(u[m],v);t[m]({device:this.device,encoder:p,input:v,output:y,width:h.width,height:h.height,render:a}),v=y}this.device.queue.submit([p.finish()]),this.image=v}finally{for(const[m,y]of this.textures)f.has(m)||(this.textures.delete(m),this.retire(y))}}}const $g=`
let original=load_originalTex(uv,0).rgb;
let filtered=load_filteredTex(uv,0).rgb;
let foreground=load_foregroundTex(uv,0);
let background=load_backgroundTex(uv,0);

var qb=foreground;
var qa=background;
if(any(filtered!=original)){
let usable=abs(original)>vec3f(0.000001);
let denominator=select(vec3f(1.0),original,usable);
let scale=select(vec3f(1.0),filtered/denominator,usable);
let residual=select(filtered-original,vec3f(0.0),usable);
qb=vec4f(foreground.rgb*scale+residual,foreground.a);

qa=vec4f(background.rgb*scale+residual*background.a,background.a);
}
output.foreground=qb;
output.background=qa;
`,Fg=`
if(globalId.x>=u32(imageSize.x)||globalId.y>=u32(imageSize.y)){return;}
let index=globalId.x+globalId.y*u32(imageSize.x);
out_color[index]=vec4f(in_filtered[index].rgb,in_original[index].a);
`,Yn=new WeakMap;class Gg{device;standardFormat;context;hdr=!1;compatibleHDR;constructor(e,t,a){this.device=t,this.standardFormat=a,this.context=e.getContext("webgpu"),this.context.configure({device:t,format:a,alphaMode:"premultiplied"}),Yn.set(this.context,this)}get format(){return this.hdr?"rgba16float":this.standardFormat}get supportsHDR(){if(this.compatibleHDR!==void 0)return this.compatibleHDR;this.compatibleHDR=!1;let e=null;try{if(e=li().getContext("webgpu"),!e)return!1;e.configure({device:this.device,format:"rgba16float",alphaMode:"premultiplied",colorSpace:"srgb",toneMapping:{mode:"extended"}});const t=e.getConfiguration?.();this.compatibleHDR=t?.format==="rgba16float"&&t.toneMapping?.mode==="extended"}catch{this.compatibleHDR=!1}finally{e?.unconfigure?.()}return this.compatibleHDR}configure(e){const t=e&&this.supportsHDR;t!==this.hdr&&(this.hdr=t,this.context.configure(t?{device:this.device,format:"rgba16float",alphaMode:"premultiplied",colorSpace:"srgb",toneMapping:{mode:"extended"}}:{device:this.device,format:this.standardFormat,alphaMode:"premultiplied"}))}dispose(){Yn.get(this.context)===this&&(Yn.delete(this.context),this.context.unconfigure?.())}}class ca{device;buffer;constructor(e){this.device=e}get(e,t=!1){if(!this.buffer||(t?this.buffer.size!==e:this.buffer.size<e)){const a=this.buffer;this.buffer=this.device.createBuffer({label:"Shared inference input",size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),a&&this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>a.destroy())}return this.buffer}getMemoryBytes(){return this.buffer?.size??0}dispose(){this.buffer?.destroy()}}class Wg{device;texture;constructor(e){this.device=e}get(e,t){if(!this.texture||e>this.texture.width||t>this.texture.height){e=Math.max(e,this.texture?.width??0),t=Math.max(t,this.texture?.height??0);const a=this.texture;this.texture=this.device.createTexture({label:"Shared denoised conversion",size:{width:e,height:t},format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC}),a&&this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>a.destroy())}return this.texture}setRegion(e,t){this.texture&&Ef(this.texture,e,t)}getMemoryBytes(){return ta(this.texture)}dispose(){this.texture?.destroy()}}class jg{release;constructor(e=t=>t()){this.release=e}resources=new Map;get(e,t){let a=this.resources.get(e);return a||(a=t(),a.reserveCapacity?.(),this.resources.set(e,a)),a}getMemoryBytes(){return Array.from(this.resources.values()).reduce((e,t)=>e+(t.getMemoryBytes?.()??0),0)}dispose(){const e=Array.from(this.resources.values());this.resources.clear(),this.release(()=>{for(const t of e)t.dispose()})}}class Hg{queue;pendingMs=0;pending=new Set;constructor(e){this.queue=e}get hasPending(){return this.pending.size>0}available(e){return Math.max(0,e-this.pendingMs)}whenAvailable(){const e=this.pending.values().next().value;return e?e.then(()=>!0):Promise.resolve(!1)}track(e){this.pendingMs+=e;const t=()=>{this.pendingMs=Math.max(0,this.pendingMs-e),this.pending.delete(a),this.pending.size||(this.pendingMs=0)},a=this.queue.onSubmittedWorkDone().then(t,t);this.pending.add(a)}}function Vg(i,e,t=!1,a){const r=new Set,n=new Map;let s,o;return{getSharedMemoryBytes:()=>a?.getMemoryBytes()??0,createTarget(l){const c=e(),u={...c,get presentationComplete(){return c.presentationComplete},get presentationDenoised(){return c.presentationDenoised},label:l,configure(f){n.set(u,{...f}),c.configure(f)},activate(){s=u,t&&i.setBounce(Math.max(1,...Array.from(n.values(),f=>f.bounces))),c.activate()}};return u.synchronizeBackground(o),r.add(u),u},releaseTarget(l){r.delete(l)&&(n.delete(l),l.dispose())},setMeshes:(l,c)=>i.setMeshes(l,c),setLights:l=>i.setLights(l),setBackground(l){o=l,i.setBackground(l);for(const c of r)c.synchronizeBackground(l)},setTextureAtlasBudget:l=>i.setTextureAtlasBudget(l),async readDepthSamples(l,c){return i.setCamera(l),i.readDepthSamples(c,l.aspect)},async pickSurface(l,c,u){return i.setCamera(l),i.pickSurface?.(c,u,l.aspect)},getDiagnostics(){return{...i.getDiagnostics(),...s?.getDiagnostics(),targets:Array.from(r,l=>({label:l.label,...l.getMemory()}))}},dispose(){for(const l of r)l.dispose();r.clear(),n.clear(),i.dispose(),a?.dispose()}}}function Ir(i,e){for(var t=0,a=1/e,r=i;r>0;)t=t+a*(r%e),r=Math.floor(r/e),a=a/e;return t}const qg=16,oc=.125,Ps=2147483648;function Yg(i){return i<16}function Xg(i){const e=i%qg+1;return[(Ir(e,2)-.5)*oc,(Ir(e,3)-.5)*oc]}function Kg(i,e,t,a){const r=Wr(St(),i);for(let n=0;n<16;n+=4)r[n]-=2*e[0]/t*i[n+3],r[n+1]-=2*e[1]/a*i[n+3];return r}const Zg=`
fn hasPreviewJitter()->bool{
return(rtUniform.sceneFeatureFlags& ${Ps}u)!=0u;
}
fn oX(sample:u32,size:vec2f)->vec2f{

if(sample==0u){return rtUniform.jitter;}
return(fract(sample2D(CAMERA_PIXEL)+rtUniform.jitter*size)-.5)/size;
}
`,Mo=8,Jg=1,Qg=32,Da=4,e0=1,t0=16;function wo(i){return Number.isFinite(i)?Math.min(t0,Math.max(e0,Math.round(i))):Da}function Rf(i){return Number.isFinite(i)?Math.min(Qg,Math.max(Jg,Math.round(i))):Mo}const Ye=["webgpu","webgl"],dr=8,lc=16384,an={aovs:{key:"aovs",default:[],kind:"execution",backends:Ye},aovResolution:{key:"aovResolution",default:"render",kind:"execution",backends:Ye},aovSamples:{key:"aovSamples",default:16,kind:"execution",backends:Ye},bounces:{key:"bounces",default:3,kind:"image",backends:Ye},clamping:{key:"clamping",default:0,kind:"image",backends:Ye},bevel:{key:"bevel",default:!0,kind:"image",backends:Ye},bevelSamples:{key:"bevelSamples",default:8,kind:"image",backends:Ye,submit:i=>Rf(i.bevelSamples)},dispersionWavelengths:{key:"dispersionWavelengths",default:3,kind:"image",backends:Ye},radianceCache:{key:"radianceCache",default:!1,kind:"image",backends:["webgpu"],submit:i=>{const e=i.radianceCache??!1;if(typeof e=="boolean")return e;const t=e.shareAcrossRenders!==!1,a=e.maxCachedSamples??dr;return t&&a===dr?!0:{...t?{}:{shareAcrossRenders:!1},...a!==dr?{maxCachedSamples:a}:{}}}},caustics:{key:"caustics",default:void 0,kind:"image",backends:Ye},directLightCandidates:{key:"directLightCandidates",default:4,kind:"image",backends:["webgpu"],submit:i=>i.directLightCandidates==="auto"?"auto":wo(i.directLightCandidates)},alphaBlendStrategy:{key:"alphaBlendStrategy",default:"stochastic",kind:"image",backends:["webgpu"]},transmissiveOutputAlphaMin:{key:"transmissiveOutputAlphaMin",default:1,kind:"image",backends:Ye},samplingPattern:{key:"samplingPattern",default:"sobol",kind:"image",backends:Ye},maxSamples:{key:"maxSamples",default:2048,kind:"sample-cap",backends:Ye},timeBudgetMs:{key:"timeBudgetMs",default:21,kind:"execution",backends:Ye},maxTiles:{key:"maxTiles",default:1/0,kind:"execution",backends:Ye},batchSamples:{key:"batchSamples",default:!1,kind:"execution",backends:Ye}};[...Object.values(an)];function i0(i,e){return Object.fromEntries(Object.values(an).map(t=>[t.key,t.key==="maxSamples"?e:"submit"in t?t.submit(i):i[t.key]]))}function a0(i,e){const t=Object.values(an).filter(a=>a.kind==="image");return JSON.stringify({...Object.fromEntries(t.map(a=>[a.key,i[a.key]])),samples:i.samplingPattern==="zsobol"?i.maxSamples:void 0,...e})}const Ao=15,Eo=16,If=32768,r0=48,Bf=64,n0=0;function Lf(i,e){return`
const CACHE_TTL=96u;
const CACHE_MAX_WRITES=4096u;
const CACHE_MIN_OBSERVATIONS=16u;
const CACHE_FIREFLY_RATIO=1024.0;

struct RadianceCacheCell{
writeKey:atomic<u32>,
readKey:u32,
age:u32,
observations:u32,
indirect:vec3f,
writes:atomic<u32>,
sum:array<atomic<u32>,3>,
}

@group(${i})@binding(${e})var<storage,read_write>radianceCells:array<RadianceCacheCell>;
`}function s0(i,e){return Lf(i,e)+`
@group(${i})@binding(${Eo})var<uniform>radianceCacheSampleLimit:u32;

const CACHE_INVALID=0xffffffffu;
const CACHE_MAX_PROBE=8u;
const CACHE_TRAIN_VERTICES=3u;

struct rH{
slot:u32,
prefix:vec3f,
afterNee:vec3f,
}
var<private>qF:array<rH,CACHE_TRAIN_VERTICES>;
var<private>dl:u32;
var<private>nW:bool;
var<private>kt:bool;

var<private>ug:f32;

var<private>nL:bool;

fn mS(value:u32)->u32{
var x=value;
x=(x^(x>>16u))*0x7feb352du;
x=(x^(x>>15u))*0x846ca68bu;
return x^(x>>16u);
}

fn cacheBeginPath(rgb:bool){
dl=0u;
ug=0.0;
nL=false;

nW=rgb&&am-rtUniform.sampleSequenceOffset<radianceCacheSampleLimit;
kt=false;
if(nW){
let Fg=ag(ar.x,ar.y);
let seed=ag(Fg^rtUniform.sequenceSeed,am);
kt=(mS(seed^0x26cac8fbu)&15u)==0u;
}
}

fn cacheDiscardPath(){
nW=false;
dl=0u;
}

fn cacheTrainingBounces()->i32{

return select(0,i32(CACHE_TRAIN_VERTICES)-1,kt);
}

fn xo(normal:vec3f)->u32{
let a=abs(normal);
var zi=select(1u,0u,a.x>=a.y);
if(a.z>a[zi]){zi=2u;}
var mask=1u<<zi;
let other1=(zi+1u)%3u;
let FP=(zi+2u)%3u;
let middle=select(FP,other1,a[other1]>=a[FP]);
let edge=(a[zi]+a[middle])*0.7071067812;
if(edge>a[zi]){mask|=1u<<middle;}
let corner=(a.x+a.y+a.z)*0.5773502692;
if(corner>max(a[zi],edge)){mask=7u;}
let CO=(vec3u(mask)&vec3u(1u,2u,4u))!=vec3u(0u);
let wu=select(vec3u(1u),select(vec3u(0u),vec3u(2u),normal>=vec3f(0.0)),CO);
return wu.x+3u*wu.y+9u*wu.z;
}

fn zX(position:vec3f)->u32{
let GW=distance(position,cameraUniform.viewInv[3].xyz)*cameraUniform.metersPerUnit;
return u32(clamp(floor(log2(max(GW/4.0,1.0))),0.0,6.0));
}

fn vM(level:u32)->f32{
return 0.25*f32(1u<<level)/cameraUniform.metersPerUnit;
}

fn wm(position:vec3f,face:vec3f,path:ptr<function,Path>){
let pdf=(*path).scatteringPdf;
if((*path).scatteringIsDelta||!(pdf>0.0)){return;}
let d=distance(position,(*path).ray.o);
let cosine=max(abs(dot(face,(*path).ray.d)),1e-4);
ug+=sqrt(d*d/(pdf*cosine));
}

fn Bt(position:vec3f)->bool{
return ug>=vM(zX(position));
}

fn CF(position:vec3f,face:vec3f,path:ptr<function,Path>,atBounceLimit:bool)->bool{
if(!Bt(position)||(nL&&!atBounceLimit)){return false;}
nL=true;
return Bs(position,face,path);
}

fn cacheKey(position:vec3f,face:vec3f,direction:vec3f)->u32{
let axis=xo(select(face,-face,dot(face,direction)>0.0));
let level=zX(position);
let xyz=bitcast<vec3u>(vec3i(floor(position/vM(level))));
let hash=mS(xyz.x^mS(xyz.y^mS(xyz.z^mS(level))));

return(hash&0xffffffe0u)|(axis+1u);
}

fn DC(key:u32)->u32{
let mask=arrayLength(&radianceCells)-1u;
let first=mS(key)&mask;
loop{
var empty=CACHE_INVALID;

for(var probe=0u;probe<CACHE_MAX_PROBE;probe++){
let slot=(first+probe)&mask;
let resident=atomicLoad(&radianceCells[slot].writeKey);
if(resident==key){return slot;}
if(resident==0u&&empty==CACHE_INVALID){empty=slot;}
}
if(empty==CACHE_INVALID){return CACHE_INVALID;}
let CH=atomicCompareExchangeWeak(&radianceCells[empty].writeKey,0u,key);
if(CH.exchanged||CH.old_value==key){return empty;}
}
}

fn xp(position:vec3f,face:vec3f,path:ptr<function,Path>){
if(dl>=CACHE_TRAIN_VERTICES){return;}
let slot=DC(cacheKey(position,face,(*path).ray.d));
if(slot==CACHE_INVALID){return;}
qF[dl]=rH(slot,(*path).beta,(*path).li);
dl++;
}

fn Bs(position:vec3f,face:vec3f,path:ptr<function,Path>)->bool{
let key=cacheKey(position,face,(*path).ray.d);
let mask=arrayLength(&radianceCells)-1u;
let first=mS(key)&mask;
for(var probe=0u;probe<CACHE_MAX_PROBE;probe++){
let slot=(first+probe)&mask;
if(radianceCells[slot].readKey==key&&radianceCells[slot].observations>=CACHE_MIN_OBSERVATIONS){

(*path).li+=(*path).beta*radianceCells[slot].indirect;
return true;
}
}
return false;
}

fn pL(slot:u32,channel:u32,value:f32){
if(value==0.0){return;}
var bits=atomicLoad(&radianceCells[slot].sum[channel]);
loop{
let next=bitcast<u32>(bitcast<f32>(bits)+value);
let result=atomicCompareExchangeWeak(&radianceCells[slot].sum[channel],bits,next);
if(result.exchanged){return;}
bits=result.old_value;
}
}

fn zG(li:vec3f){
for(var i=0u;i<dl;i++){
let observation=qF[i];
let slot=observation.slot;
let yV=max(li-observation.afterNee,vec3f(0.0))/max(observation.prefix,vec3f(1e-12));
if(!all(yV>=vec3f(0.0))||!all(yV<vec3f(3.402823e38))){continue;}
let writes=atomicAdd(&radianceCells[slot].writes,1u);
if(writes>=CACHE_MAX_WRITES){continue;}
var value=yV;
if(radianceCells[slot].observations>=CACHE_MIN_OBSERVATIONS){
let mean=radianceCells[slot].indirect;
let limit=CACHE_FIREFLY_RATIO*max(mean.x,max(mean.y,mean.z));
let peak=max(yV.x,max(yV.y,yV.z));

if(limit>0.0&&peak>limit){value*=limit/peak;}
}
pL(slot,0u,value.x);
pL(slot,1u,value.y);
pL(slot,2u,value.z);
}
}
`}function o0(){return Lf(0,n0)+`
@compute@workgroup_size(${Bf})
fn updateRadianceCache(@builtin(global_invocation_id)id:vec3u){
let slot=id.x;
if(slot>=arrayLength(&radianceCells)){return;}
let key=atomicLoad(&radianceCells[slot].writeKey);
if(key==0u){return;}
let added=min(atomicExchange(&radianceCells[slot].writes,0u),CACHE_MAX_WRITES);
if(added==0u){
radianceCells[slot].age++;
if(radianceCells[slot].age<CACHE_TTL){return;}
atomicStore(&radianceCells[slot].writeKey,0u);
radianceCells[slot].readKey=0u;
radianceCells[slot].age=0u;
radianceCells[slot].observations=0u;
radianceCells[slot].indirect=vec3f(0.0);
return;
}
let r=bitcast<f32>(atomicExchange(&radianceCells[slot].sum[0],0u));
let g=bitcast<f32>(atomicExchange(&radianceCells[slot].sum[1],0u));
let b=bitcast<f32>(atomicExchange(&radianceCells[slot].sum[2],0u));
let Dc=vec3f(r,g,b)/f32(added);

if(!all(Dc<=vec3f(3.402823e38))){return;}
let weight=select(1.0,1.0-0.88,radianceCells[slot].readKey==key);
radianceCells[slot].indirect=mix(radianceCells[slot].indirect,Dc,weight);
radianceCells[slot].readKey=key;
radianceCells[slot].age=0u;

radianceCells[slot].observations=min(radianceCells[slot].observations+added,CACHE_MIN_OBSERVATIONS);
}
`}const Rs=If*r0;function l0(i,e,t){return i.maxStorageBuffersPerShaderStage>=10+Number(e)+Number(t)&&i.maxStorageBufferBindingSize>=Rs&&i.maxBufferSize>=Rs}class c0{device;shared=new Map;targets=new Map;idle;updatePipeline;constructor(e){this.device=e}select(e,t,a){const r=this.targets.get(e);if(r?.key===t&&r.shared===a)return r;let n=a?this.shared.get(t):void 0;if(!n){const{device:s}=this,o="Radiance cache update",l=this.updatePipeline??=s.createComputePipeline({label:o,layout:"auto",compute:{module:s.createShaderModule({label:o,code:o0()}),entryPoint:"updateRadianceCache"}}),c=s.createBuffer({label:"Radiance cache cells",size:Rs,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),u=s.createBindGroup({layout:l.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:c}}]});n={buffer:c,updateGroup:u,key:t,shared:a,users:0,needsClear:!1,metersPerUnit:1},a&&this.shared.set(t,n)}return n===this.idle&&(this.idle=void 0),this.release(e),this.targets.set(e,n),n.users++,n}release(e){const t=this.targets.get(e);if(t&&(this.targets.delete(e),!(--t.users>0))){if(!t.shared){t.buffer.destroy();return}this.idle&&(this.idle.buffer.destroy(),this.shared.delete(this.idle.key)),this.idle=t}}invalidate(){for(const e of this.shared.values())e.needsClear=!0;for(const e of this.targets.values())e.needsClear=!0}prepare(e,t,a){t.metersPerUnit!==a&&(t.metersPerUnit=a,t.needsClear=!0),t.needsClear&&(e.clearBuffer(t.buffer),t.needsClear=!1)}update(e,t,a){const r=e.beginComputePass({label:"Radiance cache update",...a?{timestampWrites:{querySet:a,endOfPassWriteIndex:1}}:{}});r.setPipeline(this.updatePipeline),r.setBindGroup(0,t.updateGroup),r.dispatchWorkgroups(If/Bf),r.end()}dispose(){for(const e of this.shared.values())e.buffer.destroy();for(const e of this.targets.values())e.shared||e.buffer.destroy();this.shared.clear(),this.targets.clear(),this.idle=void 0,this.updatePipeline=void 0}}const ct={USE_ENVMAP:1,...Xs,HAS_THIN_FILM:2**10,HAS_COAT:2**11,HAS_FUZZ:2**12,HAS_SUBSURFACE:2**13,HAS_SHADOW_CATCHER:2**14};function Of(i){let e=0;for(const[t,a]of Object.entries(ct))i[t]&&(e|=a);return e}const Ua={transmission:1,metal:2},lt={SphereLight:1,RectLight:2,SpotLight:4,DirectionalLight:8,emissive:16,DiskLight:32,CylinderLight:64},Co=3,Df=127;function u0(i,e){let t=e>0?lt.emissive:0;for(const a of i)switch(a){case"SphereLight":t|=lt.SphereLight;break;case"RectLight":t|=lt.RectLight;break;case"SpotLight":t|=lt.SpotLight;break;case"DirectionalLight":t|=lt.DirectionalLight;break;case"DiskLight":t|=lt.DiskLight;break;case"CylinderLight":t|=lt.CylinderLight;break}return t}function f0(i,e){return(i.SCENE_CAPABILITIES&e.SCENE_CAPABILITIES)===e.SCENE_CAPABILITIES&&(i.MATERIAL_CAPABILITIES&e.MATERIAL_CAPABILITIES)===e.MATERIAL_CAPABILITIES&&(i.LIGHT_CAPABILITIES&e.LIGHT_CAPABILITIES)===e.LIGHT_CAPABILITIES}function cc(i,e){let t=Of(i)|(e?.SCENE_CAPABILITIES??0);const a=Ua.metal|Number(i.MATERIAL_CAPABILITIES??0)|(e?.MATERIAL_CAPABILITIES??0),r=ct.HAS_COAT|ct.HAS_FUZZ;return(t&r)!==0&&(t|=r),{SCENE_CAPABILITIES:t,MATERIAL_CAPABILITIES:a,LIGHT_CAPABILITIES:Number(i.LIGHT_CAPABILITIES??0)|(e?.LIGHT_CAPABILITIES??0)}}const Uf=256;function h0(i){return{NUM_MAPS:Math.max(Uf,Number(i.NUM_MAPS??0)),TLAS_STACK_SIZE:Tr,BLAS_STACK_SIZE:Tr,NUM_UNIFORM_LIGHTS:64,POSITION_OFF:0,SAMPLING_PATTERN:i.SAMPLING_PATTERN??0,BEVEL_SAMPLES:i.BEVEL_SAMPLES??8,HAS_ALPHA:!0,HAS_ALPHA_MASK:!0,HAS_ALPHA_BLEND:!0,HAS_MEDIUM:!0,HAS_BEVEL:i.HAS_BEVEL??!1,USE_UV1:!0,USE_ANISOTROPY_DIRECTIONS:!0,USE_COAT_NORMAL_FRAMES:!0,USE_MATERIALX_NORMAL_MAPS:!0,USE_UDIM_MAPS:!0,SPECTRAL:i.SPECTRAL??!1,USE_RR:!0,RR_MAX:12,...Object.fromEntries(Object.keys(ct).map(e=>[e,!0])),SCENE_CAPABILITIES:Object.values(ct).reduce((e,t)=>e|t,0),MATERIAL_CAPABILITIES:Co,LIGHT_CAPABILITIES:Df}}const uc=new WeakMap;let d0=1;function ua(i){let e=uc.get(i);return e===void 0&&(e=d0++,uc.set(i,e)),e}function zf(i){const e=new Uint32Array(i.buffer),t=new Int32Array(i.buffer),a=new Uint32Array((i.instancesBuffer?.byteLength??0)/160);if(!i.buffer.byteLength){for(let n=0;n<a.length;n++)a[n]=n;return a}function r(n){const s=n*4,o=t[s+3];if(o>=0)r(n+2),r(o);else for(let l=0;l<-o;l++)a[e[s+8+l*4]]=e[s+10+l*4]}return a.length&&r(0),a}function p0(i,e){const t=new Float32Array(16),a=St();bi(a,i.transform),mr(t,e,a);const r=i.transform,n=Math.hypot(r[8],r[9],r[10]);return{viewProjection:t,cameraEye:new Float32Array([r[12],r[13],r[14],1]),cameraForward:new Float32Array([-r[8]/n,-r[9]/n,-r[10]/n,0])}}function m0(i,e,t,a){const r=new Float32Array(i.buffer,i.byteOffset,i.length);r.fill(0,0,16),r.fill(0,44,52),a&&r.set(a.viewProjection);let n=2166136261;for(const s of new Uint32Array(new Float32Array(Array.from(t)).buffer))n=Math.imul(n^s,16777619)>>>0;i[18]=n,r.set(e.viewProjection,20),r.set(e.cameraEye,36),r.set(e.cameraForward,40),a?.cameraEye&&a.cameraForward&&(r.set(a.cameraEye,44),r.set(a.cameraForward,48))}function g0(i,e,t,a,r,n,s,o=!0,l=t.getProjectionMatrix(a/r)){const c=zf(e),u=i.instances,f=n.captureDeformation?new Map(i.geometries.map(R=>[ua(R),R.version])):void 0,d=n.captureDeformation?new Map(i.geometries.map(R=>[ua(R),R.position.array])):void 0,h={width:a,height:r,...p0(t,l),instances:[],geometryPositions:d,geometryVersions:f},p=[];for(let R=0;R<c.length;R++){const B=c[R],D=i.instanceBindings[u instanceof Ei?u.bindingIndices[B]:B].mesh,I=D.geometry;p.push({object:Fi(D.aovId),instance:u instanceof Ei?u.localIndices[B]:0,topology:ua(I)+I.topologyVersion*4294967296,vertices:I.version,geometry:ua(I),transform:new Float32Array(wi(u,B).transform)})}h.instances=p;const v=52+c.length*24,m=v+i.materials.length,y=s?.length??e.buffer.byteLength/16+i.blases.reduce((R,B)=>R+B.bvh.buffer.byteLength/16,0),g=new Set;p.forEach(R=>{const B=n.match(h,R);B&&B.vertices!==R.vertices&&n.positions(h,R.geometry)&&g.add(R.geometry)});const _=o||g.size>0?y:0,b=new Map;let x=0;for(const R of g){b.set(R,m+_+x);const B=i.geometries.find(U=>ua(U)===R);x+=B.position.array.length}const w=new Uint32Array(m+_+x),S=new Float32Array(w.buffer);w[16]=v,w[17]=m,m0(w,h,l,n.previous(h));const M=new Set;for(const R of i.instanceBindings){const B=Fi(R.mesh.aovId);if(M.has(B))throw new Error("AOV object IDs must be unique");M.add(B)}p.forEach((R,B)=>{const U=52+B*24;w[U]=R.object,w[U+1]=R.instance;const D=n.match(h,R),I=St();if(D&&(D.vertices===R.vertices||n.positions(h,R.geometry))&&bi(I,R.transform)){const z=St();mr(z,D.transform,I),S.set(Array.from(z),U+4),w[U+2]=1,D.vertices!==R.vertices&&(w[U+3]=b.get(R.geometry),S.set(D.transform,U+4))}});const E=new Set;i.materials.forEach((R,B)=>{const U=Fi(R.aovId);if(E.has(U))throw new Error("AOV material IDs must be unique");E.add(U),w[v+B]=U});const P=()=>{for(const[R,B]of b){const U=n.positions(h,R);S.set(U,B)}};if(!o)return P(),{words:w,frame:h};if(w.fill(4294967295,m),s)return w.set(s,m),P(),{words:w,frame:h};let T=e.buffer.byteLength/16;return i.blases.forEach((R,B)=>{const U=new Uint32Array(R.bvh.buffer),D=i.geometries[B].indexArray,I=new Map;for(let C=0;C<D.length/3;C++)I.set(`${D[C*3]},${D[C*3+1]},${D[C*3+2]}`,C);for(let C=0;C<U.length/4;C++){const $=I.get(`${U[C*4]},${U[C*4+1]},${U[C*4+2]}`);$!==void 0&&(w[m+T+C]=$)}const z=R.bvh.triangleIds;if(z)for(let C=0;C<z.length;C+=2)w[m+T+z[C]]=z[C+1];T+=U.length/4}),P(),{words:w,frame:h}}function v0(i,e,t){const a=t.subarray(0,4);if(a.length!==4||a.some(u=>!Number.isInteger(u)||u<0||u>65535))return;const r=a[0]+a[1]*65536-1,n=a[2]+a[3]*65536-1;if(r===-1&&n===-1)return null;const s=zf(e)[r];if(s==null)return;const o=i.instances,l=i.instanceBindings[o instanceof Ei?o.bindingIndices[s]:s],c=i.materials[n];if(!(!l||!c))return{object:l.mesh.aovId,material:c.aovId,instance:o instanceof Ei?o.localIndices[s]:0}}function _0(i,e=!1){const t=l=>i.some(c=>!!c[l]);let a=!1;for(const l of i)if(l.color){for(const c of l.color.array)if(!(c>=0&&c<=1)){a=!0;break}}let r=e?6:4;const n=[0,3,r,r,r,r,-1];(t("uv")||t("uv1"))&&(r+=2),n[3]=t("uv1")?r:n[2],t("uv1")&&(r+=2),n[4]=r,t("color")&&(r+=a?3:1),n[5]=r,t("tangent")&&r++;const s=["POSITION","NORMAL","UV","UV1","COLOR","TANGENT"],o={ATTR_STRIDE:r,USE_UV:t("uv")||t("uv1"),USE_VERTEX_COLOR:t("color"),COLOR_FLOAT:a,NORMAL_FLOAT:e,HAS_VERTEX_UV:t("uv")||t("uv1"),HAS_VERTEX_TANGENT:t("tangent"),HAS_TRIANGLE_MATERIAL:t("materialIndex"),MATERIALINDEX_OFF:0};return s.forEach((l,c)=>{o[l+"_OFF"]=n[c]}),{stride:r,offsets:n,constants:o}}function kf(i,e,t,a,r){const n=Math.abs(i)+Math.abs(e)+Math.abs(t);if(!n)return 1<<r-1|1<<r*2-1;if(i/=n,e/=n,t<0){const o=i;i=(1-Math.abs(e))*(o<0?-1:1),e=(1-Math.abs(o))*(e<0?-1:1)}const s=(1<<r)-1;return(Math.round(i*a)&s|(Math.round(e*a)&s)<<r)>>>0}function y0(i,e,t){return kf(i,e,t,32767,16)}function fc(i,e,t,a){const r=a>1.5?3:a<0?2:a>0?1:0;return(kf(i,e,t,16383,15)|r<<30)>>>0}function hc(i,e,t,a,r,n,s=r,o=!1,l=!1,c=!1){const u=new Float32Array(e.buffer,e.byteOffset,e.length),f=i.position.array,d=i.normal.array,h=i.tangent,p=i.uv,v=i.uv1??p,m=i.color,y=h?.array,g=h?.itemSize??0,_=g===4||js(i)?0:2,b=p?.array,x=v?.array,w=m?.array,S=a[2],M=a[3],E=a[4],P=a[5];for(let T=r,R=r+n,B=s*t;T<R;T++,B+=t){if(u[B]=f[T*3],u[B+1]=f[T*3+1],u[B+2]=f[T*3+2],c?(u[B+3]=d[T*3],u[B+4]=d[T*3+1],u[B+5]=d[T*3+2]):e[B+3]=y0(d[T*3],d[T*3+1],d[T*3+2]),P<t){const U=T*g;e[B+P]=y?fc(y[U],y[U+1],y[U+2],g===4?y[U+3]:_):fc(0,0,0,0)}if(!o&&(S<E&&(u[B+S]=b?.[T*2]??0,u[B+S+1]=b?.[T*2+1]??0,u[B+M]=x?.[T*2]??0,u[B+M+1]=x?.[T*2+1]??0),E<P)){const U=w?.[T*3]??1,D=w?.[T*3+1]??1,I=w?.[T*3+2]??1;l?(u[B+E]=U,u[B+E+1]=D,u[B+E+2]=I):e[B+E]=(Math.round(U*255)|Math.round(D*255)<<8|Math.round(I*255)<<16|4278190080)>>>0}}}function b0(i,e,t,a,r){const n=new Uint32Array(t);for(let s=0;s<n.length/4;s++){const o=n[s*4];a[r+s]=i.materialIndex&&o<i.vertexCount?(e[go(i,o,e.length)]??0)+1:0}}const x0=Symbol.for("mutracer.internal.causticDiagnostics"),S0=globalThis,at=S0[x0]??={debugGroup:-1};let Nf,dc;const Bi=()=>Nf;function M0(){return dc??=Bt(()=>import("./WGPUCaustics-Bpt7tWGP.js"),__vite__mapDeps([5,1]),import.meta.url).then(i=>Nf=i).catch(i=>{throw dc=void 0,new Error("Failed to load the WebGPU caustics renderer.",{cause:i})})}let w0;function $f(){return w0}function A0(i,e=1){if(i.type==="DirectionalLight")return ut(i.color)*i.intensity*Math.PI*e*e;if(i.type==="RectLight")return vs(i)*(i.spread<=.001?1/Math.PI:Math.sin(Math.PI*.5*i.spread)**2);if(i.type!=="SpotLight")return vs(i);const t=Math.cos(i.outerAngle*Math.PI/180),a=Math.cos(Math.min(i.innerAngle,i.outerAngle)*Math.PI/180),r=128,n=128;let s=0;for(let l=0;l<r;l++)for(let c=0;c<n;c++){const u=1-(1-t)*(l+.5)/r,f=a>t?Math.min(1,Math.max(0,(u-t)/(a-t))):1,d=i.iesProfile?.sampleBaked(Math.acos(u),2*Math.PI*(c+.5)/n-Math.PI)??1;s+=f*f*(3-2*f)*d}return s*=2*Math.PI*(1-t)/(r*n),ut(i.color)*(i.radius===0?i.intensity:Kr(i)*Xr(i)/4)*s}function E0(i,e,t=1,a=0){const r=i.map((c,u)=>({sourceType:2,sourceIndex:u,weight:A0(c,t)}));e.forEach((c,u)=>r.push({sourceType:3,sourceIndex:u,weight:Math.PI*c.area*c.samplingLuminance})),a>0&&r.push({sourceType:1,sourceIndex:0,weight:a*Math.PI*t*t});const n=vo(r),s=n.pmfs.length,o=new Float32Array(s*8),l=new Uint32Array(o.buffer);for(let c=0;c<s;c++)l.set(n.choices.subarray(c*4,c*4+4),c*8),o[c*8+4]=n.pmfs[c];return{data:o,count:s,totalPower:n.totalWeight}}const Ff=i=>i.graph?Object.keys(i.graph.terminal):void 0,C0=["baseDiffuseRoughness","emissionColor","emissionLuminance"];function Br(i,e=Ff){return(e(i)??[]).some(t=>!C0.includes(t))}const T0=Vr().find(i=>i.name==="_padding2").offset/4;function P0(i,e,t=Ff){return e.forEach((a,r)=>{const n=r*It+T0;i[n]=Math.floor(i[n])+(Br(a,t)?.5:0)}),i}const R0=.1;function Gf(i){return i.baseWeight*(1-i.baseMetalness)*(1-i.transmissionWeight)<=1e-6&&i.subsurfaceWeight<=0&&i.fuzzWeight<=0&&i.coatWeight<=0&&i.specularRoughness<=R0}const To=i=>!Br(i)&&Gf(i),pc=new WeakMap;function I0(i){const e=pc.get(i),t=i.position.array;if(e&&e.version===i.version&&e.positions===t)return e.bounds;const a=_o(i),r=[$e(a[0]),$e(a[1])];return pc.set(i,{version:i.version,positions:t,bounds:r}),r}function Is(i,e=To){const t=[],a=St(),r=Ce();for(const n of i){if(!n.materials.some(u=>e(u)))continue;const s=I0(n.geometry),o=s[0],l=s[1];if(!Number.isFinite(o[0])||!Number.isFinite(l[0]))continue;let c=0;for(const u of n.materials)e(u)&&(c=Math.max(c,Math.abs(u.displacementBias)+(u.displacementMap?Math.abs(u.displacementScale):0)));for(let u=0;u<Zt(n);u++){const f=[1/0,1/0,1/0],d=[-1/0,-1/0,-1/0];Ar(n,u,a);for(let h=0;h<8;h++){for(let p=0;p<3;p++)De(r,p,h&1<<p?l[p]+c:o[p]-c);Fs(r,r,a);for(let p=0;p<3;p++)f[p]=Math.min(f[p],L(r,p)),d[p]=Math.max(d[p],L(r,p))}t.push([(f[0]+d[0])*.5,(f[1]+d[1])*.5,(f[2]+d[2])*.5,Math.hypot(d[0]-f[0],d[1]-f[1],d[2]-f[2])*.501])}}return t}function B0(i,e=To){const t=Is(i,e);if(!t.length)return[0,0,0,0];const a=[1/0,1/0,1/0],r=[-1/0,-1/0,-1/0];for(const o of t){const l=[o[0],o[1],o[2]];for(let c=0;c<3;c++)a[c]=Math.min(a[c],l[c]-o[3]),r[c]=Math.max(r[c],l[c]+o[3])}const n=a.map((o,l)=>(o+r[l])*.5);let s=0;for(const o of t)s=Math.max(s,Math.hypot(o[0]-n[0],o[1]-n[1],o[2]-n[2])+o[3]);return[n[0],n[1],n[2],s]}function L0(i,e=To){return i.some(t=>t.materials.some(a=>e(a)&&xa(a)==="blend"))}class O0{blases=new WeakMap;parts=[];tlasRecords=-1;combined;get(e,t,a=t.buffer.byteLength/16){const r=e.blases.map((s,o)=>{const l=e.geometries[o],c=l.indexArray,u=s.bvh.buffer,f=s.bvh.triangleIds,d=this.blases.get(u);if(d&&d.geometry===l&&d.indices===c&&d.topology===l.topologyVersion&&d.triangleIds===f)return d.ids;const h=new Uint32Array(u),p=new Uint32Array(h.length/4).fill(gr);if(D0(h,c,p),f)for(let v=0;v<f.length;v+=2)p[f[v]]=f[v+1];return this.blases.set(u,{geometry:l,indices:c,topology:l.topologyVersion,triangleIds:f,ids:p}),p}),n=a;if(!this.combined||this.tlasRecords!==n||r.length!==this.parts.length||r.some((s,o)=>s!==this.parts[o])){const s=new Uint32Array(n+r.reduce((l,c)=>l+c.length,0)).fill(gr);let o=n;for(const l of r)s.set(l,o),o+=l.length;this.combined=s,this.parts=r,this.tlasRecords=n}return this.combined}}function D0(i,e,t){const a=e.length/3;let r=0;for(let l=0;l<e.length;l+=3)e[l]>=r&&(r=e[l]+1);const n=new Uint32Array(r+1);for(let l=0;l<a;l++)n[e[l*3]+1]++;for(let l=0;l<r;l++)n[l+1]+=n[l];const s=new Uint32Array(a*3),o=n.slice(0,r);for(let l=0;l<a;l++){const c=o[e[l*3]]++*3;s[c]=e[l*3+1],s[c+1]=e[l*3+2],s[c+2]=l}for(let l=0;l<t.length;l++){const c=i[l*4];if(c>=r)continue;const u=i[l*4+1],f=i[l*4+2];for(let d=n[c+1]*3;(d-=3)>=n[c]*3;)if(s[d]===u&&s[d+1]===f){t[l]=s[d+2];break}}}function mc(i){const e=i.ambient[0]*.2126+i.ambient[1]*.7152+i.ambient[2]*.0722;return 4*Math.PI*(i.intensity+Math.max(0,e))}const Lr=24,U0=Lr+12;function z0({count:i,hasNoise:e,data:t}){const a=11754943508222875e-54;if(i!==1||e||t[20]<a||t[21]!==0||t[23]!==0)return!1;for(let r=0;r<3;r++)for(let n=0;n<3;n++){const s=t[r*4+n];if(n===r?Math.abs(s)<a:s!==0)return!1}return!0}const Or=8,Xn=200,gc=6;function Wf(i){const e={outputSize:new Float32Array(i,0,2),sampleCount:new Float32Array(i,8,1),reflectedMetalGuides:new Uint32Array(i,12,1),scaleOffset:new Float32Array(i,16,4),lightsCount:new Int32Array(i,32,1),transmissiveOutputAlphaMin:new Float32Array(i,36,1),jitter:new Float32Array(i,40,2),backgroundColor:new Float32Array(i,48,4),groundedBackgroundParams:new Float32Array(i,64,4),groundedBackgroundCenter:new Float32Array(i,80,2),blasOffset:new Int32Array(i,88,1),isEmpty:new Int32Array(i,92,1),bevel:new Int32Array(i,96,1),dispersionWavelengths:new Int32Array(i,100,1),envLightPmf:new Float32Array(i,104,1),lightChoiceCount:new Int32Array(i,108,1),lightWeightTotal:new Float32Array(i,112,1),lightSamplingTextureWidth:new Int32Array(i,116,1),lightChoiceTexelOffset:new Int32Array(i,120,1),bounces:new Int32Array(i,124,1),varianceMoments:new Int32Array(i,128,1),adaptiveSampling:new Int32Array(i,132,1),clamping:new Float32Array(i,136,1),directLightCandidates:new Int32Array(i,140,1),backgroundFlags:new Int32Array(i,144,1),loopUnrollGuard:new Uint32Array(i,148,1),sceneFeatureFlags:new Uint32Array(i,152,1),sequenceSeed:new Uint32Array(i,156,1),zSobolLogSPP:new Uint32Array(i,160,1),sampleSequenceOffset:new Uint32Array(i,164,1),shadowCatcherChoiceOffset:new Int32Array(i,168,1),shadowCatcherChoiceCount:new Int32Array(i,172,1),environmentRotation:new Float32Array(i,176,16),backgroundMapTransform:new Float32Array(i,240,4),backgroundMapRotation:new Float32Array(i,256,16)};return e.loopUnrollGuard[0]=4,e.environmentRotation.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),e.backgroundMapRotation.set([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]),e.backgroundMapTransform.set([1,0,1,0]),e.bevel[0]=1,e.dispersionWavelengths[0]=3,{buffer:i,views:e}}const Qi=320;function jf(i=!1){const e=Wf(new ArrayBuffer(Qi+(i?32:0)));return{...e,vertexLayout:i?new Int32Array(e.buffer,Qi,8):void 0}}function k0(){const i=Qi+16,e=Or*Lr,t=Wf(new ArrayBuffer(i+e*4));return{...t,views:{...t.views,volumeCount:new Int32Array(t.buffer,Qi,1),volumeRecords:new Float32Array(t.buffer,i,e)}}}function N0(i,e,t,a){const{count:r,hasNoise:n,data:s}=e;if(n)throw new RangeError("Analytic volumes cannot represent noise or edge fade.");const o=r?k0():void 0,l=o?{...o,vertexLayout:void 0}:jf(a);if(new Uint8Array(l.buffer,0,Qi).set(new Uint8Array(i.buffer,0,Qi)),delete t.HAS_VOLUMES,delete t.SINGLE_VOLUME_BOX,o){o.views.volumeCount[0]=r;for(let c=0;c<r;c++){const u=c*U0;o.views.volumeRecords.set(s.subarray(u,u+Lr),c*Lr)}t.HAS_VOLUMES=!0,z0(e)&&(t.SINGLE_VOLUME_BOX=!0)}return l}function $0(i,e,t,a){mo(i);const r=i.length,n=new Float32Array(r*gc*4);function s(l,c){for(let u=0;u<3;u++)n[u+l*4]=L(c,u)}const o={DirectionalLight:so,SphereLight:oo,RectLight:lo,SpotLight:co,DiskLight:uo,CylinderLight:fo};for(let l=0;l<r;l++){const c=i[l],u=$e(c.transform),f=c.color,d=c.intensity,h=l*gc;s(h,[u[12],u[13],u[14]]),n[h*4+3]=o[c.type];const p=c.type==="SpotLight"?Kr(c):c.type==="DiskLight"?Ji(d,Ki(c),c.normalize):c.type==="CylinderLight"?Ji(d,Zi(c),c.normalize):d;if(s(h+1,[f[0]*p,f[1]*p,f[2]*p]),c.type==="RectLight")n[(h+1)*4+3]=ho(c),s(h+2,wr(c,0)),n[(h+2)*4+3]=c.spread,s(h+3,wr(c,1));else if(c.type==="SphereLight")n[(h+1)*4+3]=po(c),n[(h+2)*4+3]=c.radius;else if(c.type==="DiskLight"){const v=ni(c);n[(h+1)*4+3]=Ki(c),s(h+2,v.x.map(m=>m*c.radius)),n[(h+2)*4+3]=c.radius,s(h+3,v.y.map(m=>m*-c.radius))}else if(c.type==="CylinderLight"){const v=ni(c);n[(h+1)*4+3]=Zi(c),s(h+2,v.x.map(m=>m*c.length)),n[(h+2)*4+3]=c.radius,s(h+3,v.y.map(m=>m*c.radius))}else c.type==="SpotLight"?(n[(h+1)*4+3]=Xr(c),s(h+2,Mr(c)),n[(h+2)*4+3]=c.radius,s(h+3,[Math.cos(c.outerAngle*Math.PI/180),Math.cos(Math.min(c.innerAngle,c.outerAngle)*Math.PI/180),0])):c.type==="DirectionalLight"&&s(h+2,Mr(c));n[(h+3)*4+3]=c.type==="SpotLight"?a(l)??-1:e[l]??-1,n[(h+4)*4]=t[l]??0,s(h+5,ni(c).x)}return n}const Kn=50,Ga=20,yi=3;function Hf(i,e=Ga){return Math.min(e,Math.max(1,Number.isNaN(i)?1:Math.round(i)))}function Vf(i){const e={sobol:0,zsobol:1,random:2}[i];if(e===void 0)throw new Error(`Unknown sampling pattern: ${i}`);return e}function F0(i){return Number.isFinite(i)?Math.min(16,Math.max(0,Math.ceil(Math.log2(Math.max(1,i))))):16}const G0=[[0,1,2,3],[0,1,3,2],[0,2,1,3],[0,2,3,1],[0,3,2,1],[0,3,1,2],[1,0,2,3],[1,0,3,2],[1,2,0,3],[1,2,3,0],[1,3,2,0],[1,3,0,2],[2,1,0,3],[2,1,3,0],[2,0,1,3],[2,0,3,1],[2,3,0,1],[2,3,1,0],[3,1,2,0],[3,1,0,2],[3,2,1,0],[3,2,0,1],[3,0,2,1],[3,0,1,2]].map(i=>i.reduce((e,t,a)=>e|t<<2*a,0)),W0=Array.from({length:6},(i,e)=>G0.slice(e*4,e*4+4).reduce((t,a,r)=>t|a<<r*8,0)>>>0),j0=[[1,2863311530],[2,3435973836],[4,4042322160],[8,4278255360],[16,4294901760]];function H0(){return{USE_BACKGROUND:!1,USE_BACKGROUND_MAP:!1,USE_GROUNDED_BACKGROUND:!1,SAMPLING_PATTERN:0,BEVEL_SAMPLES:Mo}}function V0(i,e,t={}){return{TLAS_STACK_SIZE:Ca(i,Number(t.TLAS_STACK_SIZE??0)),BLAS_STACK_SIZE:Ca(e,Number(t.BLAS_STACK_SIZE??0),32)}}function q0(i,e,t=Ga){i.bounces[0]=Hf(e.bounces,t),i.bevel[0]=Number(e.bevel),i.dispersionWavelengths[0]=e.dispersionWavelengths,i.directLightCandidates[0]=wo(e.directLightCandidates)}function Y0(i,e,t){const a=Vf(i);return{code:a,logSPP:F0(a===1?e-1:e),seed:t>>>0}}function X0(i,e){i.sequenceSeed[0]=e.seed,i.zSobolLogSPP[0]=e.logSPP}function K0(i,e,t,a,r=new Ia,n,s,o=!1){r.reserve(1+i.length+e.length),r.push(ur,0,t);for(let M=0;M<i.length;M++)r.push(Aa,M,vs(i[M]));for(let M=0;M<e.length;M++)r.push(Xi,M,e[M].area*e[M].samplingLuminance);const l=vo(r),c=pm(r,s),u=c?r.count:0,f=c?c.pmfs.length:r.count,d={environment:{count:0,weight:0,pmf:0},infinite:{count:0,weight:0,pmf:0},localAndEmissive:{count:0,weight:0,pmf:0}},h=[d.environment,d.infinite,d.localAndEmissive],p=new Array(i.length).fill(0);let v=0;for(let M=0;M<r.count;M++){const E=r.sourceTypes[M],P=r.sourceIndices[M],T=l.pmfs[M],R=E===ur?lm:E===Aa&&i[P]?.type==="DirectionalLight"?cm:um,B=h[R];B.count++,B.weight+=r.weights[M],B.pmf+=T,E===ur?v=T:E===Aa?p[P]=T:e[P].selectionPmf=T}const m=Math.max(r.count+(c?f:0),1),y=e.length*(o?7:6),g=y+m,_=dm(i,g),b=Math.max(g+_.texelCount,1),x=Math.min(a,Math.max(16,Math.ceil(Math.sqrt(b)/16)*16)),w=Math.ceil(b/x);if(w>a)throw new Error("Too many emissive triangles for the light sampling texture.");const S=n?.length===x*w*4?n:new Float32Array(x*w*4);return S.fill(0),e.length&&vm(e,S,o),new Uint32Array(S.buffer).set(l.choices,y*4),c&&f&&new Uint32Array(S.buffer).set(c.choices,(y+r.count)*4),S.set(_.data,g*4),{lightData:S,lightWidth:x,lightHeight:w,analyticPmfs:p,profiles:_,environmentPmf:v,choiceCount:r.count,totalWeight:l.totalWeight,emissiveTexels:y,domains:d,shadowCatcherChoiceOffset:u,shadowCatcherChoiceCount:f}}function Z0(i,e){let t=0,a;for(let r=0;r<e.count;r++){if(e.sourceTypes[r]===Xi)return Da;e.sourceTypes[r]===Aa&&(t++,a=i[e.sourceIndices[r]])}return t===1&&a&&(a.type==="DirectionalLight"||e.count===1&&(a.type==="SphereLight"||a.type==="SpotLight")&&a.radius===0)?1:t>=16&&t===e.count?8:Da}function J0(i,e){i.envLightPmf[0]=e.environmentPmf,i.lightChoiceCount[0]=e.choiceCount,i.shadowCatcherChoiceOffset[0]=e.shadowCatcherChoiceOffset,i.shadowCatcherChoiceCount[0]=e.shadowCatcherChoiceCount,i.lightWeightTotal[0]=e.totalWeight,i.lightSamplingTextureWidth[0]=e.lightWidth,i.lightChoiceTexelOffset[0]=e.emissiveTexels}function Q0(i,e,t,a){return $0(i,e,t,a)}const qe={BVH:1,INSTANCES:2,ATTRIBUTES:3,MATERIALS:4,MAP_INFO:5,CAMERA:6,TRACE_UNIFORM:7,LIGHT_UNIFORM:8,COLOR:10,NORMAL:11,ALBEDO:12,SHADOW_CATCHER:13,ATLAS:20,ENVIRONMENT:21,ENVIRONMENT_CDF:22,BACKGROUND:23,LIGHT_SAMPLING:24,ENERGY_LUT:25,DISPLACEMENT:26},ev={MATERIAL:40},xt=(i,e,t,a)=>({name:i,resource:e,kind:"buffer",layout:{binding:t,visibility:4,buffer:{type:a}}}),gi=(i,e,t,a=!1,r=!1)=>({name:i,resource:e,kind:"texture",layout:{binding:t,visibility:4,texture:{viewDimension:a?"2d-array":"2d",sampleType:r?"float":"unfilterable-float"}}}),tv=[{name:"SCENE",label:"Buffers",bindings:[xt("BVH",qe.BVH,0,"read-only-storage"),xt("INSTANCES",qe.INSTANCES,1,"read-only-storage"),xt("ATTRIBUTES",qe.ATTRIBUTES,2,"read-only-storage"),xt("MATERIALS",qe.MATERIALS,3,"read-only-storage")]},{name:"TEXTURES",label:"Textures",bindings:[{name:"SAMPLER",resource:ev.MATERIAL,kind:"sampler",layout:{binding:0,visibility:4,sampler:{}}},gi("ATLAS",qe.ATLAS,1,!0,!0),xt("MAP_INFO",qe.MAP_INFO,3,"uniform"),gi("ENVIRONMENT",qe.ENVIRONMENT,4),gi("ENVIRONMENT_CDF",qe.ENVIRONMENT_CDF,5),gi("BACKGROUND",qe.BACKGROUND,6),gi("LIGHT_SAMPLING",qe.LIGHT_SAMPLING,8),gi("ENERGY_LUT",qe.ENERGY_LUT,9),gi("DISPLACEMENT",qe.DISPLACEMENT,10)]},{name:"FRAME",label:"Uniforms",bindings:[xt("CAMERA",qe.CAMERA,0,"uniform"),xt("TRACE_UNIFORM",qe.TRACE_UNIFORM,1,"uniform"),xt("LIGHT_UNIFORM",qe.LIGHT_UNIFORM,2,"read-only-storage")]},{name:"OUTPUT",label:"Ray Trace Out Buffers",bindings:[xt("COLOR",qe.COLOR,0,"storage"),xt("NORMAL",qe.NORMAL,1,"storage"),xt("ALBEDO",qe.ALBEDO,2,"storage"),xt("SHADOW_CATCHER",qe.SHADOW_CATCHER,3,"storage")]}];function qf(){return tv.map(i=>({label:i.label,entries:i.bindings.map(e=>e.layout)}))}function vc(i,e){const t=i.indexOf("fn decodeMapColor("),a=i.indexOf("fn getMaterialEmission(",t),r=/@group\(1\) @binding\(0\) var mapSampler: sampler;[\s\S]*?@group\(1\) @binding\(3\) var<uniform> mapInfo: array<vec4f, NUM_MAPS \* 3>;/;if(t<0||a<t||!r.test(i))throw new Error("Shared shader material sampling boundary changed.");return`enable ${e};
`+(i.slice(0,t)+rv+i.slice(a)).replace(r,av).replace(/mapInfo\[([^\]\n]+) \+ NUM_MAPS \* 2\]\.x > 0\.5/g,"materialTextureInfo[$1].resources.z != 0u").replace(/@group\((\d)\) @binding\((\d+)\)/g,(n,s,o)=>{const l=Number(s);return l===0?n:`@group(${l===1?0:l-1}) @binding(${Number(o)+(l===1?4:0)})`})}function iv(){const i=qf().map((e,t)=>t!==1?e:{...e,entries:Array.from(e.entries).filter(a=>a.binding!==0&&a.binding!==1).map(a=>a.binding===3?{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}:a)});return[{label:"Bindless scene",entries:[...i[0].entries,...Array.from(i[1].entries).map(e=>({...e,binding:e.binding+4}))]},i[2],i[3]]}const av=`struct MaterialTextureInfo{
uvTransform:vec4f,
resources:vec4u,
extent:vec4u,
};
@group(1)@binding(3)var<storage,read>materialTextureInfo:array<MaterialTextureInfo>;`,rv=`fn decodeMapColor(idx:i32,c:vec3f)->vec3f{
if(materialTextureInfo[idx].resources.w%2u==1u){return c;}
return pm(c);
}
fn ad(val:i32)->vec2f{
return vec2f(f32(val>>8),f32(val&0xff)/255.0);
}
fn getMapSize(idx:i32)->vec2f{return vec2f(materialTextureInfo[idx].extent.xy);}
fn getMapUvSet(idx:i32,uv:vec2f,uv1:vec2f)->vec2f{
return select(uv,uv1,materialTextureInfo[idx].resources.z!=0u);
}
fn sampleMap(idx:i32,uv:vec2f)->vec4f{
let info=materialTextureInfo[idx];
let tex=getResource<texture_2d<f32>>(info.resources.x);
let samp=getResource<sampler>(info.resources.y);
var value=uv*info.uvTransform.xy+info.uvTransform.zw;
if(USE_UDIM_MAPS&&info.resources.w>1u){
if(value.x<0.0||value.y<0.0||value.x>=10.0||value.y>=10.0){return vec4f(0.0);}
let fL=0.5/vec2f(info.extent.xy);
let cell=floor(value);
value=(cell+clamp(fract(value),fL*10.0,1.0-fL*10.0))/10.0;
}
return textureSampleLevel(tex,samp,value,0.0);
}
`,_c=2048,ba={LIVE:0,ELIGIBLE:1,MEDIUM:2,TAIL:3},nv=Object.keys(ba).length,Dr=15,Yf=`
count:atomic<u32>,resume:u32,attempted:u32,
medium:atomic<u32>,other:atomic<u32>,resumed:atomic<u32>,`,Xf=32,Po=128,Bs=3*Uint32Array.BYTES_PER_ELEMENT,sv=64,ov=sv*1024*1024,Kf=Math.floor((ov-Xf-Bs)/Po),Ur=Xf+Po*Kf;function lv(i,e=1){const t=i*i;return`
struct Header{${Yf}
records:array<array<vec4u, ${Po/16}>>
}
@group(0)@binding(0)var<storage,read_write>q:Header;
@group(0)@binding(1)var<storage,read_write>args:array<u32>;
@compute@workgroup_size(1)fn reset(){
atomicStore(&q.count,0u);
q.resume=0u;
atomicStore(&q.medium,0u);
atomicStore(&q.other,0u);
atomicStore(&q.resumed,0u);
}
@compute@workgroup_size(1)fn prepare(){
q.attempted=atomicLoad(&q.count);
let valid=min(q.attempted,arrayLength(&q.records));
atomicStore(&q.count,valid);
q.resume=1u;
args[0]=(valid+ ${t-1}u)/ ${t}u;
args[1]= ${e}u;args[2]=1;
}`}function cv(i,e,t,a,r){if(!(!i||r||!t.HAS_VOLUMES||!t.SINGLE_VOLUME_BOX||t.SPECTRAL||t.SAMPLING_PATTERN!==Vf("sobol"))&&e.maxStorageBuffersPerShaderStage>=10&&e.maxStorageBufferBindingSize>=Ur&&e.maxBufferSize>=Ur&&e.maxComputeWorkgroupsPerDimension*a*a>=Kf)return i}function uv(i,e,t,a){const r=i.createShaderModule({label:"Volume continuation dispatch",code:lv(e)});function n(s,o){const l=i.createComputePipeline({layout:"auto",compute:{module:r,entryPoint:s}}),c=i.createBindGroup({layout:l.getBindGroupLayout(0),entries:o.map((u,f)=>({binding:f,resource:{buffer:u}}))});return u=>{u.setPipeline(l),u.setBindGroup(0,c),u.dispatchWorkgroups(1)}}return{reset:n("reset",[t]),prepare:n("prepare",[t,a])}}function fv(i,e,t){const a=GPUBufferUsage.STORAGE|(t==="count"?GPUBufferUsage.COPY_SRC:0),r=i.createBuffer({label:"Volume continuation",size:Ur,usage:a});let n;try{const s=n=i.createBuffer({label:"Volume continuation arguments",size:Bs,usage:a|GPUBufferUsage.INDIRECT});return{...uv(i,e,r,s),buffer:r,args:s,bytes:Ur+Bs,dispose(){r.destroy(),s.destroy()}}}catch(s){throw n?.destroy(),r.destroy(),s}}class hv{current;use(e,t,a){a?this.current??=fv(e,t,a):this.dispose()}dispose(){this.current?.dispose(),this.current=void 0}}function yc(i,e,t){i.setPipeline(e);for(let a=0;a<t.length;a++)i.setBindGroup(a,t[a])}function dv(i,e,t,a,r,n,s,o){s?.reset(i),yc(i,e,t),i.dispatchWorkgroups(Math.ceil(a/n),Math.ceil(r/n),1),s&&(s.prepare(i),yc(i,e,t),i.dispatchWorkgroupsIndirect(s.args,0))}function pv(i,e,t,a,r,n){const s={label:"Ray Trace Pipeline Layout",bindGroupLayouts:(t?iv():qf()).map((o,l)=>(l===(t?1:2)&&(o={...o,entries:Array.from(o.entries,c=>c.binding===2?{...c,buffer:{type:"read-only-storage"}}:c)}),a&&l===(t?0:1)&&(o={...o,entries:[...o.entries,...[11,12].map(c=>({binding:c+(t?4:0),visibility:GPUShaderStage.COMPUTE,texture:{sampleType:"uint"}}))]}),e&&l===3&&(o={...o,entries:[...o.entries,{binding:Dr,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),r&&l===(t?2:3)&&(o={...o,entries:[...o.entries,{binding:14,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),n&&l===(t?2:3)&&(o={...o,entries:[...o.entries,{binding:Ao,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:Eo,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}]}),i.createBindGroupLayout(o)))};return i.createPipelineLayout(t?ms(s):s)}class bc{graphs;bufferData;textures;defines;lightIndices=[];displacementMaps;materialCount;materials;retainedCapabilities;get capabilityMaterials(){return this.graphs?.capabilityMaterials(this.retainedCapabilities)??this.materials}constructor(e,t,a){this.graphs=a,this.materialCount=e.length,a?.request(e),this.retainedCapabilities=a?.slotCapabilities()??[],e=this.materials=a?.renderMaterials(e)??e;const r=new Set(e.flatMap(o=>Ra.flatMap(l=>o[l]?[o[l]]:[]))),n=(a?.textures()??[]).filter(o=>!r.has(o));n.length&&(e=[...e,...n.map(o=>new ka({map:o}))]);const s=Cu(e,Ra);this.textures=s.textures.slice(),this.displacementMaps=s.indices.displacementMap.map(o=>s.textures[o]).filter(Boolean);for(const o of t){const l=o.type==="RectLight"?o.texture:void 0;this.lightIndices.push(l?this.textures.length:-1),l&&this.textures.push(l)}this.bufferData=Bu(e),this.defines={NUM_MAPS:this.textures.length,NUM_UDIM_MAPS:this.textures.filter(o=>hs(o)).length};for(const o of si)this.bufferData[o.index]=s.indices[o.property],o.define&&(this.defines[o.define]=s.indices[o.property].filter(l=>l>=0).length);for(const o of si)o.define&&this.capabilityMaterials.some(l=>l[o.property])&&(this.defines[o.define]=Math.max(1,this.defines[o.define]??0));this.bufferData.normalMapIndex=this.bufferData.normalMapIndex.map((o,l)=>o>=0&&e[l].normalMap?.normalMapFrame==="materialx"?o+.5:o),this.bufferData.mapUvChannel=this.textures.map(o=>o.uvChannel),this.bufferData.mapColorLinear=this.textures.map(o=>hs(o)?2+zr(o):zr(o)),this.bufferData.mapTransform=this.textures.flatMap(o=>[...o.uvScale,...o.uvOffset]),this.bufferData.mapWrap=this.textures.flatMap(o=>[Gt(o.wrapS),Gt(o.wrapT)])}repackParams(e){this.graphs?.request(e),e=this.materials=this.graphs?.renderMaterials(e)??e,Ks(this.bufferData,e)}getBufferArray(){const e=Zs(this.bufferData),t=e.length>this.materialCount*It?e.slice(0,this.materialCount*It):e;return this.graphs?.pack(t,this.textures)??t}getLightTexturesIndices(){return this.lightIndices}getDisplacementMaps(){return this.displacementMaps}}function Zf(i){const e=i.image;return Vt(e)&&!(e.data instanceof Uint8Array)&&!(e.data instanceof Uint8ClampedArray)}function zr(i){return Number(i.colorSpace?i.colorSpace==="linear":Zf(i))}function mv(i,e,t){const a=i.some(Zf),r=a?8:4,n=qs(i),s=new Map,o=[];i.forEach((d,h)=>{const p=n(d);let v=s.get(p);v||(v=new Set,s.set(p,v)),v.has(d.flipY)||(v.add(d.flipY),o.push(h))});for(const{image:d}of i)if(!Number.isSafeInteger(d.width)||!Number.isSafeInteger(d.height)||d.width<1||d.height<1)throw new Error("Material textures require positive integer dimensions.");const l=d=>i.map(h=>({width:Math.max(1,Math.floor(h.image.width*d)),height:Math.max(1,Math.floor(h.image.height*d))})),c=d=>o.reduce((h,p)=>h+d[p].width*d[p].height*r,0);if(o.length*r>e)throw new Error("Material textures cannot fit the budget even at 1×1.");let u=i.reduce((d,h)=>Math.min(d,t/Math.max(h.image.width,h.image.height)),1);if(c(l(u))>e){let d=0,h=u;for(let p=0;p<40;p++){const v=(d+h)/2;c(l(v))<=e?d=v:h=v}u=d}const f=l(u);return{sizes:f,scale:u,floatStorage:a,bytesPerPixel:r,estimatedBytes:c(f)}}function gv(i,e,t){const a=t?new Uint16Array(e.width*e.height*4):new Uint8Array(e.width*e.height*4);if(Vt(i.image))Du(a,e.width,{x:0,y:0,...e},{image:i.image,flipY:i.flipY},t);else{const r=li(e.width,e.height),n=r.getContext("2d");if(!n)throw new Error("Unable to prepare material texture pixels.");if(i.flipY&&(n.translate(0,e.height),n.scale(1,-1)),Na(i.image))throw new Error("ProceduralSky is only supported as an environment or background.");n.drawImage(i.image,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height).data;for(let o=0;o<s.length;o++)a[o]=t?Js(s[o]/255):s[o]}return a}function vv(i,e,t){const a=new ArrayBuffer(t*48),r=new Float32Array(a),n=new Uint32Array(a);return i.forEach((s,o)=>{const l=o*12;r.set([...s.uvScale,...s.uvOffset],l),n.set([yr+o,1+Gt(s.wrapS)*3+Gt(s.wrapT),s.uvChannel,hs(s)?2+zr(s):zr(s),e[o].width,e[o].height],l+4)}),a}class _v{device;table;metadata;retirement;entries=new Map;logical=[];samplers;fallback;disposed=!1;generation=0;metadataCapacity=0;retiredBytes=0;destroyRetired;stats={textureCount:0,estimatedBytes:0,scale:1};constructor(e){this.device=e;const t=["repeat","clamp-to-edge","mirror-repeat"];this.samplers=t.flatMap(a=>t.map(r=>e.createSampler({minFilter:"linear",magFilter:"linear",addressModeU:a,addressModeV:r}))),this.fallback=e.createTexture({size:[1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),e.queue.writeTexture({texture:this.fallback},new Uint8Array([255,255,255,255]),{bytesPerRow:4},[1,1])}get revision(){return this.generation}get diagnostics(){return{...this.stats,metadataBytes:this.metadata?.size??0,resourceTableCapacity:this.table?.size??0,retiredBytes:this.retiredBytes}}update(e,t){if(this.disposed)throw new Error("Bindless textures are disposed.");if(this.retirement)throw new Error("Previous resource-table generation has not retired.");const a=to(this.device,e.length);if(a)throw new Error(a);const r=mv(e,t,this.device.limits.maxTextureDimension2D),n=r.floatStorage?"rgba16float":"rgba8unorm",s=new Map,o=[],l=qs(e);let c,u;try{e.forEach((_,b)=>{if(s.has(_))return;const x=r.sizes[b],w=T=>l(T)===l(_)&&T.flipY===_.flipY,S=[...s].find(([T])=>w(T))?.[1];if(S){s.set(_,S);return}const M=this.entries.get(_)??[...this.entries].find(([T])=>w(T))?.[1],E=M&&M.width===x.width&&M.height===x.height&&M.format===n,P=E?M.gpu:this.device.createTexture({label:"Material texture",size:[x.width,x.height],format:n,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});if(E||o.push(P),!E||M.image!==_.image||M.version!==_.version||M.flipY!==_.flipY||M.sourceWidth!==_.image.width||M.sourceHeight!==_.image.height){const T=gv(_,x,r.floatStorage);this.device.queue.writeTexture({texture:P},T,{bytesPerRow:x.width*r.bytesPerPixel},[x.width,x.height])}s.set(_,{gpu:P,image:_.image,version:_.version,sourceWidth:_.image.width,sourceHeight:_.image.height,flipY:_.flipY,format:n,...x})});const f=e.map(_=>s.get(_).gpu);if(!this.table||f.length!==this.logical.length||f.some((_,b)=>_!==this.logical[b])){const _=Math.min(Gu,2**Math.ceil(Math.log2(Math.max(16,e.length+yr))));c=ju(this.device,_),c.update(0,this.fallback.createView()),this.samplers.forEach((b,x)=>c.update(x+1,b)),f.forEach((b,x)=>c.update(yr+x,b.createView()))}const h=Math.floor(Math.min(this.device.limits.maxStorageBufferBindingSize,this.device.limits.maxBufferSize)/48),p=Math.min(h,Math.max(this.metadataCapacity,2**Math.ceil(Math.log2(Math.max(1,e.length)))));(!this.metadata||p!==this.metadataCapacity)&&(u=this.device.createBuffer({label:"Material texture metadata",size:p*48,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})),this.device.queue.writeBuffer(u??this.metadata,0,vv(e,r.sizes,p));const v=c?this.table:void 0,m=u?this.metadata:void 0,y=new Set(f),g=[...new Set([...this.entries.values()].map(_=>_.gpu))].filter(_=>!y.has(_));if(this.entries=s,this.logical=f,c&&(this.table=c),u&&(this.metadata=u),this.metadataCapacity=p,this.generation++,this.stats={textureCount:e.length,estimatedBytes:[...new Set(f)].reduce((_,b)=>_+b.width*b.height*r.bytesPerPixel,0),scale:r.scale},v||m||g.length){this.retiredBytes=(m?.size??0)+g.reduce((b,x)=>b+x.width*x.height*(x.format==="rgba16float"?8:4),0);const _=()=>{v?.destroy(),m?.destroy(),g.forEach(b=>b.destroy()),this.retiredBytes=0};this.destroyRetired=_,this.retirement=this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this.destroyRetired===_&&(_(),this.destroyRetired=void 0,this.retirement=void 0)})}}catch(f){throw c?.destroy(),u?.destroy(),o.forEach(d=>d.destroy()),f}}dispose(){this.disposed||(this.disposed=!0,this.generation++,this.destroyRetired?.(),this.destroyRetired=void 0,this.retirement=void 0,this.table?.destroy(),this.metadata?.destroy(),this.fallback.destroy(),new Set([...this.entries.values()].map(e=>e.gpu)).forEach(e=>e.destroy()),this.entries.clear(),this.logical=[])}}function yv(i,e,t,a,r=0){const n=i.some(d=>d.bevelSize>0),s=i.some(d=>d.transmissionDispersionScale>0),o=i.some(Ru),l=Math.max(Math.ceil(+e.defines.NUM_MAPS/10)*10,Number(r??0),20),c=i.some(d=>d.normalMap?.normalMapFrame==="materialx"||d.coatWeight>0&&(!!d.normalMap||!!d.coatNormalMap)),u=i.some(d=>d.normalMap?.normalMapFrame==="materialx"),f={MATERIAL_CAPABILITIES:(i.some(d=>d.transmissionWeight!==0||!!d.map&&d.mapAlphaUsage==="transmission")?Ua.transmission:0)|(i.some(d=>d.baseMetalness!==0)?Ua.metal:0),USE_UV1:e.bufferData.mapUvChannel.some(d=>d>.5),USE_TANGENT:t.tangent!=null&&i.some(d=>Zr(d)||d.normalMap?.normalMapFrame==="materialx"),USE_COAT_NORMAL_FRAMES:c,USE_ANISOTROPY_DIRECTIONS:c||i.some(d=>d.specularAnisotropy>0&&(d.specularAnisotropyModel==="gltf"||!!d.anisotropyMap||d.specularAnisotropyRotation!==0)||d.coatAnisotropy>0&&d.coatAnisotropyRotation!==0),HAS_MEDIUM:o,HAS_SHADOW_CATCHER:i.some(d=>d.shadowCatcher),HAS_THIN_FILM:i.some(d=>d.thinFilmWeight>0),HAS_COAT:i.some(d=>d.coatWeight>0),HAS_FUZZ:i.some(d=>d.fuzzWeight>0),HAS_SUBSURFACE:i.some(d=>d.subsurfaceWeight>0),HAS_BEVEL:n,HAS_ALPHA_MASK:i.some(d=>xa(d)==="mask"),HAS_ALPHA_BLEND:i.some(d=>xa(d)==="blend"),HAS_ALPHA:i.some(d=>xa(d)!=="opaque"),SPECTRAL:s,BEVEL_SAMPLES:a,USE_RR:!0,RR_MAX:12,NUM_UNIFORM_LIGHTS:64,...e.defines,NUM_MAPS:l,...qd(e.defines),USE_NORMAL_MAPS:+e.defines.NUM_NORMAL_MAPS>0,USE_UDIM_MAPS:+e.defines.NUM_UDIM_MAPS>0};return u&&(f.USE_MATERIALX_NORMAL_MAPS=!0),f}const Ta=3;function Ro(i){return[...i?[]:["path.volumeScattered"],"path.scatteringMediumEntered","path.scatteringIsDelta","path.isNextRefraction",...i?[]:["si.volumeSuppressed"],"si.albedoSampled",i?"isNotTransparent":"isOpaque","(*outAux).isBlank","path.fromEye","path.hitLight"]}const bv=1<<Ro(!1).length;function xv(i,e){return i?e===(i==="surface"||i==="probeSurface")?void 0:i:void 0}function Ci(i){return i==="probeBox"||i==="probeSurface"}function Sv(i){return Ci(i)?`
@group(3)@binding(${Dr})var<storage,read_write>survey:array<atomic<u32>>;
var<private>canSuspend:bool;
var<private>nE:f32;
var<private>tm:u32;
var<private>sd:u32;
`:`
struct Continuation{
origin:vec3f,near:f32,
direction:vec3f,order:i32,
li:vec3f,alpha:f32,
beta:vec3f,pdf:f32,
rng:vec4u,
albedo:vec3f,tr:f32,
normal:vec3f,pixel:u32,
flags:u32,counter:u32,triangle:i32,instance:i32,
}
struct PathQueue{${Yf}
paths:array<Continuation>
}
@group(3)@binding(${Dr})var<storage,read_write>queue:PathQueue;
var<private>slot:u32;
var<private>suspended:bool;
var<private>canSuspend:bool;
var<private>nE:f32;
var<private>vZ:vec3f;
var<private>wa:vec3f;
`}function Mv(i){const e=32/i;return`
let coord=globalId.xy*vec2u(scaleOffset.xy)+vec2u(scaleOffset.zw);
let grid=(vec2u(outputSize)+vec2u(${i-1}u, ${e-1}u))/vec2u(${i}u, ${e}u);
let group=globalId.y/ ${e}u*grid.x+globalId.x/ ${i}u;
let groups=grid.x*grid.y;
let stride=(groups+ ${_c-1}u)/ ${_c}u;
let Cy=group/stride;
if(Cy<groups/stride&&group%stride==cw(Cy^rtUniform.sampleSequenceOffset)%stride){
tm=Cy* ${nv}u;
sd=1u<<(globalId.y% ${e}u* ${i}u+globalId.x% ${i}u);
}`}function Jf(i){const e=i==="surface"||i==="probeSurface",t=Ro(e);e||t.push("cameraSpan.y > cameraSpan.x");const a=t.map((l,c)=>`select(0u, ${1<<c}u, ${l})`),r=`${e?"depth + 1":"depth"} == ${Ta} &&!path.abort`,n=e?`${Ci(i)?"":"queue.resume == 0u && "}!sampleIgnored&&si.albedoSampled`:`canSuspend&&!split&&traceVolume&&
!resample&&(nE<1.0||si.albedoSampled)`,s=`si.mediumType!=0||any(bitcast<vec3u>(si.mediumExtinction)!=vec3u(0))||
any(bitcast<vec3u>(si.mediumScattering)!=vec3u(0))||
bitcast<u32>(si.mediumAnisotropy)!=0u`;if(Ci(i))return`
if(sd!=0u&&am==rtUniform.sampleSequenceOffset&&
!path.abort&& ${e?"!sampleIgnored":"traceVolume && !resample && !split"}){
let next= ${e?"depth + 1":"depth"};
if(next== ${Ta}){
atomicOr(&survey[tm+ ${ba.LIVE}u],sd);
if(${n}){
let field=select(${ba.ELIGIBLE}u, ${ba.MEDIUM}u, ${s});
atomicOr(&survey[tm+field],sd);
}
}else if(next== ${Ta+2}){
atomicOr(&survey[tm+ ${ba.TAIL}u],sd);
}
}`;const o=i==="count"?` else if(${r} &&traceVolume&&!resample&&queue.resume==0u){
atomicAdd(&queue.other,1u);
}`:"";return`
if(${r} && ${n}){

if(${s}){
${i==="count"?"atomicAdd(&queue.medium, 1u);":""}
continue;
}
let index=atomicAdd(&queue.count,1u);
if(index>=arrayLength(&queue.paths)){continue;}
let pixel=ar.x+ar.y*u32(rtUniform.outputSize.x);
let flags= ${a.join(" | ")};
queue.paths[index]=Continuation(path.ray.o,path.ray.tMin,path.ray.d,path.ray.minOrder,
path.li,path.alpha,path.beta,path.scatteringPdf,s0,
${e?"(*outAux).albedo, 1.0, (*outAux).normal":`select((*outAux).albedo,vZ,nE<1.0),nE,
select((*outAux).normal,wa,nE<1.0)`},pixel,
flags|(u32(${e?"event + 1":"event"})<<16u),hashedCounter,si.triangleIndex,si.instanceIndex);
suspended=true;
return vec4f(0.0);
}${o}`}function Qf(i){if(i==="probeSurface")return"  for (var event = 0; event <= eventLimit; event++) {";if(i==="probeBox")return"";const e=i==="surface";return`${e?"  var startEvent = 0;":""}
if(queue.resume!=0u){
let p=queue.paths[slot];
path.ray=Ray(p.origin,p.near,p.direction,p.order);
path.li=p.li;path.alpha=p.alpha;path.beta=p.beta;path.scatteringPdf=p.pdf;
${Ro(e).map((t,a)=>`${t} =(p.flags& ${1<<a}u)!=0u;`).join(`
    `)}
s0=p.rng;hashedCounter=p.counter;
samplingBounce= ${Ta-1}u;bounceIndex=samplingBounce;
si.triangleIndex=p.triangle;si.instanceIndex=p.instance;
${e?`(*outAux).albedo=p.albedo;(*outAux).normal=p.normal;
startEvent=i32(p.flags>>16u);depth=i32(samplingBounce);
}
for(var event=startEvent;event<=eventLimit;event++){`:`first=false;query=true;event=i32(p.flags>>16u);depth= ${Ta};
}`}`}const wv=`  var cameraSpan:vec2f;var guideTr:f32;
if(queue.resume!=0u){
let p=queue.paths[slot];
cameraSpan.y=select(0.0,1.0,(p.flags& ${bv}u)!=0u);
guideTr=p.tr;(*outAux).albedo=p.albedo;(*outAux).normal=p.normal;
}else{`;function Av(i,e){return Ci(e)?Mv(i):`
var coord=globalId.xy*vec2u(scaleOffset.xy)+vec2u(scaleOffset.zw);
if(queue.resume!=0u){
slot=globalId.x* ${i}u+globalId.y;
if(slot>=atomicLoad(&queue.count)){return;}
${e==="count"?"atomicAdd(&queue.resumed, 1u);":""}
let pixel=queue.paths[slot].pixel;
let width=u32(outputSize.x);
coord=vec2u(pixel%width,pixel/width);
}`}function Ev(i){return`
fn lw(path:ptr<function,Path>,channel:i32,maximum:f32){

let emitter=(*path).ray;
var lightSample:LightSampleRec;
for(var i=0;i<rtUniform.lightsCount;i++){
let light:Light=analyticLights[i];
let d=qg(emitter,light,&lightSample);
lightSample.pdf*=light.selectionPmf;
if(d!=INF&&d>emitter.tMin&&d<=maximum){
let misWeight=gO((*path).scatteringPdf,lightSample.pdf);
if(SPECTRAL){
lightSample.emission=sampling_spectral_rgb_filter(lightSample.emission,channel);
}
${i?"if (!causticHitOwned(*path, true, true)) { causticHotRecord(*path,misWeight*lightSample.emission,2u); ":""}(*path).li+=misWeight*(*path).beta*lightSample.emission;${i?" }":""}
(*path).alpha=1.0;
(*path).hitLight=true;
}
}
}
`}function Wt(i,e,t={},a=!1,r=!1){const n=a?",":", ",s=[i,`${e}.materialIndex`,`${e}.uv`,`${e}.uv1`,`${e}.instanceIndex`,`${e}.vertexColor`];let o=t.graph?`${e}.normal= `:"";return t.graph&&s.push(e),o+=`${r&&t.graph?.precomputed!==void 0?"getMaterialPrecomputed":"getMaterial"}(${s.join(n)});`,t.materialXNormals&&(o+=`
${th(e)}`),o}function er(i,e,t,a,r,n={},s="true"){return n.graph?.precomputed===void 0?`if(${i}){
${e}
${Wt(t,a,n)}
}`:`let sW= ${i};
if(sW){ ${e} }
mx_vertex(sW, ${t}, ${eh(a)}, ${r}, ${s});${n.materialXNormals?`
if(sW){ ${th(a)} }`:""}`}const eh=i=>i==="(*si)"?"si":`&${i}`,th=i=>`materialx_normal(${eh(i)});`;function Cv(i=!0,e=!1){return`
struct eZ{
ready:bool,
result:vec4f,
aux:RayTraceAuxiliary,
rng:vec4u,
counter:u32,
bounce:u32,
vertex:u32,
}
var<private>fI:array<eZ,2>;
var<private>ch:bool;
var<private>vt:bool;
var<private>spChannel:i32;
var<private>mz:f32;
var<private>uX:i32;
var<private>il:i32=-1;

fn Cx(channel:i32,wavelength:f32,Dk:bool){
vt=SPECTRAL&&rtUniform.dispersionWavelengths!=1${i?"":" && false"};
spChannel=channel;mz=wavelength;
ch=vt&&!Dk;
uX=0;
}
fn hI(ma:OpenPbrResolvedMaterial)->bool{
return ma.transmissionDispersionScale>0.0&&ma.specularIor!=1.0;
}
fn uY(path:ptr<function,Path>,si:ptr<function,SurfaceInteraction>){
ch=false;
(*path).li=sampling_spectral_rgb_filter((*path).li,spChannel);
${e?`  cv=sampling_spectral_rgb_filter(cv,spChannel);
ds=sampling_spectral_rgb_filter(ds,spChannel);`:""}
(*si).spectralChannel=spChannel;(*si).wavelength=mz;
}
fn yg(slot:i32,aux:ptr<function,RayTraceAuxiliary>)->vec4f{
let qt=fI[slot];
*aux=qt.aux;
${e?"  (*aux).specularRadiance=sampling_spectral_rgb_filter(qt.aux.specularRadiance,spChannel);":""}
s0=qt.rng;hashedCounter=qt.counter;
samplingBounce=qt.bounce;bounceIndex=qt.vertex;
return vec4f(sampling_spectral_rgb_filter(qt.result.rgb,spChannel),qt.result.a);
}
fn spFinish(slot:i32,result:vec4f,aux:RayTraceAuxiliary)->vec4f{
if(!ch){return result;}
if(spChannel==1){
fI[slot]=eZ(true,result,aux,s0,hashedCounter,samplingBounce,bounceIndex);
}
return vec4f(sampling_spectral_rgb_filter(result.rgb,spChannel),result.a);
}
`}const ih={rng:["vec4u","s0"],counter:["u32","hashedCounter"],bounce:["u32","samplingBounce"],vertex:["u32","bounceIndex"]};function Ls(i,e){return`struct ${i}State{
${Object.entries(e).map(([t,[a]])=>`  ${t}: ${a},`).join(`
`)}
}
var<private> ${i}: ${i}State;
`}function Os(i,e){return Object.entries(e).map(([t,[,a]])=>`${i}.${t} = ${a};`).join(`
`)}function Ds(i,e){return Object.entries(e).map(([t,[,a]])=>`${a} = ${i}.${t};`).join(`
`)}const wx=20,Tv=262144,Zn=2**18;function Ax(i,e,t=2/3,a=Zn,r="none"){const n=i*Math.pow(Math.max(1,e),(t-1)/2);if(r==="none"||a===Zn)return n;const s=r==="ppm"?(t-1)/2:-1/2;return n*Math.pow(Math.max(1,a)/Zn,s)}function Ex(i,e,t=4){return Math.min(2**18,Math.max(1,Math.round(i*e/t)))}function Pv(i){return Math.min(Tv,2**Math.ceil(Math.log2(Math.max(256,i*2))))}function Cx(i,e=!1){const t=Pv(i),a=8,r=a+t*2,n=r+t*2,s=n+i,o=s+i;return{buckets:t,coarseHeaders:a,fineHeaders:r,coarseIndices:n,fineIndices:s,directions:o,texels:o+i*(e?2:1)}}const Tx=`
struct Bucket{
count:atomic<u32>,
offset:u32,
cursor:atomic<u32>,
padding:u32,
}
struct Parameters{
radius:f32,
count:u32,
screenPixels:f32,
skipQuery:f32,
buckets:u32,
fineRadius:f32,
experiments:u32,
padding2:u32,
}
@group(0)@binding(0)var photons:texture_2d<u32>;
@group(0)@binding(1)var<storage,read_write>grid:array<Bucket>;
@group(0)@binding(2)var<uniform>parameters:Parameters;
@group(0)@binding(4)var headers:texture_storage_2d<r32uint,write>;
fn FE(cell:vec3i)->u32{
let p=bitcast<vec3u>(cell);
return((p.x*73856093u)^(p.y*19349663u)^(p.z*83492791u))&(parameters.buckets-1u);
}
fn Au(p:vec3f,layer:u32)->u32{
let radius=select(parameters.radius,parameters.fineRadius,layer==1u);
let nX=select(radius,2.0*radius,layer==1u);
return FE(vec3i(floor(p/nX)));
}
fn rR(layer:u32)->u32{
return layer*(parameters.buckets+parameters.buckets/256u);
}
fn gf(i:u32,value:u32){
let width=textureDimensions(headers).x;
textureStore(headers,vec2i(vec2u(i%width,i/width)),vec4u(value));
}
fn tb(i:u32)->vec4u{
let width=textureDimensions(photons).x;
return textureLoad(photons,vec2i(vec2u(i%width,i/width)),0);
}
fn uO(i:u32)->vec3f{
return bitcast<vec3f>(tb(i).xyz);
}
@compute@workgroup_size(64)
fn count(@builtin(global_invocation_id)id:vec3u){
if(id.x+id.y*4194240u>=parameters.count){
return;
}
let index=id.x+id.y*4194240u;
if(tb(index).w==0u){
return;
}
for(var layer=0u;layer<2u;layer++){
atomicAdd(&grid[rR(layer)+Au(uO(index),layer)].count,1u);
}
}

var<workgroup>scan:array<u32,256>;
fn kA(local:u32,value:u32)->u32{
scan[local]=value;
workgroupBarrier();
for(var stride=1u;stride<256u;stride*=2u){
var previous=0u;
if(local>=stride){
previous=scan[local-stride];
}
workgroupBarrier();
scan[local]+=previous;
workgroupBarrier();
}
return scan[local];
}
@compute@workgroup_size(256)
fn scanBlocks(@builtin(local_invocation_index)local:u32,@builtin(workgroup_id)group:vec3u){
let index=rR(group.y)+group.x*256u+local;
let count=atomicLoad(&grid[index].count);
let prefix=kA(local,count);
grid[index].offset=prefix-count;
if(local==255u){
atomicStore(&grid[rR(group.y)+parameters.buckets+group.x].count,prefix);
}
}
@compute@workgroup_size(256)
fn scanSums(@builtin(local_invocation_index)local:u32,@builtin(workgroup_id)group:vec3u){
let blocks=parameters.buckets/256u;
let chunk=(blocks+255u)/256u;
let first=local*chunk;
let start=rR(group.y)+parameters.buckets;
var count=0u;
for(var i=first;i<min(first+chunk,blocks);i++){
count+=atomicLoad(&grid[start+i].count);
}
let prefix=kA(local,count);
var offset=prefix-count;
for(var i=first;i<min(first+chunk,blocks);i++){
grid[start+i].offset=offset;
offset+=atomicLoad(&grid[start+i].count);
}
if(local==255u&&group.y==0u){
gf(0u,bitcast<u32>(parameters.radius));
gf(1u,prefix);
gf(2u,bitcast<u32>(parameters.screenPixels));
gf(3u,bitcast<u32>(parameters.skipQuery));
gf(4u,parameters.count);
gf(5u,parameters.buckets);
gf(6u,bitcast<u32>(parameters.fineRadius));
gf(7u,parameters.experiments);
}
}
@compute@workgroup_size(64)
fn scatter(@builtin(global_invocation_id)id:vec3u){
let ff=id.x+id.y*4194240u;
for(var layer=0u;layer<2u;layer++){
let start=rR(layer);
if(ff<parameters.buckets){
let offset=grid[start+ff].offset+grid[start+parameters.buckets+ff/256u].offset;
gf(8u+layer*parameters.buckets*2u+ff*2u,offset);
gf(9u+layer*parameters.buckets*2u+ff*2u,atomicLoad(&grid[start+ff].count));
}
if(ff<parameters.count&&tb(ff).w!=0u){
let sr=Au(uO(ff),layer);
let index=grid[start+sr].offset+grid[start+parameters.buckets+sr/256u].offset+atomicAdd(&grid[start+sr].cursor,1u);
gf(8u+parameters.buckets*4u+layer*parameters.count+index,ff);
}
}
}
`,Rv=`
fn vX(v:vec2f)->vec2f{
return select(vec2f(-1.0),vec2f(1.0),v>=vec2f(0.0));
}
fn tL(n:vec3f)->vec2f{
let p=n/(abs(n.x)+abs(n.y)+abs(n.z));
let uv=select(p.xy,(vec2f(1.0)-abs(p.yx))*vX(p.xy),p.z<0.0);
return uv*.5+.5;
}
fn tK(uv:vec2f)->vec3f{
let p=uv*2.0-1.0;
var n=vec3f(p,1.0-abs(p.x)-abs(p.y));
if(n.z<0.0){
n=vec3f((vec2f(1.0)-abs(n.yx))*vX(n.xy),n.z);
}
return normalize(n);
}

fn yN(value:vec3f)->u32{
let peak=max(max(value.x,value.y),value.z);
if(!(peak>0.0)){
return 0u;
}
let exponent=clamp(i32(floor(log2(peak)))+1,-126,127);
let rgb=vec3u(clamp(round(value*exp2(-f32(exponent))*255.0),vec3f(0.0),vec3f(255.0)));
return rgb.x|(rgb.y<<8u)|(rgb.z<<16u)|(u32(exponent+127)<<24u);
}
fn photonDecodeFlux(value:u32)->vec3f{
if(value==0u){
return vec3f(0.0);
}
return vec3f(f32(value&255u),f32((value>>8u)&255u),f32((value>>16u)&255u))*exp2(f32(i32(value>>24u)-127))/255.0;
}
`,xc=`${Rv}
@group(1)@binding(11)var photonMapData:texture_2d<u32>;
@group(1)@binding(12)var photonMapGrid:texture_2d<u32>;
fn photonLoad(i:u32)->vec4u{
let width=textureDimensions(photonMapData).x;
return textureLoad(photonMapData,vec2i(vec2u(i%width,i/width)),0);
}
fn photonIndexWord(i:u32)->u32{
let width=textureDimensions(photonMapGrid).x;
return textureLoad(photonMapGrid,vec2i(vec2u(i%width,i/width)),0).x;
}
fn Ec(cell:vec3i)->u32{
let p=bitcast<vec3u>(cell);
return((p.x*73856093u)^(p.y*19349663u)^(p.z*83492791u))&(photonIndexWord(5u)-1u);
}

fn photonPixelFootprint(si:SurfaceInteraction)->f32{
let inverse=cameraUniform.viewProjectionInv;
let a=inverse*vec4f(0.0,0.0,-1.0,1.0);
let b=inverse*vec4f(2.0/rtUniform.outputSize.x,0.0,-1.0,1.0);
let origin=a.xyz/a.w;
let offset=b.xyz/b.w;
let eye=cameraUniform.viewInv[3].xyz;
let forward=normalize(cameraUniform.viewInv[2].xyz);
let depth=abs(dot(si.position-eye,forward));
let Ff=max(abs(dot(origin-eye,forward)),1e-8);
let perspective=abs(inverse[2].w)>1e-8;
let footprint=length(offset-origin)*select(1.0,depth/Ff,perspective);
let cosine=abs(dot(si.faceNormal,normalize(si.position-eye)));
return max(1e-8,footprint/sqrt(max(.0625,cosine)));
}
fn wW(si:SurfaceInteraction,prepared:OpenPbrPreparedBsdf,primary:bool,visible:bool)->vec3f{
if(samplingBounce>CAUSTIC_PHOTON_MAX_DEPTH||isCausticSpecular(prepared.material)||prepared.material.materialType==SHADOW_CATCHER){
return vec3f(0.0);
}
if(CAUSTIC_LIGHT_TRACING&&primary){
return vec3f(0.0);
}
let pg=bitcast<f32>(photonIndexWord(0u));
let screenPixels=bitcast<f32>(photonIndexWord(2u));
if(!(pg>0.0)||bitcast<f32>(photonIndexWord(3u))==1.0||(bitcast<f32>(photonIndexWord(3u))==2.0&&visible)){
return vec3f(0.0);
}
var radius=pg;
let experiments=photonIndexWord(7u);
let DE=f32(experiments>>8u);
let zn=select(DE,screenPixels,visible);
if(zn>0.0){
radius=min(radius,photonPixelFootprint(si)*zn);
}
let layer=select(0u,1u,visible&&screenPixels>0.0);
let nX=select(pg,2.0*bitcast<f32>(photonIndexWord(6u)),layer==1u);
let yB=vec3i(floor((si.position-vec3f(radius))/nX));
let AB=vec3i(floor((si.position+vec3f(radius))/nX));
let buckets=photonIndexWord(5u);
let zg=8u+layer*buckets*2u;
let indexStart=8u+buckets*4u+layer*photonIndexWord(4u);
let emitted=f32(photonIndexWord(4u));
var sum=vec3f(0.0);
for(var z=yB.z;z<=AB.z;z++){
for(var y=yB.y;y<=AB.y;y++){
for(var x=yB.x;x<=AB.x;x++){
let yR=vec3i(x,y,z);

let BZ=vec3f(yR)*nX;
let padding=max(vec3f(nX*1e-5),abs(BZ)*1e-6);
let closest=clamp(si.position,BZ-padding,BZ+vec3f(nX)+padding);
if(distance(closest,si.position)>=radius){continue;}
let sr=Ec(yR);
let offset=photonIndexWord(zg+sr*2u);
let count=photonIndexWord(zg+1u+sr*2u);
for(var i=offset;i<offset+count;i++){
let index=photonIndexWord(indexStart+i);
let record=photonLoad(index);
let position=bitcast<vec3f>(record.xyz);

if(any(vec3i(floor(position/nX))!=yR)||distance(position,si.position)>=radius){
continue;
}
var lS=radius;
if((experiments&1u)!=0u){
let scale=bitcast<f32>(photonIndexWord(8u+buckets*4u+u32(emitted)*3u+index));
lS=min(radius,pg*scale);
if(!(lS>0.0)||distance(position,si.position)>=lS){continue;}
}
let directions=photonIndexWord(8u+buckets*4u+u32(emitted)*2u+index);
let normal=tK(vec2f(f32(directions&255u)/255.0,f32((directions>>8u)&127u)/127.0));
if(dot(normal,si.faceNormal)<0.9){
continue;
}
if(CAUSTIC_MNEE&&samplingBounce<=CAUSTIC_MNEE_MAX_DEPTH&&(directions&32768u)!=0u&&prepared.material.baseWeight*(1.0-prepared.material.baseMetalness)*(1.0-prepared.material.transmissionWeight)>0.0&&prepared.material.subsurfaceWeight==0.0){
continue;
}
let jr=tK(vec2f(f32((directions>>16u)&255u),f32(directions>>24u))/255.0);
var flux=photonDecodeFlux(record.w)/emitted;
if(SPECTRAL){
flux=sampling_spectral_rgb_filter(flux,si.spectralChannel);
}
var pdf:f32;
let response=qn(prepared,jr,&pdf);
sum+=response*flux*(radius*radius)/(lS*lS);
}
}
}
}
return sum/(PI*radius*radius);
}
`;function Iv(i=!1){return i?xc.replace("var sum=vec3f(0.0);",`let xc=ag(am,rtUniform.sequenceSeed^0x91e10da5u);
let Dv=vec2u(cw(xc^0x68bc21ebu),cw(xc^0x967a889bu));
let zA=ar+Dv;
let Du=(zA.x&1u)|((zA.y&1u)<<1u);
var sum=vec3f(0.0);`).replace("let record=photonLoad(index);",`if(primary&&(ag(index,xc^0x02e5be93u)&3u)!=Du){continue;}
let record=photonLoad(index);`).replace("var flux=photonDecodeFlux(record.w)/emitted;",`var flux=photonDecodeFlux(record.w)/emitted;
if(primary){flux*=4.0;}`):xc}function Bv(i=-1,e=!1){const t=Iv(e);if(i<50)return t;if(i>=80){const r=i>=130||i===81,n=i<100,s=i-(r?130:100),o=n?"visible":`!visible&&samplingBounce==${s}u`,l=i===82?"vec3f(photonPixelFootprint(si),radius,1.0)":r?"si.faceNormal":"si.position";return`var<private> photonQueryStats:vec3f;
`+t.replace("return sum/(PI*radius*radius);",`if(${o}){photonQueryStats=${l};}return sum/(PI*radius*radius);`)}const a=i===50||i===73?"visible":i===72?"!visible":`!visible&&samplingBounce==${i-51}u`;return`var<private> photonQueryStats:vec3f;
`+t.replace("var sum=vec3f(0.0);","var sum=vec3f(0.0);var reads=0u;var passed=0u;").replace("let index=photonIndexWord(indexStart+i);","reads++;let index=photonIndexWord(indexStart+i);").replace(i===73?"var flux=photonDecodeFlux":"let directions=photonIndexWord",i===73?"passed++;var flux=photonDecodeFlux":"passed++;let directions=photonIndexWord").replace("return sum/(PI*radius*radius);",`if(${a}){photonQueryStats${i===72?"+":""}=vec3f(f32(reads),f32(passed),1.0);}return sum/(PI*radius*radius);`)}const Lv=`fn dO(point:vec3f,height:f32,radius:f32)->f32{
let gL=length(point);
if(gL<0.00001){
return-radius;
}

let jZ=radius*point.y/gL;
let jK=-1.5*height;
var surfaceRadius:f32;
if(jZ>=0.0){
surfaceRadius=radius;
}
else if(jZ<jK){
surfaceRadius=-height*gL/point.y;
}
else{
let factor=1.0
-jZ*jZ/(3.0*jK*jK);
surfaceRadius=radius*factor;
}
return gL-surfaceRadius;
}

fn fB(origin:vec3f,direction:vec3f)->vec3f{
if(!USE_GROUNDED_BACKGROUND){
return direction;
}
let params=rtUniform.groundedBackgroundParams;
let bX=normalize(direction);
let center=vec3f(
rtUniform.groundedBackgroundCenter.x,
params.z+params.x,
rtUniform.groundedBackgroundCenter.y
);
let bq=origin-center;
let fk=dot(bq,bX);
let aO=fk*fk
-dot(bq,bq)+params.y*params.y;
if(
aO<=0.0
||dO(bq,params.x,params.y)>0.0
){
return direction;
}

var cO=-fk+sqrt(aO);
if(cO<=0.0){
return direction;
}

let sb=bq+bX*cO;
if(sb.y>=0.0){
return normalize(sb);
}

if(bX.y<-0.00001&&params.y>1.5*params.x){
let jq=(-params.x-bq.y)/bX.y;
let rS=bq+bX*jq;
let sH=(2.0/3.0)
*sqrt(params.y*params.y-2.25*params.x*params.x);
if(jq>0.0&&length(rS.xz)<=sH){
return normalize(rS);
}
}

var cX=0.0;
for(var i=0;i<14;i++){
let fU=(cX+cO)*0.5;
let uJ=bq+bX*fU;
if(dO(uJ,params.x,params.y)>0.0){
cO=fU;
}
else{
cX=fU;
}
}
let hit=bq+bX*((cX+cO)*0.5);
return normalize(hit);
}

fn gm(ray:Ray)->vec4f{
var bg=vec4f(0.0);
if(USE_BACKGROUND_MAP){
let d=fB(ray.o,ray.d);
let t=rtUniform.backgroundMapTransform;
let vA=vec3f(t.x*d.x-t.y*d.z,d.y,t.y*d.x+t.x*d.z);
let rotation=rtUniform.backgroundMapRotation;
let hU=transpose(mat3x3f(rotation[0].xyz,rotation[1].xyz,rotation[2].xyz))*vA;
let aT=textureLinear(backgroundMap,fo(hU));
bg=vec4f(aT.rgb*t.z,aT.a);
}
else if(USE_BACKGROUND){
bg=rtUniform.backgroundColor;
}
else if(USE_ENVMAP){
bg=textureLinear(envMap,dm(ray.d));
}
return bg;
}

`,Jn=64,Sc=32,Ov=1e-30,Dv=`
fn oR(volume:eJ)->bool{
return volume.noiseParams.z>0.5||volume.noiseParams.y>0.0;
}
fn mH(p:vec3f,volume:eJ)->f32{
var mask=1.0;
if(volume.noiseParams.z>0.5){
mask=zO(p,volume.noiseSizeOctaves,volume.noiseOffsetCoverage,volume.noiseParams.x,volume.noiseParams.w);
}
if(volume.noiseParams.y>0.0){
let local=sk(volume,p);
let edge=select(max(max(abs(local.x),abs(local.y)),abs(local.z)),length(local),volume.params.w>0.5);
mask*=smoothstep(0.0,volume.noiseParams.y,1.0-edge);
}

return clamp(mask,0.0,1.0);
}

fn Bo(ray:Ray,volume:eJ,interval:vec2f,tag:u32,hJ:f32)->vec2f{
var tau=0.0;
var start=interval.x;
for(var j=0;j< ${Sc};j++){
let end=mix(interval.x,interval.y,f32(j+1)/ ${Sc}.0);
let t=mix(start,end,cC(tag+ ${2*Jn}u+u32(j)));
let mask=mH(ray.o+t*ray.d,volume);
if(mask>0.0){
let span=vec2f(start,end);
let delta=mask*gg(ray,volume,span);
if(hJ>=0.0&&hJ<tau+delta){
return vec2f(volumeDistance(ray,volume,span,(hJ-tau)/mask),tau);
}
tau+=delta;
}
start=end;
}
return vec2f(INF,tau);
}
fn vH(ray:Ray,volume:eJ,interval:vec2f,GT:f32,tag:u32)->f32{
var t=interval.x;var u=GT;
for(var step=0;step< ${Jn};step++){
t=volumeDistance(ray,volume,vec2f(t,interval.y),-log(1.0-u));
if(t>=interval.y){return INF;}
if(cC(tag+u32(step)*2u)<mH(ray.o+t*ray.d,volume)){return t;}
u=cC(tag+u32(step)*2u+1u);
}
return Bo(ray,volume,vec2f(t,interval.y),tag,-log(1.0-u)).x;
}
fn ke(ray:Ray,volume:eJ,interval:vec2f,tag:u32)->f32{
if(interval.y<=interval.x||volume.params.x<=0.0){return 1.0;}
if(!oR(volume)){return exp(-gg(ray,volume,interval));}
var t=interval.x;var tr=1.0;
for(var step=0;step< ${Jn};step++){
let u=cC(tag+u32(step)*2u);
t=volumeDistance(ray,volume,vec2f(t,interval.y),-log(1.0-u));
if(t>=interval.y){return tr;}
tr*=1.0-mH(ray.o+t*ray.d,volume);
if(tr<0.05){
let q=min(1.0,tr/0.05);
if(cC(tag+u32(step)*2u+1u)>=q){return 0.0;}
tr/=q;
}
}
return tr*exp(-Bo(ray,volume,vec2f(t,interval.y),tag,-1.0).y);
}
fn Bp(ray:Ray,maximum:f32)->f32{
var tr=1.0;
for(var i=0;i<rtUniform.volumeCount;i++){
let volume=rtUniform.volumeRecords[i];
tr*=ke(ray,volume,jM(ray,volume,maximum),0xa710u+u32(i)*256u);
}
return tr;
}
fn volumeHasDensity(ray:Ray,maximum:f32)->bool{
for(var i=0;i<rtUniform.volumeCount;i++){
let volume=rtUniform.volumeRecords[i];
let interval=jM(ray,volume,maximum);
if(volume.params.x>0.0&&interval.y>interval.x){return true;}
}
return false;
}
`,ah=`  var near=ray.tMin;
var far=maximum;
for(var axis=0;axis<3;axis++){
if(direction[axis]==0.0){
if(abs(origin[axis])>1.0){return vec2f(0.0);}
}else{
let a=(-1.0-origin[axis])/direction[axis];
let b=(1.0-origin[axis])/direction[axis];
near=max(near,min(a,b));far=min(far,max(a,b));
}
}
return vec2f(near,max(near,far));
`,rh=`
fn ja(ray:Ray,maximum:f32)->vec2f{
let m=rtUniform.volumeRecords[0].worldToLocal;
let scale=vec3f(m[0].x,m[1].y,m[2].z);
let origin=(ray.o-m[3].xyz)*scale;
let direction=ray.d*scale;
${ah}}
fn qD(span:vec2f)->f32{
return rtUniform.volumeRecords[0].params.x*(span.y-span.x);
}
fn volumeTransmittance(ray:Ray,maximum:f32)->f32{
return exp(-qD(ja(ray,maximum)));
}
`,nh=`
fn sk(volume:eJ,p:vec3f)->vec3f{
return(volume.worldToLocal*vec4f(p-volume.worldToLocal[3].xyz,0.0)).xyz;
}
fn jM(ray:Ray,volume:eJ,maximum:f32)->vec2f{
let origin=sk(volume,ray.o);
let direction=(volume.worldToLocal*vec4f(ray.d,0.0)).xyz;
if(volume.params.w>0.5){
let a=dot(direction,direction);
let center=-dot(origin,direction)/a;
let closest=origin+center*direction;
let EA=(1.0-dot(closest,closest))/a;
if(EA<0.0||a<=0.0){return vec2f(0.0);}
let radius=sqrt(EA);
let near=max(ray.tMin,center-radius);
return vec2f(near,max(near,min(maximum,center+radius)));
}
${ah}}

fn gg(ray:Ray,volume:eJ,interval:vec2f)->f32{
let length=interval.y-interval.x;
let density=volume.params.x;
if(length<=0.0||density<=0.0){return 0.0;}
let k=volume.params.y;
if(k==0.0){return density*length;}
let s=k*ray.d.y;
let z=s*length;
let Fz=ray.o.y+interval.x*ray.d.y;
var logTau:f32;
if(abs(z)<0.01){
let z2=z*z;
logTau=log(density)-k*(Fz-volume.params.z)+log(length)-0.5*z+z2/24.0-z2*z2/2880.0;
}else{
var Fv=Fz;
if(s<0.0){Fv=ray.o.y+interval.y*ray.d.y;}
logTau=log(density)-k*(Fv-volume.params.z)+log(1.0-exp(-abs(z)))-log(abs(s));
}

return exp(clamp(logTau,-100.0,80.0));
}
fn volumeDistance(ray:Ray,volume:eJ,interval:vec2f,nS:f32)->f32{
let density=volume.params.x;
if(density<=0.0){return INF;}
if(volume.params.y==0.0){return interval.x+nS/density;}
if(nS>=gg(ray,volume,interval)){return INF;}
if(nS==0.0){return interval.x;}
let k=volume.params.y;
let s=k*ray.d.y;
let Ht=log(density)-k*(ray.o.y+interval.x*ray.d.y-volume.params.z);
let uF=log(nS)-Ht;
if(s==0.0){return interval.x+exp(clamp(uF,-100.0,80.0));}
let q=uF+log(abs(s));
var length:f32;
if(q<-5.0){
let u=exp(q);let EB=select(-u,u,s>0.0);
length=exp(clamp(uF,-100.0,80.0))*(1.0+EB*0.5+u*u/3.0+EB*u*u*0.25);
}else if(s>0.0){
if(q>=0.0){return INF;}
length=-log(1.0-exp(q))/s;
}else{
if(q>40.0){length=q/-s;}
else{length=log(1.0+exp(q))/-s;}
}
return interval.x+length;
}
fn volumeTransmittance(ray:Ray,maximum:f32)->f32{
var tau=0.0;
for(var i=0;i<rtUniform.volumeCount;i++){
let volume=rtUniform.volumeRecords[i];
tau+=gg(ray,volume,jM(ray,volume,maximum));
}
return exp(-tau);
}
`;function Px(i){return i==="singleBox"?rh:nh}function Uv(i="analytic"){if(i==="singleBox")return rh+`
fn ym(span:vec2f,tr:f32,outAux:ptr<function,RayTraceAuxiliary>){

if(span.y<=span.x){return;}
(*outAux).isBlank=false;
let albedo=(1.0-tr)*rtUniform.volumeRecords[0].colorAnisotropy.rgb;
(*outAux).albedo=fma(vec3f(tr),(*outAux).albedo,albedo);
(*outAux).normal*=tr;
}
`;const e=i==="tracking";return nh+`${e?Dv+`
`:""}

fn ym(ray:Ray,maximum:f32,outAux:ptr<function,RayTraceAuxiliary>){
var intervals:array<vec2f, ${Or}>;
var start=maximum;
for(var i=0;i<rtUniform.volumeCount;i++){
let volume=rtUniform.volumeRecords[i];
let span=jM(ray,volume,maximum);
if(volume.params.x>0.0&&span.y>span.x){
intervals[i]=span;
start=min(start,span.x);
}
}
if(start>=maximum){return;}
(*outAux).isBlank=false;
var tr=1.0;
var albedo=vec3f(0.0);
for(var step=0;step< ${2*Or-1};step++){
var end=maximum;
for(var i=0;i<rtUniform.volumeCount;i++){
let span=intervals[i];
if(span.x>start){end=min(end,span.x);}
if(span.y>start){end=min(end,span.y);}
}
var tau=0.0;
var tint=vec3f(0.0);
for(var i=0;i<rtUniform.volumeCount;i++){
if(intervals[i].x>start||intervals[i].y<=start){continue;}
let volume=rtUniform.volumeRecords[i];
${e?"var":"let"} depth=gg(ray,volume,vec2f(start,end));${e?`
if(oR(volume)){
depth=-log(max(ke(ray,volume,vec2f(start,end),0xb810u+u32(i)*256u), ${Ov}));
}`:""}
tau+=depth;
tint+=depth*volume.colorAnisotropy.rgb;
}
if(tau>0.0){
let next=tr*exp(-tau);
albedo+=(tr-next)*(tint/tau);
tr=next;
}
if(tr==0.0||end>=maximum){break;}
start=end;
}
(*outAux).albedo=tr*(*outAux).albedo+albedo;
(*outAux).normal*=tr;
}
`}function zv(i="analytic"){const e=i==="singleBox",t=i==="tracking",a=`var u=sample1D(bf(BOUNCE_STRIDE-1u-u32(i)));
if(resample){u=cC(0xf091u+u32(i));}`;return`
fn xY(path:ptr<function,Path>,si:ptr<function,SurfaceInteraction>,resample:bool${e?", first: bool, cameraSpan: vec2f":""})->i32{
if((*si).mediumType>0||(*si).volumeSuppressed){return-1;}
let maximum=select(INF,(*si).rayT,(*si).hit);
${e?`  var interval=cameraSpan;

if(!first){interval=ja((*path).ray,maximum);}
if(interval.y<=interval.x){return-1;}
let i=0;
${a}
let nearest=interval.x+(-log(1.0-u))/rtUniform.volumeRecords[0].params.x;
let winner=select(-1,i,nearest<interval.y);`:`  var nearest=maximum;var winner=-1;
for(var i=0;i<rtUniform.volumeCount;i++){
let volume=rtUniform.volumeRecords[i];
let interval=jM((*path).ray,volume, ${t?"nearest":"maximum"});
if(interval.y<=interval.x||volume.params.x<=0.0){continue;}
${a}
${t?`var candidate=volumeDistance((*path).ray,volume,interval,-log(1.0-u));
if(oR(volume)){candidate=vH((*path).ray,volume,interval,u,0xc910u+u32(i)*256u);}`:"let candidate = volumeDistance((*path).ray, volume, interval, -log(1.0 - u));"}
if(candidate<interval.y&&candidate<nearest){nearest=candidate;winner=i;}
}`}
if(winner>=0){

if(!(*path).fromEye){
lw(path,(*si).spectralChannel,nearest);
if((*path).hitLight){(*path).abort=true;return winner;}
}
(*path).ray.o+=nearest*(*path).ray.d;
(*si).position=(*path).ray.o;

(*si).triangleIndex=-1;(*si).instanceIndex=-1;
}
return winner;
}
`}function kv(i="analytic",e=!1){return Uv(i)+zv(i)+`
fn yc(path:ptr<function,Path>,si:ptr<function,SurfaceInteraction>,winner:i32,depth:ptr<function,i32>){
let volume=rtUniform.volumeRecords[${i==="singleBox"?"0":"winner"}];
(*path).beta*=volume.colorAnisotropy.rgb;
(*path).alpha=1.0;(*path).volumeScattered=true;
(*path).scatteringMediumEntered=true;
if(max(max((*path).beta.x,(*path).beta.y),(*path).beta.z)<=0.0){(*path).abort=true;return;}
let wS=(*si).mediumAnisotropy;
(*si).mediumAnisotropy=volume.colorAnisotropy.w;
var material:OpenPbrResolvedMaterial;var prepared:OpenPbrPreparedBsdf;
bounceIndex=u32(*depth);

${e?`  causticAdvance(path, material, false, false);
`:""}  let lp=rY(si,material,prepared,path,vec3f(0.0),false);
(*si).mediumAnisotropy=wS;
(*path).ray=zP((*path).ray.o,lp.direction);
(*path).scatteringPdf=lp.pdf;(*path).scatteringIsDelta=false;
(*path).fromEye=false;(*path).isNextRefraction=false;
*depth+=1;
if(USE_RR&&*depth>=RR_MAX){
let yk=min(1.0,max(max((*path).beta.x,(*path).beta.y),(*path).beta.z));
if(sample1D(bf(RUSSIAN_ROULETTE))>=yk){(*path).abort=true;}
else{(*path).beta/=yk;}
}
}
`}function Nv(i=Ga,e={}){return`
fn BG(ray:Ray,si:ptr<function,SurfaceInteraction>,ma:ptr<function,OpenPbrResolvedMaterial>){
(*si).triangleIndex=-1;(*si).instanceIndex=-1;
var AY=ray;
for(var layer=0;layer< ${i};layer++){
intersectScene(AY,si,0,false,false,layer==0);
${Wt("ma","(*si)",e)}
if(!(*si).hit||(*ma).alpha>0.0||!bI((*ma).materialType,true)){break;}
AY=ck(AY,*si);
}
}
`}function $v(i,e="analytic",t=Ga,a=!1,r={},n="",s=!1,o=!1,l){const c=l!==void 0&&!Ci(l),u=e==="singleBox",f=u?", cameraSpan":"",d={path:["Path","path"],si:["SurfaceInteraction","si"],ma:["OpenPbrResolvedMaterial","ma"],aux:["RayTraceAuxiliary","*outAux"],depth:["i32","depth"],event:["i32","event"],primarySi:["SurfaceInteraction","primarySi"],primaryMa:["OpenPbrResolvedMaterial","primaryMa"],coverage:["f32","coverage"],split:["bool","split"],front:["bool","front"],back:["vec4f","back"],backAux:["RayTraceAuxiliary","backAux"],query:["bool","query"],resample:["bool","resample"],skipVolume:["bool","skipVolume"],first:["bool","first"],opaque:["bool","isOpaque"],completion:["u32","completionBounce"],...ih},h=`uY(&path,&si);
primarySi.spectralChannel=spChannel;primarySi.wavelength=mz;
back=vec4f(sampling_spectral_rgb_filter(back.rgb,spChannel),back.a);`;return Nv(t,r)+`
${a?Ls("spVolume",d):""}fn oT(uv:vec2f,ray:Ray,EY:SurfaceInteraction,EX:OpenPbrResolvedMaterial,traceVolume:bool${u?", cameraSpan: vec2f":""},outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
var si=EY;var ma=EX;${a?`
if(vt){si.spectralChannel=select(spChannel,0,ch);si.wavelength=mz;}`:""}
var path:Path;path.ray=ray;path.beta=vec3f(1.0);path.fromEye=true;
path.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
${s?`  resetRadianceSplit();
`:""}  let Co=path;
var primarySi=si;var primaryMa=ma;
let hH=*outAux;
var coverage=1.0;var split=false;var front=false;
var back:vec4f;var backAux:RayTraceAuxiliary;
var depth=0;var event=0;var query=false;var resample=false;
var skipVolume=false;var first=true;
var isOpaque=false;
${l?Qf(l)+`
`:""}  let bounceLimit=max(rtUniform.bounces,0);
let limit=min(bounceLimit* ${yi}, ${t});
${a?`  let spSlot=uX;uX++;
if(ch&&spChannel>1&&fI[spSlot].ready){return yg(spSlot,outAux);}
var spResume=false;var completionBounce=0u;
if(ch&&spChannel>1&&il==spSlot){
${Ds("spVolume",d)}
spResume=true; ${h}
}
`:""}  for(var step=0;step< ${(t+1)*2+2};step++){
${r.graph?.precomputed!==void 0?`let sW= ${a?"!spResume && query":"query"};
if(sW){intersectScene(path.ray,&si,depth,event!=0,path.isNextRefraction,false);}

mx_vertex(sW,&ma,&si,u32(depth),true);
if(sW){${r.materialXNormals?`
      materialx_normal(&si);`:""}`:`if(${a?"!spResume && query":"query"}){
intersectScene(path.ray,&si,depth,event!=0,path.isNextRefraction,false);
${Wt("&ma","si",r)}`}
if(event==0&&si.hit&&ma.materialType==STANDARD){
(*outAux).albedo=select(ma.baseColor,vec3f(1.0),ma.transmissionWeight>0.5);
(*outAux).normal=select(si.normal,-si.normal,dot(si.normal,si.position-cameraUniform.viewInv[3].xyz)>0.0);
si.albedoSampled=ma.transmissionWeight>0.5;
eq(outAux);
}
}
query=true;
${a?`if (!spResume) {
      completionBounce = samplingBounce;`:"let completionBounce = samplingBounce;"}
samplingBounce=u32(depth);
${a?`    }
`:""}    var winner=-1;
if(${a?"!spResume && ":""}traceVolume&&!skipVolume){winner=xY(&path,&si,resample${u?", first, cameraSpan":""});}
skipVolume=false;
if(winner>=0){

if(event==0){isOpaque=true;}
if((isOpaque&&depth>bounceLimit)||event>=limit){path.abort=true;}
else if(!path.abort){yc(&path,&si,winner,&depth);}
first=false;resample=false;event++;
}else{
if(${i?"true":"false"} &&first&&path.fromEye&&si.hit&&bI(ma.materialType,true)&&ma.alpha<1.0){

split=true;coverage=clamp(ma.alpha,0.0,1.0);
primarySi=si;primaryMa=ma;
si.albedoSampled=false;
path.ray=ck(path.ray,si);
first=false;resample=true;
continue;
}
if(event==0){isOpaque=ma.transmissionWeight<0.001&&ma.subsurfaceWeight<0.001&&ma.alpha>0.99;}
first=false;
if(path.fromEye&&si.hit&&ma.materialType==SHADOW_CATCHER){
(*outAux).isShadowCatcher=true;
(*outAux).shadowCounts=sampleShadowCatcher(si,0,&path);
path.li=vec3f(1.0);path.alpha=1.0;path.abort=true;
}else{
${a?`        if(ch&&event>0&&ma.transmissionWeight>0.001&&hI(ma)){
${Os("spVolume",d)}
il=spSlot; ${h}
}
`:""}        if(event>0){
samplingBounce=completionBounce;

var zH=depth;
hq(&path,&zH,&si,&ma,resample);
}
if(event>=limit){path.abort=true;}
if(!path.abort){
var ignored=false;
ow(uv,&path,&depth,&si,&ma,outAux,&ignored,isOpaque&&depth>bounceLimit);

resample=ignored;
if(!ignored){depth++;}${o?"":`
if(!traceVolume&&!SPECTRAL&& ${i?"!split && ":""}si.albedoSampled){path.abort=true;}`}
}
}
event++;
}
${a?`    spResume = false;
`:""}${l?Jf(l)+`
`:""}    if(path.abort){
${s?`      finalizeRadianceSplit(&path, outAux);
`:""}      let result=vec4f(path.li,path.alpha);
if(!split||coverage<=0.0){return ${a?"spFinish(spSlot, result, *outAux)":"result"};}
if(front){
(*outAux).albedo=mix(backAux.albedo,(*outAux).albedo,coverage);
${s?`        (*outAux).specularRadiance = mix(backAux.specularRadiance, (*outAux).specularRadiance, coverage);
`:""}        let bC=mix(backAux.normal,(*outAux).normal,coverage);
(*outAux).normal=select(vec3f(0.0),normalize(bC),dot(bC,bC)>1e-12);
(*outAux).isBlank=backAux.isBlank&&(*outAux).isBlank;
(*outAux).isShadowCatcher=backAux.isShadowCatcher&&(*outAux).isShadowCatcher;
(*outAux).shadowCounts=mix(backAux.shadowCounts,(*outAux).shadowCounts,coverage);
return ${a?"spFinish(spSlot, mix(back, result, coverage), *outAux)":"mix(back, result, coverage)"};
}
back=result;backAux=*outAux;
front=true;path=Co;si=primarySi;ma=primaryMa;ma.alpha=1.0;
${s?`      resetRadianceSplit();
`:""}      *outAux=hH;
depth=0;event=0;query=false;resample=false;skipVolume=true;
}
}
return ${a?"spFinish(spSlot, vec4f(path.li, path.alpha), *outAux)":"vec4f(path.li, path.alpha)"};
}
fn integrator(uv:vec2f,ray:Ray,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
var si:SurfaceInteraction;var ma:OpenPbrResolvedMaterial;
${c?wv+`
`:""}  BG(ray,&si,&ma);
if(si.hit&&HAS_BEVEL&&rtUniform.bevel!=0&&ma.bevel>0.0){si.normal=lN(si,ma.bevel);}
${n}  if(si.hit&&(ma.materialType==STANDARD||ma.materialType==UNLIT)){
(*outAux).albedo=select(ma.baseColor,vec3f(1.0),ma.transmissionWeight>0.5);
(*outAux).normal=select(si.normal,-si.normal,dot(si.normal,si.position-cameraUniform.viewInv[3].xyz)>0.0);
si.albedoSampled=ma.transmissionWeight>0.5;
eq(outAux);
}
if(si.hit&&ma.materialType==SHADOW_CATCHER){
(*outAux).albedo=vec3f(1.0);
(*outAux).normal=select(si.normal,-si.normal,dot(si.normal,ray.d)>0.0);
si.albedoSampled=true;
}
var maximum=INF;
if(si.hit){maximum=si.rayT;}
${c?`  cameraSpan=ja(ray,maximum);
guideTr=exp(-qD(cameraSpan));
}
`:""}  let hH=*outAux;
${c?"":u?`  let cameraSpan=ja(ray,maximum);
let guideTr=exp(-qD(cameraSpan));`:`  let guideTr= ${e==="tracking"?"select(1.0, 0.0, volumeHasDensity(ray, maximum))":"volumeTransmittance(ray, maximum)"};`}

let td=guideTr<1.0&&si.hit&&!si.albedoSampled&&
(ma.alpha<1.0||jW(ma.specularRoughness,ma.baseMetalness)>0.0);
${Ci(l)?`
canSuspend=!td;
nE=guideTr;
`:l?`
canSuspend=queue.resume==0u&&!td;
nE=guideTr;vZ=hH.albedo;wa=hH.normal;
`:""}  let wavelengthSample=sample1D(CAMERA_WAVELENGTH);
let rng=s0;let counter=hashedCounter;
let single=rtUniform.dispersionWavelengths==1;
let dispersive=si.hit&&ma.transmissionWeight>0.001&&ma.transmissionDispersionScale>0.001;
let count=select(1,3,SPECTRAL&&!single);
var color=vec3f(0.0);var alpha=0.0;var guides=vec3f(0.0);var normals=vec3f(0.0);
var jc=true;
for(var channel=0;channel<count;channel++){
var wavelengthSi=si;var wavelengthMa=ma;var aux=hH;
s0=rng;hashedCounter=counter;samplingBounce=0u;
if(SPECTRAL&&(!single||dispersive)){
let Hs=min(i32(wavelengthSample*3.0),2);
wavelengthSi.spectralChannel=select(channel,Hs,single)+1;
wavelengthSi.wavelength=cm(u32(wavelengthSi.spectralChannel-1),select(wavelengthSample,fract(wavelengthSample*3.0),single));
${a?`      Cx(wavelengthSi.spectralChannel,wavelengthSi.wavelength,hI(ma));
if(ch){wavelengthSi.spectralChannel=0;}
`:""}      wavelengthMa.specularIor=sampling_cauchy_ior(wavelengthSi.wavelength,ma.specularIor,ma.transmissionDispersionScale,ma.dispersionAbbeNumber);
}
let result=oT(uv,ray,wavelengthSi,wavelengthMa,true${f},&aux);
${s?`    (*outAux).specularRadiance += aux.specularRadiance * select(1.0, 3.0, SPECTRAL && single && dispersive);
`:""}    if(guideTr<1.0){
if(td){
let GQ=s0;let DG=hashedCounter;
s0=rng;hashedCounter=counter;samplingBounce=0u;
var Aq=hH;
let ignored=oT(uv,ray,wavelengthSi,wavelengthMa,false${f},&Aq);
aux.albedo=Aq.albedo;aux.normal=Aq.normal;
s0=GQ;hashedCounter=DG;
}else{aux.albedo=hH.albedo;aux.normal=hH.normal;}
}
color+=result.rgb*select(1.0,3.0,SPECTRAL&&single&&dispersive);
alpha=max(alpha,result.a);guides+=aux.albedo;normals+=aux.normal;jc=jc&&aux.isBlank;
(*outAux).isShadowCatcher=aux.isShadowCatcher;(*outAux).shadowCounts=aux.shadowCounts;
}
(*outAux).albedo=guides/f32(count);(*outAux).normal=normals/f32(count);
(*outAux).isBlank=jc;
ym(${u?"cameraSpan, guideTr":"ray, maximum"},outAux);
return vec4f(color,alpha);
}
`}function Fv(i,e,t=!1,a=20,r=!1,n=20){return`
fn causticDim(slot:u32)->u32{return 1048576u+samplingBounce*4096u+slot;}
fn isCausticSpecular(m:OpenPbrResolvedMaterial)->bool{
return m.baseWeight*(1.0-m.baseMetalness)*(1.0-m.transmissionWeight)<=1e-6&&
m.subsurfaceWeight<=0.0&&m.fuzzWeight<=0.0&&m.coatWeight<=0.0&&m.causticRoughness<=0.1;
}
fn isCausticT(m:OpenPbrResolvedMaterial)->bool{
return isCausticSpecular(m)&&m.transmissionWeight==1.0&&m.causticRoughness==0.0&&!m.thinWalled&&!m.causticNormalMapped&&m.alpha>=1.0;
}
fn isCausticR(m:OpenPbrResolvedMaterial)->bool{
return isCausticSpecular(m)&&m.causticRoughness==0.0&&!m.causticNormalMapped&&m.alpha>=1.0;
}
fn causticHitOwned(path:Path,Fe:bool,CB:bool)->bool{
let r1= ${i} &&Fe&&path.causticMneeReceiver&&path.causticK==1u&&path.causticSingleT;
let r2= ${e} &&CB&&path.causticK>0u&&path.causticReceiverPrimary;
let r3=${t}&&path.causticPhotonReceiver&&path.causticK>0u;
return path.causticHasReceiver&&(r1||r2||r3);
}

var<private>causticHot:array<vec3f,15>;
fn causticHotRecord(path:Path,emission:vec3f,kind:u32){
if(!${r}){return;}
let value=max(max(path.beta.x*emission.x,path.beta.y*emission.y),path.beta.z*emission.z);
if(value<=100.0){return;}
causticHot[9][kind]+=1.0;
causticHot[0]+=vec3f(1.0,f32(samplingBounce),f32(path.causticK));
causticHot[1]+=vec3f(select(0.0,1.0,path.causticHasReceiver),select(0.0,1.0,path.causticSingleT),select(0.0,1.0,path.causticReceiverPrimary));
causticHot[2]+=vec3f(select(0.0,1.0,path.causticMneeReceiver),select(0.0,1.0,path.causticPhotonReceiver),value);
if(samplingBounce>=3u&&samplingBounce<=8u){causticHot[samplingBounce]+=vec3f(1.0,f32(path.causticK),value);}
}
fn causticEstimateRecord(value:vec3f,kind:u32){
if(!${r}){return;}
let peak=max(max(value.x,value.y),value.z);if(peak>100.0){causticHot[10u+kind]+=vec3f(1.0,f32(samplingBounce),peak);}
}
fn causticEmitterRecord(si:SurfaceInteraction,path:Path,weight:f32,emission:vec3f){
if(!${r}){return;}
let value=path.beta*weight*emission;if(max(max(value.x,value.y),value.z)<=100.0){return;}
let material=materialsBuffer[si.materialIndex];
causticHot[12]+=vec3f(1.0+dot(si.faceNormal,-path.ray.d),select(0.0,1.0,path.fromEye),material.doubleSided);
causticHot[13]+=vec3f(weight,material.matType,rtUniform.lightWeightTotal);
causticHot[14]+=vec3f(path.scatteringPdf,dot(material.emission,luminance),max(max(path.beta.x,path.beta.y),path.beta.z));
}
fn causticAdvance(path:ptr<function,Path>,m:OpenPbrResolvedMaterial,transmission:bool,surface:bool){
if(surface&&isCausticSpecular(m)){
(*path).causticK++;
(*path).causticSingleT=(*path).causticK==1u&&((isCausticT(m)&&transmission)||(isCausticR(m)&&!transmission));
}else{
(*path).causticK=0u;
(*path).causticSingleT=false;
(*path).causticPhotonReceiver=surface&&samplingBounce<=${n}u&&m.materialType!=SHADOW_CATCHER;
(*path).causticHasReceiver=m.materialType!=SHADOW_CATCHER;
(*path).causticMneeReceiver=surface&&samplingBounce<=${a}u&&
m.baseWeight*(1.0-m.baseMetalness)*(1.0-m.transmissionWeight)>0.0&&m.subsurfaceWeight==0.0;
(*path).causticReceiverPrimary=(*path).fromEye&&surface;
}
}
`}const Rx=`
fn causticFog(position:vec3f,direction:vec3f,Bu:f32,Gi:bool,inside:bool)->f32{
if(inside){return 1.0;}
return volumeTransmittance(zP(position,direction),select(Bu,INF,Gi));
}
`,Gv=48,Io=`
struct ShadowCatcherAccumulation{

mask:vec4f,
background:vec4f,

moments:vec4f,
}
`,Mc=.5,Wv=.98,jv=.98,Hv=.02,Vv=[.08,.2],qv=5,Yv=.75;function Xv(i){const[e,t]=Vv;return`
fn eq(aux:ptr<function,RayTraceAuxiliary>){
(*aux).guideTint=vec3f(1.0);
(*aux).guideRemain=1.0;
(*aux).guideBlendAlbedo=vec3f(0.0);
(*aux).guideBlendNormal=vec3f(0.0);
(*aux).guideOwnNormal=vec3f(0.0);
}

fn cM(si:ptr<function,SurfaceInteraction>)->vec3f{
let n=(*si).normal;
return select(n,-n,dot(n,(*si).position-cameraUniform.viewInv[3].xyz)>0.0);
}

fn cY(si:ptr<function,SurfaceInteraction>,ma:ptr<function,OpenPbrResolvedMaterial>,aux:ptr<function,RayTraceAuxiliary>){
let glass=(*ma).transmissionWeight> ${Mc};
(*aux).albedo=select((*ma).baseColor,vec3f(1.0),glass);
(*aux).normal=cM(si);
(*si).albedoSampled=glass${i?" && rtUniform.reflectedMetalGuides == 0u":""};
eq(aux);
}

fn ey(si:ptr<function,SurfaceInteraction>,aux:ptr<function,RayTraceAuxiliary>){
if((*aux).guideRemain<1.0){
(*aux).albedo=(*aux).guideBlendAlbedo+(*aux).guideRemain*(*aux).guideTint;
let n=(*aux).guideBlendNormal+(*aux).guideRemain*cM(si);
(*aux).normal=select((*aux).guideOwnNormal,normalize(n),dot(n,n)>1e-8);
}
(*si).albedoSampled=true;
}

fn kn(roughness:f32)->f32{
return 1.0-smoothstep(${e}, ${t},roughness);
}

fn jW(roughness:f32,metalness:f32)->f32{
if(!(metalness> ${jv})){return 0.0;}
if(rtUniform.reflectedMetalGuides==0u){return select(0.0,1.0,roughness<= ${Hv});}
return kn(roughness);
}

${i?`fn lR(ma:ptr<function,OpenPbrResolvedMaterial>)->bool{
let sw=(*ma).transmissionWeight*(1.0-(*ma).baseMetalness);
let CI=!HAS_MEDIUM||all((*ma).mediumScattering==vec3f(0.0));
return(*ma).materialType==STANDARD&&CI&&sw>= ${Wv};
}

`:""}fn tY(si:ptr<function,SurfaceInteraction>,ma:ptr<function,OpenPbrResolvedMaterial>,aux:ptr<function,RayTraceAuxiliary>,depth:i32){
let matType=(*ma).materialType;
if(matType!=STANDARD&&matType!=UNLIT){return;}
let glass=(*ma).transmissionWeight> ${Mc};
${i?`  let specularGuides = rtUniform.reflectedMetalGuides != 0u;
`:""}  if(!glass${i?" || specularGuides":""}){
let nB=cM(si);
let BP= ${i?"select((*ma).baseColor, vec3f(1.0), glass)":"(*ma).baseColor"};
var w=jW((*ma).specularRoughness,(*ma).baseMetalness);
${i?`    if(glass){

w=select(0.0,1.0,lR(ma));
}
`:""}    if((w<=0.0)&((*aux).guideRemain>=1.0)){
(*aux).albedo=(*aux).guideTint*BP;
(*aux).normal=nB;
(*si).albedoSampled=true;
}else{
if(w<1.0){
if((*aux).guideRemain>=1.0){(*aux).guideOwnNormal=nB;}
let share=(*aux).guideRemain*(1.0-w);
(*aux).guideBlendAlbedo+=share*(*aux).guideTint*BP;
(*aux).guideBlendNormal+=share*nB;
(*aux).guideRemain*=w;
}
if(w>0.0){

if(${i?"!glass && specularGuides":"rtUniform.reflectedMetalGuides != 0u"}){
(*aux).guideTint*=(*ma).specularWeight*(*ma).baseWeight*(*ma).baseColor;
}
}else{
let n=(*aux).guideBlendNormal;
(*aux).albedo=(*aux).guideBlendAlbedo;
(*aux).normal=select((*aux).guideOwnNormal,normalize(n),dot(n,n)>1e-8);
(*si).albedoSampled=true;
}
}
}
if(depth> ${qv-1}){(*si).albedoSampled=true;}
}
`}const Kv=`
const hV:array<vec4f,128> =array<vec4f,128>(
vec4f(-0.971247852,-0.202764958,0.999698818,0.0245412290),
vec4f(-0.808660269,0.547487736,0.997290432,0.0735645667),
vec4f(-0.942509234,0.187289074,0.992479563,0.122410677),
vec4f(-0.763038993,-0.558020830,0.985277653,0.170961902),
vec4f(-0.929654300,-0.00785388052,0.975702107,0.219101235),
vec4f(-0.656618595,0.740912974,0.963776052,0.266712785),
vec4f(-0.817265987,0.373183846,0.949528158,0.313681751),
vec4f(-0.793490529,-0.386950523,0.932992816,0.359895051),
vec4f(-0.860713601,-0.105764769,0.914209723,0.405241340),
vec4f(-0.604139447,0.619064212,0.893224299,0.449611336),
vec4f(-0.787263036,0.281084418,0.870086968,0.492898226),
vec4f(-0.673318744,-0.468566477,0.844853580,0.534997642),
vec4f(-0.799623907,0.0901312605,0.817584813,0.575808227),
vec4f(-0.570307195,-0.676738262,0.788346410,0.615231633),
vec4f(-0.627450705,0.452229142,0.757208824,0.653172851),
vec4f(-0.698281944,-0.294418186,0.724247098,0.689540565),
vec4f(-0.726036906,-0.153989345,0.689540505,0.724247098),
vec4f(-0.523753047,0.608020604,0.653172791,0.757208884),
vec4f(-0.671607554,0.233185455,0.615231574,0.788346410),
vec4f(-0.491990626,-0.494420350,0.575808167,0.817584813),
vec4f(-0.678437173,0.0412081257,0.534997642,0.844853580),
vec4f(-0.495611340,-0.807542920,0.492898196,0.870086968),
vec4f(-0.508582473,0.402262419,0.449611306,0.893224299),
vec4f(-0.537693322,-0.333672792,0.405241281,0.914209783),
vec4f(-0.614562631,-0.0568606183,0.359894961,0.932992816),
vec4f(-0.452296555,0.809743226,0.313681662,0.949528217),
vec4f(-0.492342144,0.317682207,0.266712755,0.963776052),
vec4f(-0.403601944,-0.406031638,0.219101220,0.975702107),
vec4f(-0.537260950,0.137945175,0.170961857,0.985277653),
vec4f(-0.404928178,-0.715918541,0.122410625,0.992479563),
vec4f(-0.386338592,0.556550741,0.0735644922,0.997290432),
vec4f(-0.445942074,-0.242918074,0.0245411359,0.999698818),
vec4f(-0.459759980,-0.175696611,-0.0245412234,0.999698818),
vec4f(-0.359771132,0.682195961,-0.0735645741,0.997290432),
vec4f(-0.412575692,0.205535084,-0.122410707,0.992479503),
vec4f(-0.336475104,-0.646421731,-0.170961946,0.985277653),
vec4f(-0.429363400,0.0166855231,-0.219101310,0.975702107),
vec4f(-0.319253087,-0.925218344,-0.266712844,0.963776052),
vec4f(-0.294470191,0.430103362,-0.313681722,0.949528158),
vec4f(-0.281283021,-0.387403429,-0.359895051,0.932992816),
vec4f(-0.358183086,-0.0808178857,-0.405241340,0.914209723),
vec4f(-0.271769434,0.854052365,-0.449611366,0.893224299),
vec4f(-0.244775921,0.311606824,-0.492898166,0.870087028),
vec4f(-0.244355842,-0.552090824,-0.534997702,0.844853520),
vec4f(-0.283291280,0.112162955,-0.575808167,0.817584813),
vec4f(-0.224362880,-0.823741674,-0.615231693,0.788346350),
vec4f(-0.210826442,0.610893846,-0.653172851,0.757208824),
vec4f(-0.191608176,-0.297364026,-0.689540684,0.724246979),
vec4f(-0.207833603,-0.124338157,-0.724247158,0.689540505),
vec4f(-0.176593989,0.814833522,-0.757208824,0.653172851),
vec4f(-0.158949688,0.293469012,-0.788346469,0.615231514),
vec4f(-0.152046368,-0.648668587,-0.817584813,0.575808167),
vec4f(-0.167782038,0.0643178672,-0.844853640,0.534997463),
vec4f(-0.128430068,-0.907204390,-0.870087028,0.492898136),
vec4f(-0.115809105,0.572147131,-0.893224299,0.449611366),
vec4f(-0.103222348,-0.403248310,-0.914209783,0.405241221),
vec4f(-0.112737618,-0.0319865458,-0.932992816,0.359895051),
vec4f(-0.0796749964,0.955433667,-0.949528217,0.313681602),
vec4f(-0.0672519580,0.453793734,-0.963776052,0.266712725),
vec4f(-0.0551275201,-0.538435221,-0.975702167,0.219101071),
vec4f(-0.0426490456,0.204346836,-0.985277653,0.170961812),
vec4f(-0.0306719355,-0.790655255,-0.992479503,0.122410700),
vec4f(-0.0184057076,0.708510995,-0.997290492,0.0735644475),
vec4f(-0.00613544276,-0.291185349,-0.999698818,0.0245412104),
vec4f(0.00613530306,-0.244297966,-0.999698818,-0.0245413855),
vec4f(0.0184059385,0.755400777,-0.997290432,-0.0735646188),
vec4f(0.0306059923,0.253786176,-0.992479503,-0.122410871),
vec4f(0.0429276451,-0.743136168,-0.985277653,-0.170961991),
vec4f(0.0701737553,0.00441496586,-0.975702107,-0.219101235),
vec4f(0.0674433559,-0.992085159,-0.963776052,-0.266712904),
vec4f(0.0794365108,0.499346048,-0.949528158,-0.313681781),
vec4f(0.0915081054,-0.485832185,-0.932992756,-0.359895200),
vec4f(0.101071075,-0.0861614645,-0.914209723,-0.405241400),
vec4f(0.116242222,0.872919321,-0.893224180,-0.449611515),
vec4f(0.126407236,0.359021723,-0.870086908,-0.492898285),
vec4f(0.139908314,-0.603366435,-0.844853580,-0.534997642),
vec4f(0.168981716,0.0979395211,-0.817584693,-0.575808346),
vec4f(0.164669126,-0.853637457,-0.788346410,-0.615231633),
vec4f(0.175589874,0.605686426,-0.757208705,-0.653172970),
vec4f(0.181917489,-0.321471483,-0.724247038,-0.689540625),
vec4f(0.219242185,-0.135647133,-0.689540565,-0.724247098),
vec4f(0.212299466,0.790099680,-0.653172910,-0.757208765),
vec4f(0.208243251,0.240495890,-0.615231574,-0.788346469),
vec4f(0.234419063,-0.640313387,-0.575808048,-0.817584932),
vec4f(0.315854102,0.0532567836,-0.534997344,-0.844853759),
vec4f(0.260333687,-0.894772291,-0.492898196,-0.870086968),
vec4f(0.265374005,0.502337217,-0.449611217,-0.893224359),
vec4f(0.267429054,-0.339113116,-0.405241072,-0.914209843),
vec4f(0.380209267,-0.0445682108,-0.359895110,-0.932992756),
vec4f(0.307221651,0.891683638,-0.313681692,-0.949528217),
vec4f(0.296788067,0.329054117,-0.266712576,-0.963776112),
vec4f(0.317195147,-0.457708418,-0.219100907,-0.975702226),
vec4f(0.419729054,0.148764044,-0.170961887,-0.985277653),
vec4f(0.349995196,-0.727014899,-0.122410536,-0.992479563),
vec4f(0.356363803,0.594497383,-0.0735642835,-0.997290492),
vec4f(0.434345096,-0.231501341,-0.0245412868,-0.999698818),
vec4f(0.480473697,-0.164373189,0.0245413091,-0.999698818),
vec4f(0.392657876,0.681903303,0.0735647827,-0.997290432),
vec4f(0.492657542,0.218807966,0.122411035,-0.992479503),
vec4f(0.409054011,-0.584142148,0.170961916,-0.985277653),
vec4f(0.569577277,0.0289491210,0.219101399,-0.975702107),
vec4f(0.442882210,-0.855257273,0.266713053,-0.963775992),
vec4f(0.459734946,0.387970626,0.313681692,-0.949528217),
vec4f(0.513070345,-0.343044043,0.359895140,-0.932992756),
vec4f(0.629031241,-0.0690753013,0.405241549,-0.914209664),
vec4f(0.483215511,0.773316741,0.449611664,-0.893224120),
vec4f(0.586818159,0.310843110,0.492898226,-0.870086968),
vec4f(0.528679490,-0.427168757,0.534997761,-0.844853461),
vec4f(0.683721542,0.126429096,0.575808465,-0.817584634),
vec4f(0.517971814,-0.658907175,0.615231574,-0.788346410),
vec4f(0.548397303,0.476606160,0.653172910,-0.757208765),
vec4f(0.695181608,-0.259932309,0.689540744,-0.724246919),
vec4f(0.748597383,-0.117820688,0.724247038,-0.689540625),
vec4f(0.556980729,0.641256869,0.757208884,-0.653172791),
vec4f(0.741829991,0.268901259,0.788346529,-0.615231454),
vec4f(0.647817433,-0.477341115,0.817584991,-0.575807929),
vec4f(0.816602290,0.0779312477,0.844853580,-0.534997642),
vec4f(0.599919200,-0.671730816,0.870087087,-0.492898077),
vec4f(0.724726558,0.447135508,0.893224418,-0.449611068),
vec4f(0.810727239,-0.307791352,0.914209723,-0.405241370),
vec4f(0.882583082,-0.0201240778,0.932992816,-0.359894961),
vec4f(0.645550549,0.729843259,0.949528277,-0.313681543),
vec4f(0.839177251,0.362342149,0.963776171,-0.266712397),
vec4f(0.839526892,-0.399391353,0.975702107,-0.219101220),
vec4f(0.928934336,0.175204813,0.985277653,-0.170961723),
vec4f(0.774228692,-0.569184363,0.992479563,-0.122410372),
vec4f(0.815476179,0.537282884,0.997290432,-0.0735645965),
vec4f(0.968665719,-0.214761987,0.999698818,-0.0245411228)
);
`,Zv=Kv+`
struct qY{
diffuse:vec3f,
specular:vec3f,
}
fn iG(prepared:OpenPbrPreparedBsdf,wantDiffuse:bool,wantSpecular:bool)->qY{
var result=qY();
let view=prepared.viewLocal;
if(view.z<=1e-6){return result;}
let material=prepared.material;
let alpha=vec2f(material.alphaX,material.alphaY);
let oA=sampling_ggx_smith_g1(view,alpha);
let kv=prepared.weights[OPENPBR_LOBE_DIFFUSE];
let gH=prepared.weights[OPENPBR_LOBE_METAL];
let specularWeight=prepared.weights[OPENPBR_LOBE_SPECULAR];
var ex=1.0;
if(wantSpecular&&prepared.dielectricMsProbability>0.0){
ex=max(aV(prepared.refractionEtaTOverEtaI,prepared.specularAlpha),1e-12);
}
let cn=normalize(vec3f(alpha,1.0)*view);
let vj=min(cn.z,1.0);
let lD=1.0+vj;
let count=256u*min(rtUniform.loopUnrollGuard,4u)/4u;
for(var i=0u;i<count;i++){
let pair=i/2u;
let u=vec2f((f32(pair)+0.5)/f32(count/2u),
fract(f32(reverseBits(pair))*2.3283064365386963e-10+0.37));
let proposal=hV[pair];

let iH=prepared.specularAlpha<0.001||count!=256u;
var light=vec3f(proposal.xy,sqrt(max(0.0,1.0-dot(proposal.xy,proposal.xy))));
if(iH){light=aI(u);}
if((i&1u)!=0u){
let me=(1.0-u.y)*lD;
let dS=sqrt(max(0.0,(me+(1.0-vj))*(u.y*lD)));
var half=normalize(vec3f(alpha,1.0)*vec3f(cn.xy+dS*proposal.zw,me));
if(iH){half=aw(view,alpha,u);}
light=reflect(-view,half);
}

if(light.z<=0.0){continue;}
let half=normalize(view+light);
let specularPdf=oA*sampling_ggx_ndf(half,alpha)/(4.0*view.z);
let pdf=0.5*(light.z*INVPI+specularPdf);

let au=openpbr_to_local(prepared.basis,openpbr_to_world(prepared.basis,light));
if(au.z<=0.0){continue;}
let scale=abs(au.z)/(pdf*f32(count));
if(wantDiffuse&&kv>0.0){
let compensation=prepared.diffuseSpecularEnergyCompensation*aq(
prepared.specularEtaTOverEtaI,prepared.specularAlpha,abs(au.z));
var unusedPdf=0.0;
result.diffuse+=kv*br(material,prepared.diffuseColor,
view,au,compensation,&unusedPdf)*scale;
}
if(wantSpecular){
let evaluatedHalf=normalize(view+au);
let viewHalf=abs(dot(view,evaluatedHalf));
var fresnel=vec3f(0.0);
if(specularWeight>0.0){
var dielectric=vec3f(ae(viewHalf,material.relativeIor));
if(material.thinWalled){dielectric=ap(dielectric,material.transmissionWeight);}
fresnel+=specularWeight*material.specularColor*dielectric;
}
if(gH>0.0){
fresnel+=gH*material.specularWeight*openpbr_metal_fresnel(viewHalf,
material.baseWeight*material.baseColor,material.specularColor);
}
let wN=sampling_ggx_ndf(evaluatedHalf,alpha)*oA
*sampling_ggx_smith_g1(au,alpha)/(4.0*max(au.z*view.z,1e-8));
var reflection=fresnel*wN;
if(gH>0.0&&prepared.metalMsFactor>0.0){
let factor=min(prepared.metalMsFactor*aN(prepared.specularAlpha,au.z),1.0/max(au.z,1e-8));
reflection+=gH*prepared.metalMsScale*factor*INVPI;
}
if(prepared.dielectricMsProbability>0.0){
let sC=prepared.dielectricMsViewLoss*aS(
prepared.refractionEtaTOverEtaI,prepared.specularAlpha,abs(au.z))/ex;
let factor=min(sC*prepared.dielectricMsReflectionRatio,1.0/abs(au.z));
reflection+=prepared.dielectricMsReflectionScale*factor*INVPI;
}
result.specular+=reflection*scale;
}
}
return result;
}
fn DW(prepared:OpenPbrPreparedBsdf)->qY{
return iG(prepared,true,true);
}
`,Jv="0x8000u",Ix=16,Qv=32;function Bx(i){return Math.ceil(i/Qv)*Uint32Array.BYTES_PER_ELEMENT}const Lx=`
fn pW(pixel:u32,slot:u32)->u32{
let wordsPerSlot=(p.size.x*p.size.y+31u)/32u;
return slot*wordsPerSlot+pixel/32u;
}
fn pV(pixel:u32)->u32{return 1u<<(pixel%32u);}
`;function e_(i,e=!1){return`
fn zM(point:vec3f,normal:vec3f,endpoint:vec3f)->vec3f{
return endpoint-2.0*dot(endpoint-point,normal)*normal;
}

fn yS(transform:mat4x4f,normal:vec3f)->vec3f{
let a=transform[0].xyz;let b=transform[1].xyz;let c=transform[2].xyz;
return normalize(mat3x3f(cross(b,c),cross(c,a),cross(a,b))*normal/dot(a,cross(b,c)));
}

fn ot(rK:vec4f,size:vec2u)->vec2f{
return rK.xy/rK.w*vec2f(size)*vec2f(0.5,-0.5);
}

fn zN(
pixel:vec2u,size:vec2u,ray:Ray,si:SurfaceInteraction,
material:OpenPbrResolvedMaterial,rG:u32
)->AovCenter{
var record=AovCenter(vec4u(0u),vec4f(1e20));
let coat=clamp(material.coatWeight*(1.0-material.coatRoughness),0.0,1.0);
let roughness=clamp(mix(material.specularRoughness,material.coatRoughness,coat),0.0,1.0);
var n=si.normal;
${i?"  if(material.coatNormalEnabled){n=normalize(mix(n,fb(si.coatNormal,si.faceNormal,-ray.d),coat));}":""}
let face=faceForward(si.faceNormal,ray.d,si.faceNormal);
if(dot(n,-ray.d)<=0.0){n=face;}
let cosine=max(dot(n,-ray.d),0.0);
record.identity.w=pack2x16float(vec2f(roughness,cosine));
if(material.materialType!=STANDARD||material.alpha<0.999||cosine==0.0){
record.identity.w=pack2x16float(vec2f(1.0,0.0));
return record;
}

let direction=reflect(ray.d,n);
if(dot(direction,face)<=0.0){return record;}
var bounce:Ray;
initRay(&bounce,offsetSurfaceRay(si.position,face,direction,ray.o),direction);
var hit:SurfaceInteraction;var dj:OpenPbrResolvedMaterial;
let BM=jd(bounce,&hit,&dj);
var endpoint=vec4f(direction,0.0);
var ru=endpoint;
var vR=-1.0;
var rk=true;
if(BM){
let offset=52u+u32(hit.instanceIndex)*24u;
vR=distance(si.position,hit.position);
record.identity=vec4u(aovScene[offset],aovScene[offset+1u],0u,record.identity.w);
endpoint=vec4f(hit.position,1.0);
${e?`    let Cd=clamp(dj.coatWeight*(1.-dj.coatRoughness),0.,1.);
let xE=mix(dj.specularRoughness,dj.coatRoughness,Cd);
if(dj.materialType==STANDARD&&dj.alpha>=.999&&
dj.transmissionWeight<.001&&xE<=.12){
record.identity.w|= ${Jv};
}
`:""}    rk=aovScene[offset+2u]!=0u&&aovScene[offset+3u]==0u;
if(rk){ru=hk(offset+4u)*endpoint;}
}else{
record.identity=vec4u(vec2u(0xffffffffu),0u,record.identity.w);
}
record.identity.z=bitcast<u32>(vR);

if(aovScene[rG+2u]==0u||aovScene[rG+3u]!=0u||!rk){
return record;
}
let transform=hk(rG+4u);
let vY=(transform*vec4f(si.position,1.0)).xyz;
let uR=yS(transform,n);
let vp=hk(0u);
let image=select(reflect(ru.xyz,uR),
zM(vY,uR,ru.xyz),BM);
let previous=vp*vec4f(image,endpoint.w);
let surface=vp*vec4f(vY,1.0);
if(!(previous.w>1e-6&&surface.w>1e-6)){return record;}

let center=(vec2f(pixel)+0.5-0.5*vec2f(size))*vec2f(1.0,-1.0);
let projected=ot(previous,size);
let planar=projected-center;
if(!all(abs(planar)<vec2f(size))){return record;}
record.motion=vec4f(planar,ot(surface,size)-center);
return record;
}
`}function Bo(i={},e=!1,t=!1,a=!1,r=!1,n=!1,s=!1,o=!1){return`
override AOV_REFLECTANCE:bool=true;
override AOV_PRIMARY:bool=false;
struct AovAccumulation{
depthRoughness:vec4f,
position:vec4f,
diffuse:vec4f,
specular:vec4f,
}
struct AovCenter{identity:vec4u,motion:vec4f,}
@group(3)@binding(5)var<storage,read_write>aovAccum:array<AovAccumulation>;
@group(3)@binding(6)var<storage,read_write>aovCenter:array<AovCenter>;
@group(3)@binding(7)var<storage,read>aovScene:array<u32>;
@group(3)@binding(9)var<storage,read>aovPrevious:array<AovCenter>;
@group(3)@binding(8)var<uniform>aovParameters:vec4u;

fn hk(offset:u32)->mat4x4f{
return mat4x4f(bitcast<vec4f>(vec4u(aovScene[offset],aovScene[offset+1u],aovScene[offset+2u],aovScene[offset+3u])),
bitcast<vec4f>(vec4u(aovScene[offset+4u],aovScene[offset+5u],aovScene[offset+6u],aovScene[offset+7u])),
bitcast<vec4f>(vec4u(aovScene[offset+8u],aovScene[offset+9u],aovScene[offset+10u],aovScene[offset+11u])),
bitcast<vec4f>(vec4u(aovScene[offset+12u],aovScene[offset+13u],aovScene[offset+14u],aovScene[offset+15u])));
}
fn fJ(offset:u32)->vec3f{return bitcast<vec3f>(vec3u(aovScene[offset],aovScene[offset+1u],aovScene[offset+2u]));}
fn dW(offset:u32,vertex:u32)->vec3f{
let word=offset+vertex*3u;
return bitcast<vec3f>(vec3u(aovScene[word],aovScene[word+1u],aovScene[word+2u]));
}

fn cq(world:vec3f,transform:mat4x4f,size:vec2f)->vec4f{
let fW=transform*vec4f(world,1.0);
let rK=hk(0u)*fW;
let w=1.0/rK.w;
return vec4f((rK.xy*w*0.5+0.5)*size,w,dot(fW.xyz-fJ(44u),fJ(48u))*w);
}

fn eT(world:vec3f,normal:vec3f,transform:mat4x4f,size:vec2f,scale:f32,origin:vec4f)->f32{
let helper=select(vec3f(1.0,0.0,0.0),vec3f(0.0,1.0,0.0),abs(normal.x)>0.9);
let t1=normalize(cross(normal,helper));
let t2=cross(normal,t1);
let a=cq(world+t1*scale,transform,size)-origin;
let b=cq(world+t2*scale,transform,size)-origin;
let det=a.x*b.y-a.y*b.x;
if(abs(det)<1e-6){return-1.0;}
let d=floor(origin.xy)+0.5-origin.xy;
let s=(d.x*b.y-d.y*b.x)/det;
let t=(a.x*d.y-a.y*d.x)/det;
let reciprocal=origin.zw+s*a.zw+t*b.zw;
if(reciprocal.x<=0.0){return-1.0;}
return reciprocal.y/reciprocal.x;
}
fn jd(FT:Ray,si:ptr<function,SurfaceInteraction>,material:ptr<function,OpenPbrResolvedMaterial>)->bool{
var ray=FT;
(*si).triangleIndex=-1;
for(var layer=0;layer<32;layer++){
intersectScene(ray,si,0,false,false,layer==0);
if(!(*si).hit){return false;}
${Wt("material","(*si)",i)}
if((*material).materialType!=SHADOW_CATCHER&&(*material).alpha>=0.5){return true;}
ray=ck(ray,*si);
}
return false;
}
${e?`
fn aovDielectricGloss(ray:Ray,si:SurfaceInteraction,material:OpenPbrResolvedMaterial)->f32{
if(material.materialType!=STANDARD||material.baseMetalness>0.10||
material.transmissionWeight>0.||material.subsurfaceWeight>0.||
material.alpha<1.){return 1.;}
if(material.specularRoughness>=.2&&(material.coatWeight<=.005||material.coatRoughness>=.2)){return 1.;}
let cosine=clamp(abs(dot(ray.d,si.normal)),0.,1.);
let Eq=pow(1.-cosine,5.);
let base=material.specularWeight*mix(bJ(material.specularIor),1.,Eq);
let coat=material.coatWeight*mix(bJ(material.coatIor),1.,Eq);
let Gw=coat>.005&&(base<=.005||material.coatRoughness<material.specularRoughness);
let values=vec2u(round(255.*clamp(select(vec2f(material.specularRoughness,base),
vec2f(material.coatRoughness,coat),Gw),vec2f(0.),vec2f(1.))));
return f32(1u+values.x+(values.y<<8u));
}
`:""}@compute@workgroup_size(8,8)
fn aovTrace(@builtin(global_invocation_id)id:vec3u){
let size=aovParameters.xy;
if(any(id.xy>=size)){return;}
let index=id.x+id.y*size.x;
let sample=aovParameters.z;
if(sample==0u){aovAccum[index]=AovAccumulation();}
${r?`  let rayPixel=rasterPixel(id.xy);
let raySize=rasterSize(vec2f(size));
`:""}  ar= ${r?"rayPixel":"id.xy"};am=sample+rtUniform.sampleSequenceOffset;
samplingBounce=0u;hashedCounter=0u;
ga(${r?"rayPixel":"id.xy"},i32(am^cw(rtUniform.sequenceSeed)));
${s?`  let px=vec2f(${r?"rayPixel":"id.xy"})+.5;
let raster= ${r?"raySize":"vec2f(size)"};
var uv:vec2f;
if(hasPreviewJitter()){uv=px/raster+oX(sample,raster);}
else{uv=(vec2f(${r?"rayPixel":"id.xy"})+sample2D(CAMERA_PIXEL))/raster;}`:`  let uv=(vec2f(${r?"rayPixel":"id.xy"})+sample2D(CAMERA_PIXEL))/ ${r?"raySize":"vec2f(size)"};`}
var ray=dr(uv);
if(cameraUniform.apertureRadius>0.0){
let eye=cameraUniform.viewInv[3].xyz;
let forward=-normalize(cameraUniform.viewInv[2].xyz);
let kW=eye+ray.d*(cameraUniform.focusDistance/dot(ray.d,forward));
let lens=cameraUniform.apertureRadius*mr(sample2D(CAMERA_LENS));
let origin=(cameraUniform.viewInv*vec4f(lens,0.0,1.0)).xyz;
initRay(&ray,origin,normalize(kW-origin));
}
var si:SurfaceInteraction;var material:OpenPbrResolvedMaterial;
if(!jd(ray,&si,&material)){return;}
let depth=max(dot(si.position-cameraUniform.viewInv[3].xyz,-normalize(cameraUniform.viewInv[2].xyz)),0.0);
let unsupported=(material.materialType!=STANDARD)|(material.alpha<1.0)|
(material.coatWeight>0.0)|(material.fuzzWeight>0.0)|
(material.specularAnisotropy>0.0)|(material.subsurfaceWeight>0.0)|
(dot(material.mediumScattering,material.mediumScattering)>0.0)|
(material.bevel>0.0)|(material.thinFilmWeight>0.0)|
(material.transmissionDispersionScale>0.0);
aovAccum[index].depthRoughness+=vec4f(depth,material.specularRoughness,material.baseMetalness,select(0.0,1.0,unsupported));
if(AOV_REFLECTANCE&&(aovParameters.w&24u)!=0u&&!unsupported){
var normal=si.normal;var face=si.faceNormal;
var cosine=-dot(normal,ray.d);var fQ=-dot(face,ray.d);
if(material.thinWalled&&(material.transmissionWeight>0.0||material.subsurfaceWeight>0.0)){
if(cosine<0.0){normal=-normal;cosine=-cosine;}
if(fQ<0.0){face=-face;fQ=-fQ;}
}
if(fQ>=0.0&&cosine<0.0){normal=face;cosine=fQ;}
normal=select(-normal,normal,cosine>=0.0);
material.inside=(cosine<=0.0)&&!material.thinWalled;
material.relativeIor=select(material.specularIor,1.0/material.specularIor,cosine>0.0);
let prepared=ce(si.tangent,material,-ray.d,normal);
let reflectance=iG(prepared,(aovParameters.w&8u)!=0u,(aovParameters.w&16u)!=0u);
aovAccum[index].diffuse+=vec4f(reflectance.diffuse,1.0);
aovAccum[index].specular+=vec4f(reflectance.specular,1.0);
}
aovAccum[index].position+=vec4f(si.position,1.0);
}
${e?e_(t,n):""}@compute@workgroup_size(8,8)
fn aovTraceCenter(@builtin(global_invocation_id)id:vec3u){
let size=aovParameters.xy;
if(any(id.xy>=size)){return;}
let index=id.x+id.y*size.x;
aovCenter[index]=AovCenter(vec4u(0xffffffffu),vec4f(0.0));

let pl=index+size.x*size.y;
if(AOV_PRIMARY){aovCenter[pl]=AovCenter(vec4u(0u),vec4f(0.0));}
${e?`  let tO=pl+select(0u,size.x*size.y,AOV_PRIMARY);
aovCenter[tO]=AovCenter(vec4u(0u),vec4f(1e20));
`:""}  let uv=(vec2f(${r?"rasterPixel(id.xy)":"id.xy"})+0.5)/ ${r?"rasterSize(vec2f(size))":"vec2f(size)"};
let ray=dr(uv${s?" + select(vec2f(0.), rtUniform.jitter, hasPreviewJitter())":""});
var si:SurfaceInteraction;var material:OpenPbrResolvedMaterial;
if(!jd(ray,&si,&material)){${a?" if((aovParameters.w&0x80000000u)!=0u){aovAccum[index].depthRoughness=vec4f(0.0);aovAccum[index].position=vec4f(0.0);}":""} return;}
if(AOV_PRIMARY){
let depth=max(dot(si.position-cameraUniform.viewInv[3].xyz,-normalize(cameraUniform.viewInv[2].xyz)),0.0);
aovCenter[pl]=AovCenter(bitcast<vec4u>(vec4f(si.normal,depth)),vec4f(si.position, ${e?"aovDielectricGloss(ray, si, material)":"1.0"}));${o?`
if(lR(&material)){aovCenter[pl].motion.w= ${Yv};}`:""}
}
${a?`  if((aovParameters.w&0x80000000u)!=0u){

aovAccum[index].depthRoughness=vec4f(0.0,material.specularRoughness,material.baseMetalness,0.0);
aovAccum[index].position=vec4f(si.position,1.0);
}
`:""}  let offset=52u+u32(si.instanceIndex)*24u;
${e?`  aovCenter[tO]=zN(id.xy,size,ray,si,material,offset);
`:""}  let materialOffset=aovScene[16u];
let primitiveOffset=aovScene[17u];
aovCenter[index].identity=vec4u(aovScene[offset],aovScene[offset+1u],
aovScene[materialOffset+u32(si.materialIndex)],aovScene[primitiveOffset+u32(si.triangleIndex)]);

aovCenter[index].motion.z=dot(si.position-fJ(36u),fJ(40u));
if(aovScene[offset+2u]==0u){return;}
var transform=hk(offset+4u);var di=transform;
var fW=transform*vec4f(si.position,1.0);var fl=si.position;var xT=si.faceNormal;
if(aovScene[offset+3u]!=0u){
let record=bvhBuffer[u32(si.triangleIndex)];
let indices=bitcast<vec3u>(record.xyz);
let p0=dW(aovScene[offset+3u],indices.x);
let p1=dW(aovScene[offset+3u],indices.y);
let p2=dW(aovScene[offset+3u],indices.z);
let bary=vec3f(si.barycentrics,1.0-si.barycentrics.x-si.barycentrics.y);
let AL=(transform*vec4f(p0,1.0)).xyz;let oldP1=(transform*vec4f(p1,1.0)).xyz;let De=(transform*vec4f(p2,1.0)).xyz;
fW=vec4f(AL*bary.x+oldP1*bary.y+De*bary.z,1.0);
fl=fW.xyz;
xT=normalize(cross(oldP1-AL,De-AL));
di=mat4x4f(vec4f(1,0,0,0),vec4f(0,1,0,0),vec4f(0,0,1,0),vec4f(0,0,0,1));
}
let sY=hk(0u)*fW;
if(sY.w<=0.0){return;}
let AK=sY.xyz/sY.w;
let jv=(AK.xy*0.5+0.5)*vec2f(size);
if(any(jv<vec2f(0.0))||any(jv>=vec2f(size))||abs(AK.z)>1.0){return;}
let previous=aovPrevious[u32(jv.x)+u32(jv.y)*size.x];
if(any(previous.identity.xy!=aovCenter[index].identity.xy)){return;}
let origin=cq(fl,di,vec2f(size));
let lc=eT(fl,xT,di,vec2f(size),
max(aovCenter[index].motion.z,1e-3)*1e-2,origin);
if(lc<=0.0||abs(previous.motion.z-lc)>max(1e-4,lc*1e-3)){return;}
let motion=(jv-(vec2f(id.xy)+0.5))*vec2f(1.0,-1.0);
let previousDepth=dot(fW.xyz-fJ(44u),fJ(48u));
aovCenter[index].motion=vec4f(motion,aovCenter[index].motion.z,previousDepth);
}
`}Bo();function sh(i={},e=!1,t=!1,a=!1,r=!1,n=!1){return Tf+`
override AOV_DISPLAY: bool = false;
`+Bo(i,e,t,!1,a,!0,r,n).replace("var<storage,read_write>aovAccum:array<AovAccumulation>;","var<storage,read_write>aovAccum:array<u32>;").replace("fn hk(",`fn Ge(index:u32)->AovAccumulation{
if(AOV_COMPACT){
let o=index*6u;
return AovAccumulation(vec4f(bitcast<f32>(aovAccum[o]),0,0,0),vec4f(0,0,0,bitcast<f32>(aovAccum[o+1u])),
vm(vec2u(aovAccum[o+2u],aovAccum[o+3u])),vm(vec2u(aovAccum[o+4u],aovAccum[o+5u])));
}
let o=index*16u;
return AovAccumulation(bitcast<vec4f>(vec4u(aovAccum[o],aovAccum[o+1u],aovAccum[o+2u],aovAccum[o+3u])),
bitcast<vec4f>(vec4u(aovAccum[o+4u],aovAccum[o+5u],aovAccum[o+6u],aovAccum[o+7u])),
bitcast<vec4f>(vec4u(aovAccum[o+8u],aovAccum[o+9u],aovAccum[o+10u],aovAccum[o+11u])),
bitcast<vec4f>(vec4u(aovAccum[o+12u],aovAccum[o+13u],aovAccum[o+14u],aovAccum[o+15u])));
}
fn CC(index:u32,pixel:AovAccumulation){
if(AOV_COMPACT){
let o=index*6u;let d=Eo(pixel.diffuse);let s=Eo(pixel.specular);
aovAccum[o]=bitcast<u32>(pixel.depthRoughness.x);aovAccum[o+1u]=bitcast<u32>(pixel.position.w);
aovAccum[o+2u]=d.x;aovAccum[o+3u]=d.y;aovAccum[o+4u]=s.x;aovAccum[o+5u]=s.y;
}else{
let lanes=array<vec4f,4>(pixel.depthRoughness,pixel.position,pixel.diffuse,pixel.specular);
for(var lane=0u;lane<4u;lane++){for(var channel=0u;channel<4u;channel++){aovAccum[index*16u+lane*4u+channel]=bitcast<u32>(lanes[lane][channel]);}}
}
}
fn hk(`).replace("if(sample==0u){aovAccum[index]=AovAccumulation();}","var pixel=AovAccumulation();if(sample>0u){pixel=Ge(index);}").replace("if(!jd(ray,&si,&material)){return;}","if(!jd(ray,&si,&material)){CC(index,pixel);return;}").split("aovAccum[index].").join("pixel.").replace("pixel.position+=vec4f(si.position,1.0);","pixel.position+=vec4f(si.position,1.0);CC(index,pixel);").replace("(material.transmissionDispersionScale>0.0);","(material.transmissionDispersionScale>0.0)|(AOV_DISPLAY&&material.transmissionWeight>0.0);").replace("if(AOV_REFLECTANCE&&(aovParameters.w&24u)!=0u&&!unsupported){",`let yq=select((aovParameters.w>>7u)&3u,(aovParameters.w>>3u)&3u,AOV_DISPLAY);
if(yq!=0u){
let blocked=(material.materialType!=STANDARD)|(material.alpha<1.0)|(material.transmissionWeight>0.0)|
(dot(material.mediumScattering,material.mediumScattering)>0.0);
if(!blocked){
let metal=clamp(material.baseMetalness,0.0,1.0);
let base=material.baseWeight*material.baseColor;
let layer=mix(vec3f(1.0),material.coatColor,clamp(material.coatWeight,0.0,1.0));
let f=(material.specularIor-1.0)/(material.specularIor+1.0);
if((yq&1u)!=0u){pixel.diffuse+=vec4f(layer*base*(1.0-metal),1.0);}
if((yq&2u)!=0u){pixel.specular+=vec4f(layer*(metal*base+(1.0-metal)*material.specularWeight*material.specularColor*f*f),1.0);}
}
}
if(!AOV_DISPLAY&&AOV_REFLECTANCE&&(aovParameters.w&24u)!=0u&&!unsupported){`).replace("pixel.diffuse+=vec4f(reflectance.diffuse,1.0);","if((aovParameters.w&8u)!=0u){pixel.diffuse+=vec4f(reflectance.diffuse,1.0);}").replace("pixel.specular+=vec4f(reflectance.specular,1.0);","if((aovParameters.w&16u)!=0u){pixel.specular+=vec4f(reflectance.specular,1.0);}")}sh();function oh(i={}){return`
@group(3)@binding(4)var<uniform>depthArea:vec4f;

@compute@workgroup_size(${va}, ${va})
fn depthQuery(@builtin(global_invocation_id)id:vec3u){
let index=id.x+id.y* ${va}u;
let picking=depthArea.z<0.0;
if(picking&&index!=0u){return;}
let offset=vec2f(id.xy)/ ${va-1}.0*2.0-1.0;
let uv=select(depthArea.xy+depthArea.zw*offset*vec2f(1.0,-1.0),depthArea.xy,picking);
outColor[index]=vec4f(0.0);
if(any(uv<vec2f(0.0))||any(uv>vec2f(1.0))){return;}
var ray=dr(uv);
let eye=cameraUniform.viewInv[3].xyz;
let forward=-normalize(cameraUniform.viewInv[2].xyz);
var si:SurfaceInteraction;
si.triangleIndex=-1;

for(var layer=0;layer<32;layer++){
intersectScene(ray,&si,0,false,false,true);
if(!si.hit){return;}
var material:OpenPbrResolvedMaterial;
${Wt("&material","si",i)}
if(material.materialType!=SHADOW_CATCHER&&material.alpha>0.0){
if(picking){
let instance=u32(si.instanceIndex)+1u;
let materialIndex=u32(si.materialIndex)+1u;
outColor[index]=vec4f(f32(instance&65535u),f32(instance>>16u),
f32(materialIndex&65535u),f32(materialIndex>>16u));
}else{
outColor[index]=vec4f(max(dot(si.position-eye,forward),0.0),0.0,0.0,0.0);
}
return;
}
ray=ck(ray,si);
}
}
`}oh();const t_=`
const PI=3.14159265359;
const TWOPI=6.28318530718;
const INVPI=0.31830988618;
const INVPI2=0.10132118364;
const EPS=0.0005;
const INV4PI=0.07957747154594766;
const INF=1.0e+38;
const ROUGHNESS_MIN=0.001;

fn rayRoundoff(position:vec3f,distance:f32)->f32{
let p=abs(position);
return max(max(p.x,max(p.y,p.z)),abs(distance))*4.7683716e-7;
}

fn surfaceRayRoundoff(position:vec3f,aF:vec3f)->f32{
return rayRoundoff(max(abs(position),abs(aF)),0.0);
}

fn offsetSurfaceRay(position:vec3f,geometricNormal:vec3f,direction:vec3f,aF:vec3f)->vec3f{
let normal=select(-geometricNormal,geometricNormal,dot(geometricNormal,direction)>=0.0);
return position+normal*surfaceRayRoundoff(position,aF);
}

fn gn(position:vec3f,direction:vec3f,aF:vec3f)->vec3f{
let step=surfaceRayRoundoff(position,aF);
let near=distance(aF,position)<=2.0*step;
return position+select(-step,step,near)*direction;
}

`;function i_(i,e){return i?`
fn xS(a:i32,b:i32,maximum:f32)->vec3f{
if(a==-i32(maximum)-1&&b==-i32(maximum)-1){return vec3f(0.0);}
var v=vec3f(f32(a)/maximum,f32(b)/maximum,0.0);
v.z=1.0-abs(v.x)-abs(v.y);
if(v.z<0.0){v=vec3f((vec2f(1.0)-abs(v.yx))*select(vec2f(-1.0),vec2f(1.0),v.xy>=vec2f(0.0)),v.z);}
return normalize(v);
}
fn vertexPosition(i:i32)->vec3f{
let o=i*ATTR_STRIDE+POSITION_OFF;
return bitcast<vec3f>(vec3u(attrBuffers[o],attrBuffers[o+1],attrBuffers[o+2]));
}
fn vertexNormal(i:i32)->vec3f{
let o=i*ATTR_STRIDE+NORMAL_OFF;
if(NORMAL_FLOAT){return bitcast<vec3f>(vec3u(attrBuffers[o],attrBuffers[o+1],attrBuffers[o+2]));}
let w=attrBuffers[o];
return xS(i32(w<<16u)>>16,i32(w)>>16,32767.0);
}
fn vertexUv(i:i32)->vec2f{
if(!HAS_VERTEX_UV){return vec2f(0.0);}
let o=i*ATTR_STRIDE+UV_OFF;
return bitcast<vec2f>(vec2u(attrBuffers[o],attrBuffers[o+1]));
}
fn vertexUv1(i:i32)->vec2f{
if(!HAS_VERTEX_UV){return vec2f(0.0);}
let o=i*ATTR_STRIDE+UV1_OFF;
return bitcast<vec2f>(vec2u(attrBuffers[o],attrBuffers[o+1]));
}
fn vertexColor(i:i32)->vec3f{
if(!USE_VERTEX_COLOR){return vec3f(1.0);}
let o=i*ATTR_STRIDE+COLOR_OFF;
if(COLOR_FLOAT){return bitcast<vec3f>(vec3u(attrBuffers[o],attrBuffers[o+1],attrBuffers[o+2]));}
return unpack4x8unorm(attrBuffers[o]).xyz;
}
fn hb(i:i32)->vec4f{
if(!HAS_VERTEX_TANGENT){return vec4f(0.0);}
let w=attrBuffers[i*ATTR_STRIDE+TANGENT_OFF];
let direction=xS(i32(w<<17u)>>17,i32(w<<2u)>>17,16383.0);
let Hm=array<f32,4>(0.0,1.0,-1.0,2.0);
return vec4f(direction,Hm[w>>30u]);
}
fn sh(fallback:i32,record:i32)->i32{
if(!HAS_TRIANGLE_MATERIAL){return fallback;}
let material=attrBuffers[MATERIALINDEX_OFF+record];
if(material==0u){return fallback;}
return i32(material-1u);
}
`:`
fn vertexPosition(i:i32)->vec3f{return attrBuffers[i*ATTR_STRIDE+POSITION_OFF].xyz;}
fn vertexNormal(i:i32)->vec3f{return attrBuffers[i*ATTR_STRIDE+NORMAL_OFF].xyz;}
fn vertexUv(i:i32)->vec2f{return attrBuffers[i*ATTR_STRIDE+UV_OFF].xy;}
fn vertexUv1(i:i32)->vec2f{return attrBuffers[i*ATTR_STRIDE+UV1_OFF].xy;}
fn vertexColor(i:i32)->vec3f{return attrBuffers[i*ATTR_STRIDE+COLOR_OFF].xyz;}
fn hb(i:i32)->vec4f{return ${e?"attrBuffers[i*ATTR_STRIDE+TANGENT_OFF]":"vec4f(attrBuffers[i*ATTR_STRIDE+TANGENT_OFF],0.0)"};}
`}function a_({materialHooks:i={},independentTextures:e=!1,compactVertices:t=!1,runtimeVertexLayout:a=!1,hasAnisotropyDirections:r=!0,hasCoatNormals:n=!1,hasVolumes:s=!1,hasSceneAlpha:o=!0,cameraProjectionInverse:l=!1,rasterWindow:c=l,analyticLightStorage:u=!1,caustics:f=!1,radianceOutputs:d=!1,lightCapabilities:h=Df}){return`
const luminance=vec3f(0.2126,0.7152,0.0722);
const RAY_MAX_DISTANCE=9999.0;

const STANDARD=0;
const UNLIT= ${Pu};
const SHADOW_CATCHER= ${Tu};

fn bI(materialType:i32,fromEye:bool)->bool{
return materialType==STANDARD||materialType==UNLIT||(!fromEye&&materialType==SHADOW_CATCHER);
}

const RECT_LIGHT= ${lo};
const SPHERE_LIGHT= ${oo};
const DIRECTIONAL_LIGHT= ${so};
const SPOT_LIGHT= ${co};
const DISK_LIGHT= ${uo};
const CYLINDER_LIGHT= ${fo};
const HAS_SCENE_SPHERE_LIGHT= ${(h&lt.SphereLight)!==0};
const HAS_SCENE_RECT_LIGHT= ${(h&lt.RectLight)!==0};
const HAS_SCENE_SPOT_LIGHT= ${(h&lt.SpotLight)!==0};
const HAS_SCENE_DIRECTIONAL_LIGHT= ${(h&lt.DirectionalLight)!==0};
const HAS_SCENE_DISK_LIGHT= ${(h&lt.DiskLight)!==0};
const HAS_SCENE_CYLINDER_LIGHT= ${(h&lt.CylinderLight)!==0};
const HAS_SCENE_EMISSIVE_LIGHT= ${(h&lt.emissive)!==0};

struct Ray{
o:vec3f,
tMin:f32,
d:vec3f,
minOrder:i32,
};

struct SurfaceInteraction{
position:vec3f,

albedoSampled:bool,

normal:vec3f, 
rayT:f32,
${n?`
coatNormal:vec3f, 
`:""}
vertexNormal:vec3f, 
sourceOrder:i32,
shadowOffset:vec3f,// smooth-surface offset for direct-light shadow rays${s?`
volumeSuppressed:bool,`:""}

faceNormal:vec3f, 
hit:bool,

tangent:vec3f,
${r?`
directionTangent:vec3f,
directionBitangent:vec3f,
geometryTangent:vec3f,
geometryBitangent:vec3f,
`:""}
uv:vec2f,
uv1:vec2f,
vertexColor:vec3f,

triangleIndex:i32,
instanceIndex:i32,
materialIndex:i32,
barycentrics:vec2f,

wavelength:f32,

spectralChannel:i32,

mediumType:i32,
mediumExtinction:vec3f,
mediumScattering:vec3f,
mediumAnisotropy:f32,

};

struct OpenPbrResolvedMaterial{
baseColor:vec3f,
transmissionWeight:f32,

emission:vec3f,
specularAnisotropy:f32,

baseMetalness:f32,
specularIor:f32,
specularRoughness:f32,${f?`
causticRoughness:f32,
causticNormalMapped:bool,`:""}

transmissionDispersionScale:f32,
dispersionAbbeNumber:f32,
thinFilmThickness:f32,
thinFilmIor:f32,
thinFilmWeight:f32,

mediumType:i32,
mediumExtinction:vec3f,
mediumScattering:vec3f,
mediumAnisotropy:f32,

baseWeight:f32,
diffuseRoughness:f32,
specularWeight:f32,
specularColor:vec3f,
subsurfaceWeight:f32,
subsurfaceColor:vec3f,
transmissionColor:vec3f,
fuzzWeight:f32,
fuzzColor:vec3f,
fuzzRoughness:f32,
coatWeight:f32,
coatColor:vec3f,
coatRoughness:f32,
coatAnisotropy:f32,
${r?`
anisotropyDirection:vec2f,
anisotropyDirectionEnabled: ${i.graph||i.materialXNormals?"u32":"bool"},
coatAnisotropyRotation:f32,
${r?`
directionTangent:vec3f,
directionBitangent:vec3f,
geometryTangent:vec3f,
geometryBitangent:vec3f,
`:""}
`:""}
${n?`
coatNormal:vec3f,
coatNormalEnabled:bool,
geometricNormal:vec3f, 
`:""}
coatIor:f32,
coatDarkening:f32,

alpha:f32,
${o?"alphaMode: i32,":""}

materialType:i32,

bevel:f32,

relativeIor:f32,
inside:bool,

alphaX:f32,
alphaY:f32,
thinWalled:bool,
};

struct Path{${s?`
volumeScattered:bool,`:""}

scatteringMediumEntered:bool,
hitLight:bool,
ray:Ray,
li:vec3f,
alpha:f32,
beta:vec3f,
fromEye:bool,
abort:bool,
scatteringPdf:f32,
scatteringIsDelta:bool,
isNextRefraction:bool,${f?`
causticK:u32,
causticSingleT:bool,
causticReceiverPrimary:bool,
causticHasReceiver:bool,
causticPhotonReceiver:bool,
causticMneeReceiver:bool,`:""}
};

fn ck(ray:Ray,si:SurfaceInteraction)->Ray{
return Ray(ray.o,si.rayT,ray.d,si.sourceOrder);
}
${d?`
var<private>cv:vec3f;
var<private>ds:vec3f;
var<private>hz:vec3f;

fn resetRadianceSplit(){
cv=vec3f(0.0);
ds=vec3f(0.0);
hz=vec3f(0.0);
}
`:""}
struct LightSampleRec{
normal:vec3f,
emission:vec3f,
direction:vec3f,
dist:f32,
pdf:f32,

selectionPmf:f32,
isDelta:bool,

sourceType:u32,
sourceIndex:u32,
};

struct Light{
position:vec3f,
litType:f32,

emission:vec3f,
area:f32,

u:vec3f,

radiusOrSpread:f32,

v:vec3f,
textureIndex:f32,

selectionPmf:f32,
_samplingPadding0:f32,
_samplingPadding1:f32,
_samplingPadding2:f32,
iesReference:vec3f,
_iesPadding:f32,
};

struct EmissiveTriangle{
p0:vec3f,
selectionPmf:f32,
p1:vec3f,
area:f32,
p2:vec3f,
materialIndex:f32,
uv0:vec2f,
uv1:vec2f,
uv2:vec2f,
secondaryUv0:vec2f,
secondaryUv1:vec2f,
secondaryUv2:vec2f,
};

struct LightChoice{
probability:f32,
aliasIndex:i32,
sourceType:i32,
sourceIndex:i32,
};

${Hd()}

struct CameraUniform{
viewProjectionInv:mat4x4<f32>,
viewInv:mat4x4<f32>,
apertureRadius:f32,
focusDistance:f32,
metersPerUnit:f32,${l?`
  projectionInv: mat4x4<f32>,`:""}${c?`
  rasterWindow: vec4f,`:""}
};

${s?`struct eJ{
worldToLocal:mat4x4f,
colorAnisotropy:vec4f,
params:vec4f,
}
`:""}struct RayTraceUniform{
outputSize:vec2f,
sampleCount:f32,

reflectedMetalGuides:u32,
scaleOffset:vec4f,
lightsCount:i32,
transmissiveOutputAlphaMin:f32,
jitter:vec2f,
backgroundColor:vec4f,
groundedBackgroundParams:vec4f,
groundedBackgroundCenter:vec2f,
blasOffset:i32,
isEmpty:i32,
bevel:i32,
dispersionWavelengths:i32,
envLightPmf:f32,
lightChoiceCount:i32,
lightWeightTotal:f32,
lightSamplingTextureWidth:i32,
lightChoiceTexelOffset:i32,
bounces:i32,
varianceMoments:i32,
adaptiveSampling:i32,
clamping:f32,
directLightCandidates:i32,
backgroundFlags:i32,

loopUnrollGuard:u32,
sceneFeatureFlags:u32,
sequenceSeed:u32,
zSobolLogSPP:u32,
sampleSequenceOffset:u32,

shadowCatcherChoiceOffset:i32,
shadowCatcherChoiceCount:i32,
environmentRotation:mat4x4f,
backgroundMapTransform:vec4f,
backgroundMapRotation:mat4x4f,${a?`
  vertexLayout0: vec4i,
  vertexLayout1: vec4i,`:""}${s?`
volumeCount:i32,
volumeRecords:array<eJ, ${Or}>,`:""}
}

@group(0)@binding(0)var<storage,read>bvhBuffer:array<vec4f>;
@group(0)@binding(1)var<storage,read>instancesBuffer:array<vec4f>;
@group(0)@binding(2)var<storage,read>attrBuffers:array<${t?"u32":r?"vec4f":"vec3f"}>;
${i_(t,r)}
@group(0)@binding(3)var<storage,read>materialsBuffer:array<MaterialBuffer>;

@group(1)@binding(0)var mapSampler:sampler;
@group(1)@binding(1)var map: ${e?"binding_array<texture_2d<f32>>":"texture_2d_array<f32>"};

@group(1)@binding(3)var<${e?"storage, read":"uniform"}>mapInfo:array<vec4f,NUM_MAPS*3>;
@group(1)@binding(4)var envMap:texture_2d<f32>;
@group(1)@binding(5)var envMapDistribution:texture_2d<f32>;
@group(1)@binding(6)var backgroundMap:texture_2d<f32>;
@group(1)@binding(8)var lightSamplingData:texture_2d<f32>;
@group(1)@binding(9)var openPbrEnergyLut:texture_2d<f32>;
@group(1)@binding(10)var adaptiveSampleTargets:texture_2d<f32>;

fn cV(eA:i32,ov:i32)->f32{
let jJ=eA+ov/4;
let width=rtUniform.lightSamplingTextureWidth;
let packed=textureLoad(lightSamplingData,vec2i(jJ%width,jJ/width),0);
return packed[ov%4];
}

fn nG(eA:i32,uv:vec2f)->f32{
if(eA<0){return 1.0;}
let pixel=fract(uv)*128.0-vec2f(0.5);
let x0=i32(floor(pixel.x));
let y0=i32(floor(pixel.y));
let fx=fract(pixel.x);
let fy=fract(pixel.y);
let xa=select(x0,127,x0<0);
let xb=select(x0+1,0,x0>=127);
let ya=select(y0,127,y0<0);
let yb=select(y0+1,0,y0>=127);
let a=cV(eA,ya*128+xa);
let b=cV(eA,ya*128+xb);
let c=cV(eA,yb*128+xa);
let d=cV(eA,yb*128+xb);
return mix(mix(a,b,fx),mix(c,d,fx),fy);
}

fn evaluateSpotEmissionMultiplier(light:Light,ei:vec3f)->f32{
let axis=normalize(light.u);
let cL=dot(axis,ei);
var CK=select(0.0,1.0,cL>=light.v.x);
if(light.v.y>light.v.x+1e-6){
CK=smoothstep(light.v.x,light.v.y,cL);
}
if(CK<=0.0||light.textureIndex<0.0){return CK;}
let oC=light.iesReference;
let qE=cross(axis,oC);
let vertical=acos(clamp(cL,-1.0,1.0));
let horizontal=atan2(dot(ei,qE),dot(ei,oC));
return CK*nG(i32(light.textureIndex),vec2f(vertical/PI,horizontal/TWOPI+0.5));
}

@group(2)@binding(0)var<uniform>cameraUniform:CameraUniform;
@group(2)@binding(1)var<uniform>rtUniform:RayTraceUniform;

@group(2)@binding(2)var<${u?"storage, read":"uniform"}>analyticLights:array<Light${u?"":", NUM_UNIFORM_LIGHTS"}>;

fn zP(origin:vec3f,direction:vec3f)->Ray{
return Ray(origin,0.0,direction,-1);
}

fn initRay(ray:ptr<function,Ray>,origin:vec3f,direction:vec3f){
*ray=zP(origin,direction);
}
`}const wc=(i="si",e="var si: SurfaceInteraction;",t="var ma: OpenPbrResolvedMaterial;")=>`
${e}
${t}
${i}.albedoSampled=false;
${i}.triangleIndex=-1;
${i}.instanceIndex=-1;
${i}.mediumType=0;
${i}.mediumExtinction=vec3f(0.0);
${i}.mediumScattering=vec3f(0.0);
${i}.mediumAnisotropy=0.0;
${i}.barycentrics=vec2f(0.0);

`;function r_(i,e,t){const a=si.filter(s=>!["normalMap","coatNormalMap","displacementMap"].includes(s.property)),r={map:`(*ma).baseColor*=decodeMapColor(index,texel.rgb);
if(matData.mapAlphaUsage== ${qi.transmission}){(*ma).transmissionWeight=1.0-texel.a;}
else if(matData.mapAlphaUsage== ${qi.alpha}){(*ma).alpha*=texel.a;}`,emissiveMap:"(*ma).emission *= decodeMapColor(index, texel.rgb);",metallicRoughnessMap:"(*ma).baseMetalness *= texel.b; (*ma).specularRoughness *= texel.g;",thinFilmMap:`if(matData.thinFilmThicknessMinimum==0.0&&matData.thinFilmMapChannel==0.0){(*ma).thinFilmThickness*=texel.r;}
else{(*ma).thinFilmThickness=mix(matData.thinFilmThicknessMinimum,matData.thinFilmThickness,texel[i32(matData.thinFilmMapChannel)])*1000.0;}`,anisotropyMap:`(*ma).specularAnisotropy*=texel.b;
let direction=texel.rg*2.0-1.0;
if(dot(direction,direction)>1e-4){(*ma).anisotropyDirection=normalize(direction);}
${e?"(*ma).anisotropyDirectionEnabled |= 1u;":"(*ma).anisotropyDirectionEnabled = true;"}`},n=a.map((s,o)=>{let l=r[s.property];if(s.sampling==="multiply"){const c=s.colorSpace==="srgb"?`decodeMapColor(index,texel.${s.channel})`:`texel.${s.channel}`;l=`(*ma).${s.target} *= ${c};`}if(s.property==="coatWeightMap"&&(l+=`
if(matData.matType==0.0){
let weight=clamp(matData.coatWeight,0.0,1.0)*texel.r;
(*ma).emission*=mix(vec3f(1.0),sqrt(max(matData.coatColor,vec3f(0.0))),weight);
}`),!l)throw new Error(`Missing universal surface texture: ${s.property}`);return`      case ${o}u:{ ${l} }`});return`
(*ma).anisotropyDirection=vec2f(1.0,0.0);
(*ma).anisotropyDirectionEnabled= ${e?`select(0u,1u,matData.specularAnisotropyRotation!=0.0)${t?" | select(0u, 2u, fract(matData.normalMapIndex) > 0.25)":""}`:"matData.specularAnisotropyRotation != 0.0"};
(*ma).coatAnisotropyRotation=matData.coatAnisotropyRotation;
let DY=array<i32,${a.length}>(${a.map(s=>`i32(matData.${s.packed.wgslField})`).join(",")});
let DX=array<bool,${a.length}>(${a.map(s=>s.feature).join(",")});
for(var slot=0u;slot< ${a.length}u+rtUniform.loopUnrollGuard-4u;slot++){
let index=DY[slot];
if(index<0||!DX[slot]){continue;}
let texel=sampleMap(index,getMapUvSet(index,uv,uv1));
switch slot{
${n.join(`
`)}
default:{}
}
}
${i?"  (*ma).coatNormalEnabled=(*ma).coatWeight>0.0&&(matData.normalMapIndex>=0.0||matData.coatNormalMapIndex>=0.0);":""}
if(matData.specularAnisotropyModel>0.5&&(*ma).specularAnisotropy>0.0){
let native=eg(clamp((*ma).specularRoughness,0.0,1.0),(*ma).specularAnisotropy);
(*ma).specularRoughness=native.x;(*ma).specularAnisotropy=native.y;
}
if(${e?"((*ma).anisotropyDirectionEnabled & 1u) != 0u":"(*ma).anisotropyDirectionEnabled"}){
let theta=matData.specularAnisotropyRotation;let d=(*ma).anisotropyDirection;
(*ma).anisotropyDirection=vec2f(cos(theta)*d.x-sin(theta)*d.y,sin(theta)*d.x+cos(theta)*d.y);
}
`}function n_(){return`fn materialx_normal(si:ptr<function,SurfaceInteraction>) {
  let m=materialsBuffer[(*si).materialIndex];
  if(fract(m.normalMapIndex)<0.25) { return; }
  let index=i32(m.normalMapIndex);
  let value=sampleMap(index,getMapUvSet(index,(*si).uv,(*si).uv1)).rgb;
  var d=value*2.0-1.0;
  if(dot(value,value)==0.0) { d=vec3f(0.0,0.0,1.0); }
  (*si).normal=normalize(normalize((*si).geometryTangent)*d.x*m.normalMapScale.x + normalize((*si).geometryBitangent)*d.y*m.normalMapScale.y + (*si).vertexNormal*d.z);
}
`}function lh({materialHooks:i={},independentTextures:e=!1,hasAnisotropyDirections:t=!0,hasCoatNormals:a=!1,hasSceneAlpha:r=!0,hasTransmission:n=!0,caustics:s=!1,hasMetalness:o=!0}={}){const l=i.graph?.textureLoop?"&":"&&",c=i.graph?.textureLoop?"|":"||",u=_=>i.graph?.textureLoop?"("+_+")":_,f=!!i.graph?.textureLoop&&!e,d=(_=!1)=>`fn ${_?"getMapUVFromWrapped":"getMapUV"}(idx:i32, ${_?"inputWrapped":"uv"}:vec2f)->vec2f{
${e?`  let fL=0.5/getMapSize(idx);
var value= ${_?"inputWrapped":"wrappedMapUv(idx, uv)"};
if(iO(idx)){
let cell=floor(value*10.0);
value=(cell+clamp(fract(value*10.0),fL*10.0,1.0-fL*10.0))/10.0;
}
return clamp(value,fL,1.0-fL);`:`  var ih= ${_?"inputWrapped":"wrappedMapUv(idx, uv)"};
let hL=1.0/vec2f(textureDimensions(map).xy);
let eD=getMapOffset(idx);
let ik=getMapSize(idx)+hL;
if(iO(idx)){
let fL=0.5*hL/ik;
let cell=floor(ih*10.0);
ih=(cell+clamp(fract(ih*10.0),fL*10.0,1.0-fL*10.0))/10.0;
}
let th=eD-0.5*hL;
let oG=eD+ik-hL;
return clamp(
th+ih*ik,
eD,
oG
);`}
}`,h=f?"getMapUVFromWrapped(idx, preparedWrapped)":"getMapUV(idx, uv)",p=!!(i.graph||i.materialXNormals),v=r?"(*ma).alphaMode = i32(matData.alphaMode);":"",m=r?`
if((*ma).alphaMode== ${Gi.opaque}){
(*ma).alpha=1.0;
}
else if((*ma).alphaMode== ${Gi.mask}){
(*ma).alpha=select(0.0,1.0,(*ma).alpha>=matData.alphaCutoff);
}`:"(*ma).alpha = 1.0;",y=`  if(USE_DIFFUSE_MAPS){
let diffuseMapIndex=i32(matData.diffuseMapIndex);
if(diffuseMapIndex>=0){

let diffuse=sampleMap(
diffuseMapIndex,getMapUvSet(diffuseMapIndex,uv,uv1)
);

(*ma).baseColor*=decodeMapColor(diffuseMapIndex,diffuse.rgb);

if(matData.mapAlphaUsage== ${qi.transmission}){
(*ma).transmissionWeight=1.0-diffuse.a;
}
else if(matData.mapAlphaUsage== ${qi.alpha}){
(*ma).alpha*=diffuse.a;
}
}
}

${kt("alphaMap","wgsl")}

${m}

${kt("transmissionMap","wgsl")}

if(USE_METALLIC_ROUGHNESS_MAPS){

let mrtMapIndex=i32(matData.mrtMapIndex);
if(mrtMapIndex>=0){
let gI=sampleMap(
mrtMapIndex,getMapUvSet(mrtMapIndex,uv,uv1)
);
(*ma).baseMetalness*=gI.b;
(*ma).specularRoughness*=gI.g;
}
}

${kt("roughnessMap","wgsl")}

${kt("metalnessMap","wgsl")}

${Yd("wgsl")}

${kt("coatWeightMap","wgsl")}

${a?`
(*ma).coatNormalEnabled=(*ma).coatWeight>0.0&&(matData.normalMapIndex>=0.0||matData.coatNormalMapIndex>=0.0);
`:""}

${kt("coatRoughnessMap","wgsl")}

${kt("fuzzColorMap","wgsl")}

${kt("fuzzRoughnessMap","wgsl")}

${kt("specularWeightMap","wgsl")}

${kt("specularColorMap","wgsl")}

${t?`
(*ma).anisotropyDirection=vec2f(1.0,0.0);
${p?`(*ma).anisotropyDirectionEnabled=select(0u,1u,matData.specularAnisotropyRotation!=0.0)${i.materialXNormals?" | select(0u, 2u, fract(matData.normalMapIndex) > 0.25)":""};`:"(*ma).anisotropyDirectionEnabled = matData.specularAnisotropyRotation != 0.0;"}
(*ma).coatAnisotropyRotation=matData.coatAnisotropyRotation;
if(USE_ANISOTROPY_MAPS&&matData.anisotropyMapIndex>=0.0){
let index=i32(matData.anisotropyMapIndex);
let texel=sampleMap(index,getMapUvSet(index,uv,uv1));
(*ma).specularAnisotropy*=texel.b;
let direction=texel.rg*2.0-1.0;
if(dot(direction,direction)>1e-4){(*ma).anisotropyDirection=normalize(direction);}
${p?i.materialXNormals?"(*ma).anisotropyDirectionEnabled |= 1u;":"(*ma).anisotropyDirectionEnabled = 1u;":"(*ma).anisotropyDirectionEnabled = true;"}
}
if(matData.specularAnisotropyModel>0.5&&(*ma).specularAnisotropy>0.0){
let native=eg(clamp((*ma).specularRoughness,0.0,1.0),(*ma).specularAnisotropy);
(*ma).specularRoughness=native.x;
(*ma).specularAnisotropy=native.y;
}
if(${p?"((*ma).anisotropyDirectionEnabled & 1u) != 0u":"(*ma).anisotropyDirectionEnabled"}){
let theta=matData.specularAnisotropyRotation;
let d=(*ma).anisotropyDirection;
(*ma).anisotropyDirection=vec2f(cos(theta)*d.x-sin(theta)*d.y,sin(theta)*d.x+cos(theta)*d.y);
}

`:""}

`,g=(_,b)=>`fn ${_}(
ma:ptr<function,OpenPbrResolvedMaterial>,
materialIndex:i32,
uv:vec2f,
uv1:vec2f,
instanceIndex:i32,
vertexColor:vec3f${i.graph?", mx_si: SurfaceInteraction":""}${_==="getMaterialPrecomputed"?", mx_pre: MXResult":""}
)${i.graph?" -> vec3f":""} {${i.graph?`
  var mx_normal = mx_si.normal;`:""}
let matData=materialsBuffer[materialIndex];

(*ma).baseColor=matData.color;
(*ma).materialType=i32(matData.matType);
(*ma).specularRoughness=matData.roughness;
(*ma).baseMetalness=matData.metallic;
(*ma).specularAnisotropy=clamp(matData.anisotropy,0.0,1.0);
(*ma).emission= ${i.graph?.textureLoop&&_==="getMaterialPrecomputed"?"matData.emission":"getMaterialEmission(materialIndex, uv, uv1)"};
(*ma).inside=false;
(*ma).specularIor=matData.ior;
(*ma).transmissionWeight=matData.transmission;
(*ma).thinWalled=matData.thin>0.5;
(*ma).bevel=matData.bevel;
(*ma).transmissionDispersionScale=matData.dispersion;
(*ma).dispersionAbbeNumber=max(matData.dispersionAbbeNumber,1e-6);
(*ma).mediumExtinction=max(matData.mediumExtinction,vec3f(0.0));
(*ma).mediumScattering=max(matData.mediumScattering,vec3f(0.0));
(*ma).mediumAnisotropy=clamp(matData.mediumAnisotropy,-1.0,1.0);
(*ma).mediumType=select(0,1,max(max((*ma).mediumExtinction.x,(*ma).mediumExtinction.y),(*ma).mediumExtinction.z)>0.0);
${i.graph?.opacity?`(*ma).alpha= ${_==="getMaterialPrecomputed"&&i.graph.precomputedOpacity?i.graph.precomputedOpacity:"mx_opacity(materialIndex,uv,uv1,mx_si.position,instanceIndex,matData.alpha)"};`:"(*ma).alpha = matData.alpha;"}
${v}

(*ma).thinFilmThickness=matData.thinFilmThickness*1000.0;
(*ma).thinFilmIor=matData.thinFilmIor;
(*ma).thinFilmWeight=select(0.0,clamp(matData.thinFilmWeight,0.0,1.0),HAS_THIN_FILM);
(*ma).baseWeight=clamp(matData.baseWeight,0.0,1.0);
(*ma).diffuseRoughness=clamp(matData.baseDiffuseRoughness,0.0,1.0);
(*ma).specularWeight=max(matData.specularWeight,0.0);
(*ma).specularColor=max(matData.specularColor,vec3f(0.0));
(*ma).subsurfaceWeight=select(0.0,clamp(matData.subsurfaceWeight,0.0,1.0),HAS_SUBSURFACE);
(*ma).subsurfaceColor=max(matData.subsurfaceColor,vec3f(0.0));
(*ma).transmissionColor=max(matData.transmissionColor,vec3f(0.0));
(*ma).fuzzWeight=select(0.0,clamp(matData.fuzzWeight,0.0,1.0),HAS_FUZZ);
(*ma).fuzzColor=max(matData.fuzzColor,vec3f(0.0));
(*ma).fuzzRoughness=clamp(matData.fuzzRoughness,0.0,1.0);
(*ma).coatWeight=select(0.0,clamp(matData.coatWeight,0.0,1.0),HAS_COAT);
(*ma).coatColor=max(matData.coatColor,vec3f(0.0));
(*ma).coatRoughness=clamp(matData.coatRoughness,ROUGHNESS_MIN,1.0);
(*ma).coatAnisotropy=clamp(matData.coatAnisotropy,0.0,1.0);
(*ma).coatIor=max(matData.coatIor,1.0);
(*ma).coatDarkening=clamp(matData.coatDarkening,0.0,1.0);

${i.graph?.textureLoop&&_==="getMaterialPrecomputed"?r_(a,p,!!i.materialXNormals)+m:y}  ${b}if((*ma).coatWeight>0.0&&(*ma).coatRoughness>0.0){
let jf=(*ma).specularRoughness*(*ma).specularRoughness;
let jh=(*ma).coatRoughness*(*ma).coatRoughness;
(*ma).specularRoughness=mix((*ma).specularRoughness,
pow(min(1.0,jf*jf+2.0*jh*jh),0.25),(*ma).coatWeight);
}
${n?"":"(*ma).transmissionWeight=0.0;"}
${o?"":"(*ma).baseMetalness=0.0;"}
let color=nk(instanceIndex)*vertexColor;
(*ma).baseColor*=color;
if((*ma).materialType==UNLIT){(*ma).emission*=color;}

${s?`  ${i.causticGraphFlags?`
(*ma).causticRoughness=select((*ma).specularRoughness,1.0,(u32(matData._padding2*2.0)&1u)!=0u);`:"(*ma).causticRoughness = (*ma).specularRoughness;"}
(*ma).causticNormalMapped=matData.normalMapIndex>=0.0;
`:""}  (*ma).specularRoughness=clamp((*ma).specularRoughness,ROUGHNESS_MIN,1.0);
(*ma).baseMetalness=clamp((*ma).baseMetalness,0.0,1.0);
let specularAlpha=aH((*ma).specularRoughness,(*ma).specularAnisotropy);
(*ma).alphaX=specularAlpha.x;
(*ma).alphaY=specularAlpha.y;${i.graph?`
  return mx_normal;`:""}
}
`;return`
${t?`fn eg(roughness:f32,strength:f32)->vec2f{
if(strength==0.0){return vec2f(roughness,0.0);}
let u=roughness*roughness;
let a=u+(1.0-u)*strength*strength;
if(a==0.0){return vec2f(0.0);}
return vec2f(pow((a*a+u*u)*0.5,0.25),clamp(1.0-u/a,0.0,1.0));
}
`:""}

fn pm(c:vec3f)->vec3f{
return mix(pow(c*0.9478672986+0.0521327014,vec3f(2.4)),c*0.0773993808,vec3f(c<vec3f(0.04045)));
}

fn decodeMapColor(idx:i32,c:vec3f)->vec3f{
if(i32(round(mapInfo[idx+NUM_MAPS*2].y))%2==1){return c;}
return pm(c);
}

fn iO(idx:i32)->bool{return USE_UDIM_MAPS&&mapInfo[idx+NUM_MAPS*2].y>1.5;}

fn ad(val:i32)->vec2f{
return vec2f(f32(val>>8),f32(val&0xff)/255.0);
}

fn getMapSize(idx:i32)->vec2f{
return mapInfo[idx].xy;
}

fn getMapLayer(idx:i32)->i32{
return i32(floor(mapInfo[idx].z));
}

fn getMapOffset(idx:i32)->vec2f{
return vec2f(fract(mapInfo[idx].z),mapInfo[idx].w);
}

fn wrapMapCoordinate(value:f32,mode:f32)->f32{
if(mode<0.5){return fract(value);}
if(mode<1.5){return clamp(value,0.0,1.0);}
return 1.0-abs(1.0-(value-2.0*floor(value*0.5)));
}

fn wrappedMapUv(idx:i32,uv:vec2f)->vec2f{
let transform=mapInfo[idx+NUM_MAPS];
let modes=mapInfo[idx+NUM_MAPS*2].zw;
let value=uv*transform.xy+transform.zw;
if(iO(idx)){return value/10.0;}
return vec2f(wrapMapCoordinate(value.x,modes.x),wrapMapCoordinate(value.y,modes.y));
}

${d()}${f?`

`+d(!0):""}

fn getMapUvSet(idx:i32,uv:vec2f,uv1:vec2f)->vec2f{
return select(uv,uv1,mapInfo[idx+NUM_MAPS*2].x>0.5);
}

fn sampleMap(idx:i32,uv:vec2f)->vec4f{
let transformed=uv*mapInfo[idx+NUM_MAPS].xy+mapInfo[idx+NUM_MAPS].zw;
if(iO(idx) ${l} (${u("transformed.x < 0.0")} ${c} ${u("transformed.y < 0.0")} ${c} ${u("transformed.x >= 10.0")} ${c} ${u("transformed.y >= 10.0")})){return vec4f(0.0);}
let size= ${e?"vec2i(getMapSize(idx))":"vec2i(round(getMapSize(idx) * vec2f(textureDimensions(map).xy) + vec2f(1.0)))"};
${f?`  let preparedWrapped=wrappedMapUv(idx,uv);
let texel=preparedWrapped*vec2f(size)-vec2f(0.5);`:"  let texel=wrappedMapUv(idx,uv)*vec2f(size)-vec2f(0.5);"}
let modes=mapInfo[idx+NUM_MAPS*2].zw;

if(!iO(idx) ${l} ((${u("size.x > 1")} ${l} ${u("modes.x < 0.5")} ${l} (${u("texel.x < 0.0")} ${c} ${u("texel.x > f32(size.x - 1)")})) ${c}
(${u("size.y > 1")} ${l} ${u("modes.y < 0.5")} ${l} (${u("texel.y < 0.0")} ${c} ${u("texel.y > f32(size.y - 1)")})))){
let base=vec2i(floor(texel));
let weight=fract(texel);
let origin= ${e?"vec2i(0)":"vec2i(round(getMapOffset(idx) * vec2f(textureDimensions(map).xy) - vec2f(0.5)))"};
return mix(
mix(fC(idx,base,size,origin,modes),fC(idx,base+vec2i(1,0),size,origin,modes),weight.x),
mix(fC(idx,base+vec2i(0,1),size,origin,modes),fC(idx,base+vec2i(1,1),size,origin,modes),weight.x),weight.y);
}
return ${e?`textureSampleLevel(map[getMapLayer(idx)],mapSampler, ${h},0.0)`:`textureSampleLevel(map,mapSampler, ${h},getMapLayer(idx),0.0)`};
}

fn fC(idx:i32,coordinate:vec2i,size:vec2i,origin:vec2i,modes:vec2f)->vec4f{
${i.graph?.textureLoop?`  
let wrapped=select(select(coordinate,vec2i(0),coordinate>=size),size-vec2i(1),coordinate<vec2i(0));
let p=select(clamp(coordinate,vec2i(0),size-vec2i(1)),wrapped,modes<vec2f(0.5));`:`  var p=clamp(coordinate,vec2i(0),size-vec2i(1));
if(modes.x<0.5){p.x=((coordinate.x%size.x)+size.x)%size.x;}
if(modes.y<0.5){p.y=((coordinate.y%size.y)+size.y)%size.y;}`}
return ${e?"textureLoad(map[getMapLayer(idx)], p, 0)":"textureLoad(map, origin + p, getMapLayer(idx), 0)"};
}

fn getMaterialEmission(materialIndex:i32,uv:vec2f,uv1:vec2f)->vec3f{
let matData=materialsBuffer[materialIndex];
var emission=matData.emission;
if(USE_EMISSIVE_MAPS){
let emissiveMapIndex=i32(matData.emissiveMapIndex);
if(emissiveMapIndex>=0){
emission*=decodeMapColor(emissiveMapIndex,sampleMap(
emissiveMapIndex,getMapUvSet(emissiveMapIndex,uv,uv1)
).rgb);
}
}
if(USE_COAT_WEIGHT_MAPS&&matData.matType==0.0){
let coatWeightMapIndex=i32(matData.coatWeightMapIndex);
if(coatWeightMapIndex>=0){
let coatWeight=clamp(matData.coatWeight,0.0,1.0)*sampleMap(
coatWeightMapIndex,getMapUvSet(coatWeightMapIndex,uv,uv1)
).r;
emission*=mix(vec3f(1.0),sqrt(max(matData.coatColor,vec3f(0.0))),coatWeight);
}
}
return emission;
}

fn aH(roughness:f32,anisotropy:f32)->vec2f{
let alpha=roughness*roughness;
let uc=ROUGHNESS_MIN*ROUGHNESS_MIN;
if(anisotropy==0.0){return vec2f(max(uc,alpha));}
let dF=1.0-anisotropy;
let zT=alpha*sqrt(2.0/(1.0+dF*dF));
return max(vec2f(uc),vec2f(zT,dF*zT));
}

fn nk(instanceIndex:i32)->vec3f{
if(instanceIndex<0){return vec3f(1.0);}
return instancesBuffer[instanceIndex* ${Be} +9].xyz;
}

${i.materialXNormals?n_()+`
`:""}${i.graph?i.graph.declarations+`
`:""}${g("getMaterial",i.graph?.evaluate??"")}${i.graph?.precomputed!==void 0?`
`+g("getMaterialPrecomputed",i.graph.precomputed):""}
fn sG(materialIndex:i32,uv:vec2f,normal:vec3f,dp1:vec3f,dp2:vec3f,duv1:vec2f,sA:vec2f)->vec3f{
let matData=materialsBuffer[materialIndex];
let normalMapIndex=i32(matData.normalMapIndex);
if(normalMapIndex>=0${i.materialXNormals?" && fract(matData.normalMapIndex) < 0.25":""}){

let xC=cross(dp2,normal);
let xB=cross(normal,dp1);
var dpdu=xC*duv1.x+xB*sA.x;
var Ak=xC*duv1.y+xB*sA.y;
let ez=max(dot(dpdu,dpdu),dot(Ak,Ak));
if(ez>1e-12){
let Az=inverseSqrt(ez);
dpdu*=Az;
Ak*=Az;
}
else{

let rv=select(
vec3f(0.0,1.0,0.0),
vec3f(0.0,0.0,1.0),
abs(normal.z)<0.999
);
dpdu=normalize(cross(rv,normal));
Ak=cross(normal,dpdu);
}

var n=2.0*sampleMap(normalMapIndex,uv).rgb-1.0;
n=normalize(vec3(n.xy*matData.normalMapScale,n.z));

let tbn=mat3x3(dpdu,Ak,normal);

return normalize(tbn*n);
}else{
return normal;
}
}
`}lh();const s_=`
fn gd(instance:i32,triangle:i32,bk:i32,bQ:i32)->bool{
return instance<bk||(instance==bk&&triangle<bQ);
}

fn vC(catcher:bool,instance:i32,triangle:i32,jg:bool,bk:i32,bQ:i32)->bool{
return select(gd(instance,triangle,bk,bQ),!catcher,catcher!=jg);
}

fn Bq(t:f32,ray:Ray,yP:i32,instance:i32,triangle:i32)->bool{
if(t!=ray.tMin){return t>ray.tMin;}
return gd(ray.minOrder,yP,instance,triangle);
}
`,o_=`
struct lu{
barycentric:vec3f,
t:f32,
normal:vec3f,

}

fn FA(
uu:f32,
Dg:vec3f,Dh:vec3f,
eAC:vec3f,eBD:vec3f,
kj:vec3f,
vo:f32,
vs:ptr<function,f32>
)->bool{
if(uu>=0.0&&uu<=1.0){
let pAB=mix(Dg,Dh,uu);
let pCD=mix(eAC,eBD,uu);
var n=cross(kj,pCD);
let FU=1.0/dot(n,n);
n=cross(n,pAB);
let tt=dot(n,pCD)*FU;
let vv=dot(n,kj)*FU;
if(vv>=0.0&&vv<=1.0&&tt>vo&&tt<*vs){
*vs=tt;
return true;
}
}
return false;
}

fn im(
uT:vec3f,kj:vec3f,vo:f32,Cc:f32,
pA:vec3f,pB:vec3f,pC:vec3f,pD:vec3f,
vs:ptr<function,f32>
)->bool{
let eAB=pB-pA;
let eAC=pC-pA;
let eBD=pD-pB;
let eCD=pD-pC;
let Dg=pA-uT;
let Dh=pB-uT;

var u1:f32;
var u2:f32;
{
let qN=cross(eAB,-eCD);
let a=dot(qN,kj);
var b=dot(cross(Dh,kj),eBD);
let c=dot(cross(Dg,kj),eAC);
b-=a+c;

let det=b*b-4.0*a*c;
if(det<0.0){
return false;
}

if(a==0.0){
u1=-c/b;
u2=-1.0;
}else{
let Gu=sqrt(det);
let Hn=-0.5*(b+sign(b)*Gu);
u1=Hn/a;
u2=c/Hn;
}
}

*vs=Cc;

var hit=false;

hit=FA(u1,Dg,Dh,eAC,eBD,kj,vo,vs)|| 
FA(u2,Dg,Dh,eAC,eBD,kj,vo,vs);
if(!hit){
return false;
}

return true;
}

fn Ax(
uT:vec3f,kj:vec3f,vo:f32,Cc:f32,
pA:vec3f,pB:vec3f,pC:vec3f,
pD:vec3f,pE:vec3f,pF:vec3f,

bT:ptr<function,f32>,
bS:ptr<function,f32>
)->bool{
*bT=INF;
*bS=-INF;

let GV=maxDimension(abs(kj));
let he=qd(kj,GV);
var tt:f32;

tt=gG(
uT,kj,
fO(pC,pB,pA),GV,he,INF
).t;
if(tt>0.0){
*bT=min(*bT,tt);
*bS=max(*bS,tt);
}
tt=gG(
uT,kj,
fO(pD,pE,pF),GV,he,INF
).t;
if(tt>0.0){
*bT=min(*bT,tt);
*bS=max(*bS,tt);
}
if(im(
uT,kj,-INF,INF,
pA,pB,pD,pE,
&tt)){
*bT=min(*bT,tt);
*bS=max(*bS,tt);
}
if(im(
uT,kj,-INF,INF,
pB,pC,pE,pF,
&tt)){
*bT=min(*bT,tt);
*bS=max(*bS,tt);
}
if(im(
uT,kj,-INF,INF,
pC,pA,pF,pD,
&tt)){
*bT=min(*bT,tt);
*bS=max(*bS,tt);
}

*bT=max(*bT,vo);
*bS=min(*bS,Cc);

return*bT<=*bS&&*bS>0.0;
}
`,l_=`
${o_}

fn oY(p:vec3f,p0:vec3f,p1:vec3f,p2:vec3f)->vec3f{
let v0=p1-p0;
let v1=p2-p0;
let v2=p-p0;

let d00=dot(v0,v0);
let d01=dot(v0,v1);
let d11=dot(v1,v1);
let d20=dot(v2,v0);
let d21=dot(v2,v1);

let CU=1.0/(d00*d11-d01*d01);
let v=clamp((d11*d20-d01*d21)*CU,0.0,1.0);
let w=clamp((d00*d21-d01*d20)*CU,0.0,1.0);
let u=1.0-v-w;

return vec3f(u,v,w);
}

fn tW(
wj:vec3f,xj:vec3f,Hw:f32,
_pA:vec3f,_pB:vec3f,_pC:vec3f,
_nA:vec3f,_nB:vec3f,_nC:vec3f,
Gb:vec2f,Gc:vec2f,Gd:vec2f,

lO:i32,
Ga:vec2f,

Hc:f32,Hb:f32,
hScale:f32,
Er:f32,
sc:f32,
uvProjection:i32,
uvScale:vec2f,
GE:bool,
xN:bool
)->lu{

let DT=select(max(abs(hScale)/32.0,1e-12),sc,sc>0.0);
let dt=DT/length(xj);
let dbx=0.001;
let dby=0.001;

var result:lu;
result.t=INF;

var bT=INF;
var bS=-INF;

let xM=sign(hScale);
let EU=abs(hScale);

let BL=xM*normalize(cross(_pB-_pA,_pC-_pA));

let dA=dot(_nA,BL);
let dB=dot(_nB,BL);
let dC=dot(_nC,BL);

var minH=Hc*hScale*min(min(dA,dB),dC);
var maxH=Hb*hScale*max(max(dA,dB),dC);

let Dl=abs(maxH)-abs(minH);

minH=sign(minH)*max(abs(minH)-DT*2.0,0.0);
if(Dl<DT*2.0){
maxH=sign(maxH)*min(abs(maxH)+DT*2.0,abs(hScale));
}

let pA=_pA+_nA*minH/dA;
let pB=_pB+_nB*minH/dB;
let pC=_pC+_nC*minH/dC;

let pD=_pA+_nA*maxH/dA;
let pE=_pB+_nB*maxH/dB;
let pF=_pC+_nC*maxH/dC;

if(!Ax(
wj,xj,0.0,INF,
pA,pB,pC,
pD,pE,pF,

&bT,&bS
)){
return result;
}

var Ho=false;

if(bS==bT){
bT=0.0;
}

var t=bT+dt*cC(2u);
var s=wj+xj*t;
var CS=dot(s-_pA,BL);
var hSurf=select(0.0,INF,xM<0.0);

var c0=_pA+_nA*CS/dA;
var c1=_pB+_nB*CS/dB;
var c2=_pC+_nC*CS/dC;

var Cr:vec3f;

CS=abs(CS);

var hDiff=CS-hSurf;
var vq=hDiff;
var step=0;

while(true){

let b=oY(s,c0,c1,c2);

Cr=_pA*b.x+_pB*b.y+_pC*b.z;

CS=distance(Cr,s);

var uv:vec2f;
if(uvProjection>0){
let n=normalize(_nA*b.x+_nB*b.y+_nC*b.z);
uv=hA(uvProjection,Cr-(_nA*b.x+_nB*b.y+_nC*b.z)*Er,n)*uvScale;
}
else{
uv=Gb*b.x+Gc*b.y+Gd*b.z;
}
let h=sampleMap(lO,uv).x;

hSurf=max(EU*h,DT);

let dh=dot(BL,s-c0);
c0=c0+_nA*dh/dA;
c1=c1+_nB*dh/dB;
c2=c2+_nC*dh/dC;

vq=hDiff;
hDiff=CS-hSurf;

if(!(select(hDiff*xM,hDiff*vq,xN)>0.0
&&t<bS+dt) 

&&step>0){
break;
}

step++;
t=t+dt;
s=s+xj*dt;
}

if(select(hDiff*xM,hDiff*vq,xN)<=0.0){
let dtt=dt*(abs(hDiff)/(abs(vq)+abs(hDiff)+EPS));
t=t-dtt;

let Hu=wj+xj*t;
let b=oY(Hu,c0,c1,c2);

let N=normalize(_nA*b.x+_nB*b.y+_nC*b.z);

let p_a=_pA*b.x+_pB*b.y+_pC*b.z;
let p_b=_pA*(b.x+dbx)+_pB*b.y+_pC*(b.z-dbx);
let p_c=_pA*b.x+_pB*(b.y+dby)+_pC*(b.z-dby);

var uv_a:vec2f;
var uv_b:vec2f;
var uv_c:vec2f;

if(uvProjection>0){
let NA=normalize(_nA*b.x+_nB*b.y+_nC*b.z);
let NB=normalize(_nA*(b.x+dbx)+_nB*b.y+_nC*(b.z-dbx));
let NC=normalize(_nA*b.x+_nB*(b.y+dby)+_nC*(b.z-dby));  
uv_a=hA(uvProjection,p_a-(_nA*b.x+_nB*b.y+_nC*b.z)*Er,NA)*uvScale;
uv_b=hA(uvProjection,p_b-(_nA*(b.x+dbx)+_nB*b.y+_nC*(b.z-dbx))*Er,NB)*uvScale;
uv_c=hA(uvProjection,p_c-(_nA*b.x+_nB*(b.y+dby)+_nC*(b.z-dby))*Er,NC)*uvScale;
}
else{
uv_a=Gb*b.x+Gc*b.y+Gd*b.z;
uv_b=Gb*(b.x+dbx)+Gc*b.y+Gd*(b.z-dbx);
uv_c=Gb*b.x+Gc*(b.y+dby)+Gd*(b.z-dby);
}

let s_a=p_a+xM*N*sampleMap(lO,uv_a).x*hScale;
let s_b=p_b+xM*N*sampleMap(lO,uv_b).x*hScale;
let s_c=p_c+xM*N*sampleMap(lO,uv_c).x*hScale;

let N_s=-xM*normalize(cross(s_c-s_a,s_b-s_a));

result.t=t;
result.barycentric=b;
result.normal=normalize(N_s-BL+xM*N);
}

return result;

}
`;function ch(i=!0,e=!1,t={}){return`
fn ll(
og:i32,
index:vec3i,
hitBarycentric:vec3f,
hitPosition:vec3f,
hitNormal:vec3f${e?", record: i32":""}${t.graph?.opacity?", mx_instance: i32":""}
)->bool{
var materialIndex=og;
${e?"materialIndex=sh(og,record);":`
let m0=vec3i(attrBuffers[index.x*ATTR_STRIDE+MATERIALINDEX_OFF]${i?".xyz":""});
let m1=vec3i(attrBuffers[index.y*ATTR_STRIDE+MATERIALINDEX_OFF]${i?".xyz":""});
let m2=vec3i(attrBuffers[index.z*ATTR_STRIDE+MATERIALINDEX_OFF]${i?".xyz":""});

if(m0.x>0||m1.x>0||m2.x>0){
materialIndex=fZ(m0,m1,m2,hitBarycentric);
}

`}
let ma=materialsBuffer[materialIndex];
${t.graph?.opacity?"  var alpha = mx_shadow_opacity(materialIndex,index,hitBarycentric,hitPosition,mx_instance,ma.alpha);":"var alpha = ma.alpha;"}
if(USE_DIFFUSE_MAPS&&
ma.mapAlphaUsage== ${qi.alpha}){
let diffuseMapIndex=i32(ma.diffuseMapIndex);
if(diffuseMapIndex>=0){
let uvProjection=i32(ma.uvProjection);
let uv0=vertexUv(index.x);
let uv1=vertexUv(index.y);
let uv2=vertexUv(index.z);
var uv=hitBarycentric.x*uv0+
hitBarycentric.y*uv1+hitBarycentric.z*uv2;
if(uvProjection>0){
uv=hA(uvProjection,hitPosition,hitNormal);
}
uv*=ma.uvScale;
if(uvProjection== ${Jt.triplanar}){
uv=fract(uv);
}
alpha*=sampleMap(diffuseMapIndex,uv).a;
}
}

if(USE_ALPHA_MAPS){
let alphaMapIndex=i32(ma.alphaMapIndex);
if(alphaMapIndex>=0){
let uvProjection=i32(ma.uvProjection);
let uv0=vertexUv(index.x);
let uv1=vertexUv(index.y);
let uv2=vertexUv(index.z);
var uv=hitBarycentric.x*uv0+
hitBarycentric.y*uv1+hitBarycentric.z*uv2;
if(uvProjection>0){
uv=hA(uvProjection,hitPosition,hitNormal);
}
uv*=ma.uvScale;
if(uvProjection== ${Jt.triplanar}){
uv=fract(uv);
}
alpha*=sampleMap(alphaMapIndex,uv).g;
}
}

let alphaMode=i32(ma.alphaMode);
if(alphaMode== ${Gi.opaque}){
alpha=1.0;
}
else if(alphaMode== ${Gi.mask}){
alpha=select(0.0,1.0,alpha>=ma.alphaCutoff);
}
if(alphaMode== ${Gi.blend}){
return cC(1u)<alpha;
}
return alpha>=1.0;
}
`}ch();const c_=l_,uh=function(){return`
let hit=gG(o,d,tri,eu,he,eX);
if(hit.t>0.0){
let e1=tri.p1-tri.p0;
let e2=tri.p2-tri.p0;

let tB=normalize(cross(e1,e2));
let iZ=i32(ad(bitcast<i32>(ph.z)).x);
let ki=materialsBuffer[iZ].doubleSided>0.5;
if(!doubleSided&&!ki&&dot(tB,d)>0.0){
continue;
}

dY=hit.t;
kf=tB;
candidateBarycentric=hit.barycentric;
}
`};function u_(i){return`
let nP=tW(
o,d,eX,
tri.p0,tri.p1,tri.p2,
n0,n1,n2,
uv0,uv1,uv2,
displacementMapIndex,
getMapSize(displacementMapIndex),
minH,maxH,
hScale,
matData.displacementBias,
matData.displacementStepSize,
i32(matData.displacementUvProjection),
displacementUvProjectionScale,
${typeof i=="string"?i:i?"true":"false"},
iF
);
`}const f_=function(i,e){return`
let hScale=ph.w;
let Ci=bitcast<i32>(r3.w);

let materialIndex=i32(ad(bitcast<i32>(ph.z)).x);
let matData=materialsBuffer[materialIndex];
let n0=normalize(vertexNormal(index.x));
let n1=normalize(vertexNormal(index.y));
let n2=normalize(vertexNormal(index.z));
if(matData.displacementMapIndex>=0.0&&matData.displacementBias!=0.0){
tri.p0+=n0*matData.displacementBias;
tri.p1+=n1*matData.displacementBias;
tri.p2+=n2*matData.displacementBias;
}
if(abs(hScale)>0.0&&Ci>0){
let minH=f32(Ci>>8)/255.0;
let maxH=f32(Ci&0xff)/255.0;
let displacementUvProjectionScale=vec2f(matData.displacementUvProjectionScale);
let displacementMapIndex=i32(matData.displacementMapIndex);

var uv0=vertexUv(index.x);
var uv1=vertexUv(index.y);
var uv2=vertexUv(index.z);

${u_(i)}

if(nP.t<eX){
dY=nP.t;
kf=nP.normal;
candidateBarycentric=nP.barycentric;
uh=true;
}
}
else{
${uh()}
}
`},h_=`
fn bj(value:u32)->vec4f{
return vec4f(
f32(value&0xffu),
f32((value>>8u)&0xffu),
f32((value>>16u)&0xffu),
f32(value>>24u)
);
}

fn mK(value:u32)->u32{
return(bitcast<u32>(f32(value))>>23u)-127u;
}

fn su(value:u32)->u32{
return(bitcast<u32>(f32(value))>>23u)-127u;
}

fn sN(
node:i32,
BX:i32,
n0:vec4f,
o:vec3f,
invD:vec3f,
eX:f32
)->u32{
let i=node+BX;
let n2=bvhBuffer[i+2];
let n3=bvhBuffer[i+3];
let n4=bvhBuffer[i+4];
let header=bitcast<u32>(n0.w);
let yu=bitcast<i32>((header&0xffu)<<24u)>>24;
let yv=bitcast<i32>(((header>>8u)&0xffu)<<24u)>>24;
let yw=bitcast<i32>(((header>>16u)&0xffu)<<24u)>>24;
let iX=vec3f(
bitcast<f32>(u32(yu+127)<<23u),
bitcast<f32>(u32(yv+127)<<23u),
bitcast<f32>(u32(yw+127)<<23u)
);
let padding=fK(invD,o);
let fj=(n0.xyz-o)*invD;
let dw=iX*invD;

let words2=bitcast<vec4u>(n2);
let words3=bitcast<vec4u>(n3);
let words4=bitcast<vec4u>(n4);
let negative=invD<vec3f(0.0);
let Ev=select(words2.xy,words3.zw,negative.x);
let Gj=select(words3.zw,words2.xy,negative.x);
let Ew=select(words2.zw,words4.xy,negative.y);
let Gk=select(words4.xy,words2.zw,negative.y);
let Ex=select(words3.xy,words4.zw,negative.z);
let Gl=select(words4.zw,words3.xy,negative.z);

let Hj=max(
max(
bj(Ev.x)*dw.x+fj.x-vec4f(padding.x),
bj(Ew.x)*dw.y+fj.y-vec4f(padding.y)
),
bj(Ex.x)*dw.z+fj.z-vec4f(padding.z)
);
let Hf=min(
min(
bj(Gj.x)*dw.x+fj.x+vec4f(padding.x),
bj(Gk.x)*dw.y+fj.y+vec4f(padding.y)
),
bj(Gl.x)*dw.z+fj.z+vec4f(padding.z)
);
let near1=max(
max(
bj(Ev.y)*dw.x+fj.x-vec4f(padding.x),
bj(Ew.y)*dw.y+fj.y-vec4f(padding.y)
),
bj(Ex.y)*dw.z+fj.z-vec4f(padding.z)
);
let far1=min(
min(
bj(Gj.y)*dw.x+fj.x+vec4f(padding.x),
bj(Gk.y)*dw.y+fj.y+vec4f(padding.y)
),
bj(Gl.y)*dw.z+fj.z+vec4f(padding.z)
);

let Es=(Hj<=min(Hf,vec4f(eX)))&(Hf>vec4f(0.0));
let hits1=(near1<=min(far1,vec4f(eX)))&(far1>vec4f(0.0));
return select(0u,1u,Es.x)
|select(0u,2u,Es.y)
|select(0u,4u,Es.z)
|select(0u,8u,Es.w)
|select(0u,16u,hits1.x)
|select(0u,32u,hits1.y)
|select(0u,64u,hits1.z)
|select(0u,128u,hits1.w);
}

`;function pr(i,e,t,a,r,n="",s=!1,o=!1,l="resolveCoincident"){const c=t!==!0,u=`
if(!Bq(dY,ray,dM,sourceInstance,triangleIndex)){continue;}
if(eS==0){
let earlier=gd(sourceInstance,triangleIndex,bk,bQ);
if(oi&&dY>=nearest&&(${l} ||!earlier)){
Ei= ${l};
continue;
}
Ei= ${l} &&oi&&nearest<=dY+rayRoundoff(ray.o,dY);
nearest=dY;
bk=sourceInstance;bQ=triangleIndex;
eX=nearest;
if(${l}){eX=min(fm,nearest+rayRoundoff(ray.o,nearest));}
}else{

if(dY<nearest){
nearest=dY;
eX=min(fm,nearest+rayRoundoff(ray.o,nearest));
}

if(dY>vc){continue;}
let Dp=hashedCounter;
hashedCounter=yA;
let material=iY(
i32(ad(bitcast<i32>(ph.z)).x),index,candidateBarycentric${o?", triangleIndex":""}
);
hashedCounter=Dp;
let catcher=materialsBuffer[material].matType==f32(SHADOW_CATCHER);
let yO=vC(catcher,sourceInstance,triangleIndex,jg,bk,bQ);
if(oi&&!yO){continue;}
jg=catcher;
bk=sourceInstance;
bQ=triangleIndex;
}
ak=insIdx;
`,f=`
let ph=instancesBuffer[insIdx* ${Be}];
let vertexOffset=vec3i(bitcast<i32>(ph.y));
for(var k=0;k<primitiveCount;k++){
let triangleIndex=primitiveOffset+k;
${n}
if(triangleIndex==dM&&insIdx==eU){
continue;
}

let r3=bvhBuffer[triangleIndex];
let index=bitcast<vec3i>(r3.xyz)+vertexOffset;
var tri=fO(
vertexPosition(index.x),
vertexPosition(index.y),
vertexPosition(index.z)
);
var dY=0.0;
var kf:vec3f;
var candidateBarycentric:vec3f;
var uh=false;

${e?f_(t):uh()}
if(dY>0.0&&dY<=eX){
${c?t===!1?u:`if(!(${t})){ ${u} }`:""}
FI=dY;
hitBarycentric=candidateBarycentric;
hitNormal=kf;
hitPosition=o+dY*d;
bD=uh;
oi=true;
${i}
}
}
`;return`
var d=ray.d;
var o=ray.o;
${s?"let worldInvD = traversalInverse(ray.d);":""}
var bD=false;
var oi=false;
var hitPosition:vec3f;
var hitNormal:vec3f;
var hitBarycentric:vec3f;
var FI=0.0;
${c?`
let fm=eX;
var nearest=fm;
var ak=-1;
var vc=fm;
var Ei=false;
let zh=hashedCounter;
var yA=zh;
var bk=-1;
var bQ=-1;
var jg=false;
for(var eS=0;eS<2;eS++){
nearest=fm;
eX=fm;
oi=false;
`:""}
o=ray.o;
d=ray.d;
var kQ=-1;
${s?"var invD = worldInvD;":"var invD = traversalInverse(d);"}

if(bU(o,bvhBuffer[0].xyz,bvhBuffer[1].xyz,invD,eX)>0.0){
kQ=0;
pI[0]=0;
}
while(kQ>=0){
let Bk=pI[kQ];
kQ--;
o=ray.o;
d=ray.d;
invD=traversalInverse(d);

let tlasR1=bvhBuffer[Bk];
let fD=bitcast<i32>(tlasR1.w);
if(fD>=0){
let left=Bk+2;
let right=fD;
let d0=bU(o,bvhBuffer[left].xyz,bvhBuffer[left+1].xyz,invD,eX);
let d1=bU(o,bvhBuffer[right].xyz,bvhBuffer[right+1].xyz,invD,eX);

if(d0>d1){
if(d0>0.0){kQ++;pI[kQ]=left;}
if(d1>0.0){kQ++;pI[kQ]=right;}
}
else{
if(d1>0.0){kQ++;pI[kQ]=right;}
if(d0>0.0){kQ++;pI[kQ]=left;}
}
}
else{
let xf=-fD;

for(
var qf=xf-1;
qf>=0;
qf--
){
let lP=bvhBuffer[Bk+2+qf];
let insIdx=bitcast<i32>(lP.x);

let sourceInstance=bitcast<i32>(lP.z);
${s?`      
let box=bitcast<i32>(lP.w);
if(bU(ray.o,bvhBuffer[box].xyz,bvhBuffer[box+1].xyz,worldInvD,eX)<=0.0){
continue;
}
`:""}      let Fq=bitcast<i32>(lP.y);
let ph=instancesBuffer[insIdx* ${Be}];
let w2l=mat4x4<f32>(
instancesBuffer[insIdx* ${Be} +1],
instancesBuffer[insIdx* ${Be} +2],
instancesBuffer[insIdx* ${Be} +3],
instancesBuffer[insIdx* ${Be} +4]
);
o=(w2l*vec4f(ray.o,1.0)).xyz;
d=(w2l*vec4f(ray.d,0.0)).xyz;
invD=traversalInverse(d);
eu=maxDimension(abs(d));
he=qd(d,eu);

let gE=bitcast<u32>(ph.x);
let hM=gE>>30u;
let blasOffset=i32(gE&0x3fffffffu);
let bufferOff=rtUniform.blasOffset;

${(a&8)!==0?`
if(hM==3u){

var uk=-1;
var ze=0u;
var nR=0u;

var eO=0x80000000u;
let DZ=select(0u,4u,d.x<0.0)
|select(0u,2u,d.y<0.0)
|select(0u,1u,d.z<0.0);
let vV=7u-DZ;

while(ze<4096u){
ze++;

let internalMask=eO&0xffu;
let vO=
mK(eO>>24u)+24u;
eO&=~(1u<<vO);
if((eO&0xff000000u)!=0u){
uk++;

Ag[uk]=vec2u(nR,eO);
}

let slot=(vO-24u)^vV;
let rt=(1u<<slot)-1u;
let relativeIndex=countOneBits(internalMask&rt);
let Aa=nR+relativeIndex;
let node=blasOffset+i32(Aa*5u);
let lk=bvhBuffer[node+bufferOff];
let Ds=sN(
node,bufferOff,lk,o,invD,eX
);

eO=0u;
if(Ds!=0u){
let compressed1=bvhBuffer[node+bufferOff+1];
let yI=bitcast<u32>(lk.w)>>24u;
var Cg=0u;
var mp=Ds;
while(mp!=0u){
let yp=mK(mp);
mp&=~(1u<<yp);
let AG=select(
bitcast<u32>(compressed1.z),
bitcast<u32>(compressed1.w),
yp>=4u
);
let BJ=
(AG>>((yp&3u)*8u))&0xffu;
let lm=BJ&0x1fu;
let Fp=select(
lm,
lm^vV,
lm>=24u
);
let EI=(BJ>>5u)&0x7u;
Cg|=EI<<Fp;
}

nR=bitcast<u32>(compressed1.x);
eO=(Cg&0xff000000u)|yI;
let tp=bitcast<u32>(compressed1.y);
var tq=Cg&0x00ffffffu;
while(tq!=0u){
let sg=su(tq);
tq&=~(1u<<sg);
let primitiveCount=1;
let primitiveOffset=bufferOff+blasOffset
+i32(tp+sg);
${f}
}
}

if((eO&0xff000000u)!=0u){continue;}
if(uk>=0){
let wd=Ag[uk];
nR=wd.x;
eO=wd.y;
uk--;
}
else{break;}
}
}
`:""}

var ew=-1;
if(hM!=3u){
ew=0;

hn[0]=Fq;
}

while(ew>=0){

let node=hn[ew];
ew--;
var primitiveCount=0;
var primitiveOffset=0;

${(a&4)!==0?`
if(hM==2u){
let i=node+bufferOff;
let FB=bvhBuffer[i];
let gpu1=bvhBuffer[i+1];
let FC=bvhBuffer[i+2];
let FD=bvhBuffer[i+3];
primitiveCount=i32(bitcast<u32>(FC.w));
if(primitiveCount>0){
primitiveOffset=bufferOff+blasOffset
+i32(bitcast<u32>(FD.w));
}
else{
let left=blasOffset+i32(bitcast<u32>(FB.w)*4u);
let right=blasOffset+i32(bitcast<u32>(gpu1.w)*4u);
let sQ=bU(
o,FB.xyz,gpu1.xyz,invD,eX
);
let rw=bU(
o,FC.xyz,FD.xyz,invD,eX
);
if(sQ>rw){
if(sQ>0.0){
ew++;hn[ew]=left;
}
if(rw>0.0){
ew++;hn[ew]=right;
}
}
else{
if(rw>0.0){
ew++;hn[ew]=right;
}
if(sQ>0.0){
ew++;hn[ew]=left;
}
}
}
}
`:""}
${(a&2)!==0?`
if(hM==1u){
let ju=bitcast<u32>(node);
if((ju&0x80000000u)!=0u){
primitiveCount=i32((ju>>23u)&0xffu);
primitiveOffset=bufferOff+blasOffset
+i32(ju&0x007fffffu);
}
else{
let i=node+bufferOff;
let wide0=bvhBuffer[i];
let wide1=bvhBuffer[i+1];
let wide2=bvhBuffer[i+2];
let wide3=bvhBuffer[i+3];
let nodeMin=wide0.xyz;
let eF=vec3f(wide0.w,wide1.x,wide1.y);
let pM=array<u32,4>(
bitcast<u32>(wide1.z),bitcast<u32>(wide1.w),
bitcast<u32>(wide2.x),bitcast<u32>(wide2.y)
);

let negative=invD<vec3f(0.0);
let Ev=unpack4x8unorm(bitcast<u32>(select(wide2.z,wide3.y,negative.x)));
let Gj=unpack4x8unorm(bitcast<u32>(select(wide3.y,wide2.z,negative.x)));
let Ew=unpack4x8unorm(bitcast<u32>(select(wide2.w,wide3.z,negative.y)));
let Gk=unpack4x8unorm(bitcast<u32>(select(wide3.z,wide2.w,negative.y)));
let Ex=unpack4x8unorm(bitcast<u32>(select(wide3.x,wide3.w,negative.z)));
let Gl=unpack4x8unorm(bitcast<u32>(select(wide3.w,wide3.x,negative.z)));
let padding=fK(invD,o);
let qB=max(
max(
(nodeMin.x+Ev*eF.x-o.x)*invD.x-vec4f(padding.x),
(nodeMin.y+Ew*eF.y-o.y)*invD.y-vec4f(padding.y)
),
(nodeMin.z+Ex*eF.z-o.z)*invD.z-vec4f(padding.z)
);
let yW=min(
min(
(nodeMin.x+Gj*eF.x-o.x)*invD.x+vec4f(padding.x),
(nodeMin.y+Gk*eF.y-o.y)*invD.y+vec4f(padding.y)
),
(nodeMin.z+Gl*eF.z-o.z)*invD.z+vec4f(padding.z)
);
var distance=select(yW,qB,qB>vec4f(0.0));
distance=select(
distance,
vec4f(-1.0),
qB>min(yW,vec4f(eX))
);
var fP=array<f32,4>(
distance.x,
distance.y,
distance.z,
distance.w
);

for(var order=0;order<4;order++){
var eB=-1.0;
var eM=-1;
for(var child=0;child<4;child++){
if(
pM[child]!=0u&&
fP[child]>eB
){
eB=fP[child];
eM=child;
}
}
if(eM>=0&&eB>0.0){
let rJ=pM[eM];
var lE=bitcast<i32>(rJ);
if((rJ&0x80000000u)==0u){
lE+=blasOffset;
}
ew++;
hn[ew]=lE;
fP[eM]=-1.0;
}
}
}
}
`:""}
${(a&1)!==0?`
if(hM==0u){
let i=node+bufferOff;
let r1=bvhBuffer[i];
let bb=bitcast<i32>(r1.w);

if(bb>=0){
let left=node+2;
let right=bb+blasOffset;
let d0=bU(
o,
bvhBuffer[left+bufferOff].xyz,
bvhBuffer[left+1+bufferOff].xyz,
invD,
eX
);
let d1=bU(
o,
bvhBuffer[right+bufferOff].xyz,
bvhBuffer[right+1+bufferOff].xyz,
invD,
eX
);

if(d0>d1){
if(d0>0.0){
ew++;hn[ew]=left;

}
if(d1>0.0){
ew++;hn[ew]=right;

}
}
else{
if(d1>0.0){
ew++;hn[ew]=right;

}
if(d0>0.0){
ew++;hn[ew]=left;

}
}
}
else{
primitiveCount=-bb;
primitiveOffset=i+2;
}
}
`:""}
if(primitiveCount>0){
${f}
}
}
}
}
}
${c?`
if(eS==1){hashedCounter=yA;break;}
if(!Ei){break;}
vc=eX;
yA=hashedCounter;
hashedCounter=zh;
}
`:""}

`}function d_(i,e,t,a){return`
fn vE(ray:Ray,si:ptr<function,SurfaceInteraction>,bounces:i32,doubleSided:bool,iF:bool,resolveCoincident:bool,mode:i32,maximum:f32,dM:i32,eU:i32)->bool{
if(mode==0){(*si).hit=false;}
if(rtUniform.isEmpty>0){return false;}
let kI=min(max(maximum,0.0),RAY_MAX_DISTANCE);
var eX=select(RAY_MAX_DISTANCE,kI,mode==1);
var eu:i32;var he:vec3f;
var fS:vec3i;var kZ:fO;
${pr(`
if(mode==1){
if(!HAS_ALPHA||ll(i32(ad(bitcast<i32>(ph.z)).x),index,hitBarycentric,hitPosition,hitNormal,triangleIndex,insIdx)){return true;}
eX=kI;
}else{
(*si).rayT=FI;(*si).sourceOrder=sourceInstance;
(*si).triangleIndex=triangleIndex;kZ=tri;fS=index;
}
`,i,"mode == 1",1,e,"",t,a)}
if(oi&&mode==0){
ji(si,kZ,hitBarycentric,fS,bD,ak,hitNormal,hitPosition,-1);
}
return false;
}
`}function p_({perInstanceBounds:i=!1,compactVertices:e=!1,hasDisplacement:t,hasAnisotropyDirections:a=!0,hasCoatNormals:r=!1,blasLayoutMask:n=1,materialHooks:s={},closestName:o="intersectScene",shadowName:l="intersectSceneShadow",bevelName:c="intersectSceneBevel",closestHitHook:u=""}){return`
fn ${o}(ray:Ray,si:ptr<function,SurfaceInteraction>,bounces:i32,doubleSided:bool,iF:bool,resolveCoincident:bool){

(*si).hit=false;

if(rtUniform.isEmpty>0){
return;
}

var eX=RAY_MAX_DISTANCE;
var eu:i32;
var he:vec3f;

var fS:vec3i;
var kZ:fO;
var dM:i32=(*si).triangleIndex;
let eU=(*si).instanceIndex;

${pr(`
(*si).rayT=FI;(*si).sourceOrder=sourceInstance;
(*si).triangleIndex=triangleIndex;
kZ=tri;
fS=index;
`,t,!1,n,a,"",i,e)}

${u}  if(oi){
ji(
si,
kZ,
hitBarycentric,
fS,
bD,
ak,
hitNormal,
hitPosition,
-1
);
}
}

fn ${c}(ray:Ray,si:ptr<function,SurfaceInteraction>,instanceIndex:i32,maxDistance:f32){
(*si).hit=false;

if(rtUniform.isEmpty>0){
return;
}

let bounces=0;
let doubleSided=true;
let iF=false;
var eX=maxDistance;
var eu:i32;
var he:vec3f;
var fS:vec3i;
var kZ:fO;
var dM:i32=-1;
let eU=instanceIndex;

${pr(`
(*si).rayT=FI;(*si).sourceOrder=sourceInstance;
(*si).triangleIndex=triangleIndex;
kZ=tri;
fS=index;
`,t,!1,n,a,`
if(insIdx!=instanceIndex){
continue;
}
`,i,e,"false")}

if(oi){
(*si).instanceIndex=ak;
(*si).normal=hitNormal;
(*si).position=hitPosition;
(*si).materialIndex=i32(ad(bitcast<i32>(instancesBuffer[ak* ${Be}].z)).x);
iA(
si,
kZ,
hitBarycentric,
fS,
bD,
-1
);

let l2w=mat4x4<f32>(
instancesBuffer[ak* ${Be} +5],
instancesBuffer[ak* ${Be} +6],
instancesBuffer[ak* ${Be} +7],
instancesBuffer[ak* ${Be} +8]
);
let w2l=mat4x4<f32>(
instancesBuffer[ak* ${Be} +1],
instancesBuffer[ak* ${Be} +2],
instancesBuffer[ak* ${Be} +3],
instancesBuffer[ak* ${Be} +4]
);
let aD=transpose(mat3x3<f32>(
w2l[0].xyz,
w2l[1].xyz,
w2l[2].xyz
));
(*si).faceNormal=normalize(aD*hitNormal);
(*si).vertexNormal=normalize(aD*(*si).vertexNormal);
(*si).normal=normalize(aD*(*si).normal);
${r?"  (*si).coatNormal=normalize(aD*(*si).coatNormal);":""}
if(USE_TANGENT&&dot((*si).tangent,(*si).tangent)>0.0){
(*si).tangent=normalize((l2w*vec4f((*si).tangent,0.0)).xyz);
}
${a?`
(*si).directionTangent=(l2w*vec4f((*si).directionTangent,0.0)).xyz;
(*si).directionBitangent=(l2w*vec4f((*si).directionBitangent,0.0)).xyz;
(*si).geometryTangent=(l2w*vec4f((*si).geometryTangent,0.0)).xyz;
(*si).geometryBitangent=(l2w*vec4f((*si).geometryBitangent,0.0)).xyz;
`:""}
(*si).shadowOffset=(l2w*vec4f((*si).shadowOffset,0.0)).xyz;
(*si).position=(l2w*vec4((*si).position,1.0)).xyz;
}
}

fn ${l}(ray:Ray,lightDistance:f32,lI:i32,lH:i32)->bool{
if(rtUniform.isEmpty>0){
return false;
}

let doubleSided=true;
let kI=min(max(lightDistance,0.0),RAY_MAX_DISTANCE);
var eX=kI;
var eu:i32;
var he:vec3f;

let bounces=1;
var iF=false;
var dM:i32=lI;
let eU=lH;

${pr(`
var la=true;

if(la){
if(HAS_ALPHA){
let materialIndex=i32(ad(bitcast<i32>(ph.z)).x);
if(!ll(
materialIndex,
index,
hitBarycentric,
hitPosition,
hitNormal${e?", triangleIndex":""}${s.graph?.opacity?", insIdx":""}
)){

eX=kI;
la=false;
}
}
}
if(la){
return true;
}
`,t,!0,n,a,"",i,e)}

return false;
}

`}function m_({perInstanceBounds:i=!1,compactVertices:e=!1,hasDisplacement:t,hasAnisotropyDirections:a=!0,hasCoatNormals:r=!1,blasLayoutMask:n=1,sceneIntersections:s="",materialHooks:o={},queryPoints:l=!1}){return`
var<private>pI:array<i32,TLAS_STACK_SIZE>;
var<private>hn:array<i32,BLAS_STACK_SIZE>;
${(n&8)!==0?"var<private>Ag:array<vec2u,BLAS_STACK_SIZE>;":""}

${t?c_:""}
${(n&8)!==0?h_:""}

struct fO{
p0:vec3f,
p1:vec3f,
p2:vec3f,
};

fn iE(rad:f32,pos:vec3f,r:Ray)->f32{
let op:vec3f=pos-r.o;
let eps:f32=0.001;
let b:f32=dot(op,r.d);
var det:f32=b*b-dot(op,op)+rad*rad;
if(det<0.0){
return INF;
}

det=sqrt(det);
let t1:f32=b-det;
if(t1>eps){
return t1;
}

let t2:f32=b+det;
if(t2>eps){
return t2;
}

return INF;
}

fn rm(pos:vec3f,u:vec3f,v:vec3f,n:vec3f,r:Ray)->f32{
let dt:f32=dot(r.d,n);
let t:f32=(dot(n,pos)-dot(n,r.o))/dt;

if(t>EPS){
let p:vec3f=r.o+r.d*t;
let vi:vec3f=p-pos;
let a1:f32=dot(u/dot(u,u),vi);
if(a1>=0.0&&a1<=1.0){
let a2:f32=dot(v/dot(v,v),vi);
if(a2>=0.0&&a2<=1.0){
return t;
}
}
}

return INF;
}

fn sphereSolidAnglePdf(origin:vec3f,center:vec3f,radius:f32)->f32{
let aj=distance(origin,center);
if(aj<=radius){return INV4PI;}
let sinThetaMaxSquared=min(1.0,radius*radius/(aj*aj));
let cosThetaMax=sqrt(max(0.0,1.0-sinThetaMaxSquared));

let oneMinusCosThetaMax=sinThetaMaxSquared/(1.0+cosThetaMax);
return 1.0/max(TWOPI*oneMinusCosThetaMax,1e-8);
}

fn qg(r:Ray,light:Light,lightSample:ptr<function,LightSampleRec>)->f32{

var d:f32=INF;
(*lightSample).direction=r.d;
(*lightSample).normal=-r.d;
(*lightSample).dist=INF;
(*lightSample).pdf=0.0;
(*lightSample).emission=vec3f(0.0);
(*lightSample).isDelta=false;
var u=light.u;
var v=light.v;
var bP=i32(light.litType);

if(HAS_SCENE_RECT_LIGHT&&bP==RECT_LIGHT){

var pos=light.position-u*0.5-v*0.5;
var normal=normalize(cross(u,v));
if(dot(normal,r.d)>0.0){ 
return INF;
}

d=rm(pos,u,v,normal,r);
if(d<0.0){
d=INF;
}
else{
var cL:f32=dot(-r.d,normal);
let spread=light.radiusOrSpread;
if(cL>=cos(spread*PI/2.0)){
(*lightSample).direction=r.d;
(*lightSample).normal=normal;
(*lightSample).dist=d;
(*lightSample).pdf=(d*d)/(light.area*cL);
(*lightSample).emission=light.emission;
(*lightSample).isDelta=false;
}
else{
d=INF;
}
}
}

else if(HAS_SCENE_DISK_LIGHT&&bP==DISK_LIGHT){
let normal=normalize(cross(u,v));
if(dot(normal,r.d)>=0.0){return INF;}
d=dot(light.position-r.o,normal)/dot(normal,r.d);
let hit=r.o+r.d*d-light.position;let radius=max(length(u),1e-8);
if(d<=EPS||dot(hit,hit)>radius*radius){return INF;}
let cosine=dot(-r.d,normal);(*lightSample).direction=r.d;(*lightSample).normal=normal;(*lightSample).dist=d;
(*lightSample).pdf=d*d/max(light.area*cosine,1e-8);(*lightSample).emission=light.emission;
}

else if(HAS_SCENE_CYLINDER_LIGHT&&bP==CYLINDER_LIGHT){
let axis=normalize(u);let DL=.5*length(u);let oc=r.o-light.position;
let rd=r.d-axis*dot(r.d,axis);let od=oc-axis*dot(oc,axis);
let a=dot(rd,rd);let b=dot(od,rd);let c=dot(od,od)-light.radiusOrSpread*light.radiusOrSpread;
let aO=b*b-a*c;if(a<=1e-12||aO<0.0){return INF;}
let root=sqrt(aO);let near=(-b-root)/a;let far=(-b+root)/a;d=select(far,near,near>EPS);
let CD=dot(oc+r.d*d,axis);if(d<=EPS||abs(CD)>DL){return INF;}
let hit=r.o+r.d*d;let normal=normalize(hit-light.position-axis*CD);let cosine=dot(-r.d,normal);
if(cosine<=0.0){return INF;}(*lightSample).direction=r.d;(*lightSample).normal=normal;(*lightSample).dist=d;
(*lightSample).pdf=d*d/max(light.area*cosine,1e-8);(*lightSample).emission=light.emission;
}

else if(HAS_SCENE_SPHERE_LIGHT&&bP==SPHERE_LIGHT){
if(light.radiusOrSpread<=0.0){
let mB=light.position-r.o;
let projection=dot(mB,r.d);
let aZ=mB-projection*r.d;
if(projection<=EPS||dot(aZ,aZ)>1e-8){
return INF;
}
d=projection;
(*lightSample).direction=r.d;
(*lightSample).normal=-r.d;
(*lightSample).dist=d;
(*lightSample).pdf=1.0;
(*lightSample).isDelta=true;
}
else{
d=iE(light.radiusOrSpread,light.position,r);
(*lightSample).isDelta=false;
if(d>0.0&&d!=INF){
(*lightSample).direction=r.d;
(*lightSample).dist=d;
(*lightSample).normal=normalize(
r.o+r.d*d-light.position
);
(*lightSample).pdf=sphereSolidAnglePdf(
r.o,
light.position,
light.radiusOrSpread
);
}
}
if(d<0.0){
d=INF;
}
else{
(*lightSample).direction=r.d;
(*lightSample).dist=d;
(*lightSample).emission=select(
light.emission,
light.emission/max(d*d,1e-8),
light.radiusOrSpread<=0.0
);
}
}

else if(HAS_SCENE_SPOT_LIGHT&&bP==SPOT_LIGHT){
if(light.radiusOrSpread<=0.0){
let mB=light.position-r.o;
let projection=dot(mB,r.d);
let aZ=mB-projection*r.d;
if(projection<=EPS||dot(aZ,aZ)>1e-8){
return INF;
}
d=projection;
(*lightSample).direction=r.d;
(*lightSample).normal=-r.d;
(*lightSample).dist=d;
(*lightSample).pdf=1.0;
(*lightSample).isDelta=true;
}
else{
d=iE(light.radiusOrSpread,light.position,r);
(*lightSample).isDelta=false;
}
if(d!=INF){
let FG=r.o+d*r.d;
let qk=evaluateSpotEmissionMultiplier(light,normalize(r.o-FG));
if(qk<=0.0){return INF;}
if(light.radiusOrSpread>0.0){
(*lightSample).direction=r.d;
(*lightSample).dist=d;
(*lightSample).normal=normalize(
r.o+r.d*d-light.position
);
(*lightSample).pdf=sphereSolidAnglePdf(r.o,light.position,light.radiusOrSpread);
}
(*lightSample).emission=light.emission*qk*select(
1.0,
1.0/max(d*d,1e-8),
light.radiusOrSpread<=0.0
);
}
}

else if(bP!=RECT_LIGHT&&bP!=SPHERE_LIGHT&&bP!=SPOT_LIGHT){

d=INF;
}

return d;
}

fn fZ(m0:vec3i,m1:vec3i,m2:vec3i,bary:vec3f)->i32{
let m00=ad(m0.x);
let m01=ad(m0.y);
let m02=ad(m0.z);
let m10=ad(m1.x);
let m11=ad(m1.y);
let m12=ad(m1.z);
let m20=ad(m2.x);
let m21=ad(m2.y);
let m22=ad(m2.z);
var w00=m00.y*bary.x;
var w01=m01.y*bary.x;
var w02=m02.y*bary.x;
var w10=m10.y*bary.y;
var w11=m11.y*bary.y;
var w12=m12.y*bary.y;
var w20=m20.y*bary.z;
var w21=m21.y*bary.z;
var w22=m22.y*bary.z;

var wTotal=w00+w01+w02+w10+w11+w12+w20+w21+w22;

w00=w00/wTotal;
w01=w01/wTotal+w00;
w02=w02/wTotal+w01;
w10=w10/wTotal+w02;
w11=w11/wTotal+w10;
w12=w12/wTotal+w11;
w20=w20/wTotal+w12;
w21=w21/wTotal+w20;
w22=w22/wTotal+w21;

let rand=cC(0u);
var rn:f32;
if(rand<w00){
rn=m00.x;
}else if(rand<w01){
rn=m01.x;
}else if(rand<w02){
rn=m02.x;
}else if(rand<w10){
rn=m10.x;
}else if(rand<w11){
rn=m11.x;
}else if(rand<w12){
rn=m12.x;
}else if(rand<w20){
rn=m20.x;
}else if(rand<w21){
rn=m21.x;
}else{
rn=m22.x;
}
return i32(rn);
}

${s_}
fn iY(
mL:i32,
index:vec3i,
bary:vec3f${e?", record: i32":""}
)->i32{
${e?"return sh(mL,record);":`
let m0=vec3i(attrBuffers[index.x*ATTR_STRIDE+MATERIALINDEX_OFF]${a?".xyz":""});
let m1=vec3i(attrBuffers[index.y*ATTR_STRIDE+MATERIALINDEX_OFF]${a?".xyz":""});
let m2=vec3i(attrBuffers[index.z*ATTR_STRIDE+MATERIALINDEX_OFF]${a?".xyz":""});
if(m0.x>0||m1.x>0||m2.x>0){
return fZ(m0,m1,m2,bary);
}
return mL;
`}
}

${a?`
fn fe(normal:vec3f,dp1:vec3f,dp2:vec3f,duv1:vec2f,sA:vec2f,input:vec4f)->mat2x3f{
let determinant=duv1.x*sA.y-duv1.y*sA.x;
var t=input.xyz;
var b=vec3f(0.0);

var sign=select(input.w,0.0,abs(input.w)>1.5);
if(abs(determinant)>1e-12){
let dt=(dp1*sA.y-dp2*duv1.y)/determinant;
let db=(dp2*duv1.x-dp1*sA.x)/determinant;
if(dot(t,t)<1e-8){t=dt;}
if(sign==0.0){sign=select(1.0,-1.0,dot(cross(normal,dt),db)<0.0);}
}
t-=normal*dot(normal,t);
if(dot(t,t)<1e-8){
let jH=select(-1.0,1.0,normal.z>=0.0);
let factor=-1.0/(jH+normal.z);
let xy=normal.x*normal.y*factor;
t=vec3f(1.0+jH*normal.x*normal.x*factor,jH*xy,-jH*normal.x);
b=vec3f(xy,jH+normal.y*normal.y*factor,-normal.y);
}
else{t=normalize(t);b=normalize(cross(normal,t));}
return mat2x3f(t,b*select(1.0,-1.0,sign<0.0));
}

`:""}
fn iA(
si:ptr<function,SurfaceInteraction>,
tri:fO,
bary:vec3f,
index:vec3i,
bD:bool,
gk:i32
){
(*si).hit=true;

let material=materialsBuffer[(*si).materialIndex];
let uvProjection=i32(material.uvProjection);

let i0=index.x;
let i1=index.y;
let i2=index.z;
(*si).vertexColor=vec3f(1.0);
if(USE_VERTEX_COLOR){
(*si).vertexColor=bary.x*vertexColor(i0)
+bary.y*vertexColor(i1)
+bary.z*vertexColor(i2);
}
let tH=uvProjection== ${Jt.spherical};

var normal:vec3f=(*si).normal;
var hX:vec3f;
var n0=vec3f(0.0);
var n1=vec3f(0.0);
var n2=vec3f(0.0);

if(!bD||tH){
n0=vertexNormal(i0);
n1=vertexNormal(i1);
n2=vertexNormal(i2);
hX=normalize(bary.x*n0+bary.y*n1+bary.z*n2);
if(!bD){
normal=hX;
}
}

var uv:vec2f;
var uv0:vec2f;
var uv1:vec2f;
var uv2:vec2f;
var cS=vec2f(0.0);
if(USE_UV){
uv0=vertexUv(i0);
uv1=vertexUv(i1);
uv2=vertexUv(i2);
uv=bary.x*uv0+bary.y*uv1+bary.z*uv2;
if(USE_UV1){
let secondaryUv0=vertexUv1(i0);
let secondaryUv1=vertexUv1(i1);
let secondaryUv2=vertexUv1(i2);
cS=bary.x*secondaryUv0
+bary.y*secondaryUv1
+bary.z*secondaryUv2;
}
}

if(USE_TANGENT){
let t0=hb(i0).xyz;
let t1=hb(i1).xyz;
let t2=hb(i2).xyz;
(*si).tangent=normalize(bary.x*t0+bary.y*t1+bary.z*t2);
}

if(gk>=0){
(*si).materialIndex=gk;
}
else{
(*si).materialIndex=iY(
(*si).materialIndex,
index,
bary${e?", (*si).triangleIndex":""}
);
}

if(uvProjection>0){

uv=hA(uvProjection,(*si).position,select(normal,hX,tH));
cS=uv;
}

uv=uv*material.uvScale;
cS=cS*material.uvScale;

if(uvProjection== ${Jt.triplanar}){
uv=fract(uv);
}

${a?`
${r?"  (*si).coatNormal=normal;":""}
let directionMaterial=materialsBuffer[(*si).materialIndex];
if(${o.graph?`directionMaterial._padding1 ${o.graph.interpreter?"!=":">"} 0.0|| `:""}directionMaterial.anisotropyMapIndex>=0.0${o.materialXNormals?" || fract(directionMaterial.normalMapIndex) > 0.25":""} ||directionMaterial.specularAnisotropyRotation!=0.0||directionMaterial.coatAnisotropyRotation!=0.0${r?" || directionMaterial.coatWeight > 0.0":""}){
let dp1=tri.p0-tri.p2;
let dp2=tri.p1-tri.p2;
var aQ=vec4f(0.0);
if(USE_TANGENT){
aQ=bary.x*hb(i0)
+bary.y*hb(i1)
+bary.z*hb(i2);
}
let fA=fe(normal,dp1,dp2,uv0-uv2,uv1-uv2,aQ);
(*si).geometryTangent=fA[0];
(*si).geometryBitangent=fA[1];
var gQ=fA;
if(USE_UV1&&directionMaterial.anisotropyMapIndex>=0.0&&mapInfo[i32(directionMaterial.anisotropyMapIndex)+NUM_MAPS*2].x>0.5){
let a=vertexUv1(i0);
let b=vertexUv1(i1);
let c=vertexUv1(i2);
gQ=fe(normal,dp1,dp2,a-c,b-c,select(aQ,vec4f(0.0),aQ.w==0.0));
}
(*si).directionTangent=gQ[0];
(*si).directionBitangent=gQ[1];
${r?`
if(USE_COAT_NORMAL_MAPS&&directionMaterial.coatNormalMapIndex>=0.0){
let mX=i32(directionMaterial.coatNormalMapIndex);
var pN=fA;
if(USE_UV1&&mapInfo[mX+NUM_MAPS*2].x>0.5){
let a=vertexUv1(i0);
let b=vertexUv1(i1);
let c=vertexUv1(i2);
pN=fe(normal,dp1,dp2,a-c,b-c,
select(aQ,vec4f(0.0),aQ.w==0.0));
}

let decoded=sampleMap(mX,getMapUvSet(mX,uv,
select(cS,uv,uvProjection>0))).rgb*2.0-1.0;
let mapped=pN[0]*decoded.x*directionMaterial.coatNormalScale.x
+pN[1]*decoded.y*directionMaterial.coatNormalScale.y+normal*decoded.z;
if(dot(mapped,mapped)>1e-12){(*si).coatNormal=normalize(mapped);}
}
`:""}
}

`:""}
(*si).normal=normal;
(*si).vertexNormal=normal;
(*si).shadowOffset=vec3f(0.0);
if(!bD){

let geometricNormal=normalize(cross(tri.p1-tri.p0,tri.p2-tri.p0));
let my=bary.x*n0+bary.y*n1+bary.z*n2;
let a=dot(n2-n0,tri.p0-tri.p2);
let b=dot(n2-n1,tri.p1-tri.p2);
let c=dot(n1-n0,tri.p1-tri.p0);
var h=a*bary.x*(bary.x-1.0)
+(a+b+c)*bary.x*bary.y
+b*bary.y*(bary.y-1.0);
if(dot(my,geometricNormal)>0.0){
var h0=max(max(dot(tri.p1-tri.p0,n0),dot(tri.p2-tri.p0,n0)),0.0);
var h1=max(max(dot(tri.p0-tri.p1,n1),dot(tri.p2-tri.p1,n1)),0.0);
var h2=max(max(dot(tri.p0-tri.p2,n2),dot(tri.p1-tri.p2,n2)),0.0);
h0=max(dot(tri.p0-(*si).position,n0)+h0,0.0);
h1=max(dot(tri.p1-(*si).position,n1)+h1,0.0);
h2=max(dot(tri.p2-(*si).position,n2)+h2,0.0);
h=max(min(min(h0,h1),h2),h*0.5);
}
else{
var h0=max(max(dot(tri.p0-tri.p1,n0),dot(tri.p0-tri.p2,n0)),0.0);
var h1=max(max(dot(tri.p1-tri.p0,n1),dot(tri.p1-tri.p2,n1)),0.0);
var h2=max(max(dot(tri.p2-tri.p0,n2),dot(tri.p2-tri.p1,n2)),0.0);
h0=max(dot((*si).position-tri.p0,n0)+h0,0.0);
h1=max(dot((*si).position-tri.p1,n1)+h1,0.0);
h2=max(dot((*si).position-tri.p2,n2)+h2,0.0);
h=min(-min(min(h0,h1),h2),h*0.5);
}
(*si).shadowOffset=my*h;
}
(*si).uv=uv;
(*si).uv1=cS;
if(USE_NORMAL_MAPS){
let dp1=tri.p0-tri.p2;
let dp2=tri.p1-tri.p2;
let duv1=uv0-uv2;
let sA=uv1-uv2;
(*si).normal=sG(
(*si).materialIndex,uv,normal,dp1,dp2,duv1,sA
);
}
}

struct fa{
t:f32,
barycentric:vec3f,
};

fn gG(o:vec3f,d:vec3f,tri:fO,eu:i32,he:vec3f,eX:f32)->fa{
var ti:fa;

var p0t=tri.p0-o;
var p1t=tri.p1-o;
var p2t=tri.p2-o;

if(eu==0){
p0t=p0t.yzx;
p1t=p1t.yzx;
p2t=p2t.yzx;
}else if(eu==1){
p0t=p0t.zxy;
p1t=p1t.zxy;
p2t=p2t.zxy;
}

p0t=vec3f(p0t.xy+he.xy*p0t.z,p0t.z);
p1t=vec3f(p1t.xy+he.xy*p1t.z,p1t.z);
p2t=vec3f(p2t.xy+he.xy*p2t.z,p2t.z);

var e=vec3f(
p1t.x*p2t.y-p1t.y*p2t.x,
p2t.x*p0t.y-p2t.y*p0t.x,
p0t.x*p1t.y-p0t.y*p1t.x
);

if(DEPTH_QUERY_MODE){

let ys=abs(vec3f(p1t.x*p2t.y,p2t.x*p0t.y,p0t.x*p1t.y))
+abs(vec3f(p1t.y*p2t.x,p2t.y*p0t.x,p0t.y*p1t.x));
e=select(e,vec3f(0.0),abs(e)<=ys*1e-6);
}

if(any(e<vec3f(0))&&any(e>vec3f(0))){
return ti;
}

let det=e.x+e.y+e.z;
if(DEPTH_QUERY_MODE&&det==0.0){return ti;}

p0t.z*=he.z;
p1t.z*=he.z;
p2t.z*=he.z;
let yl=(e.x*p0t.z+e.y*p1t.z+e.z*p2t.z);

if(abs(yl)>abs(eX*det)){
return ti;
}

let Ay=1./det;
ti.t=yl*Ay;
ti.barycentric=e*Ay;

return ti;
}

override DEPTH_QUERY_MODE:bool=false;

fn traversalInverse(d:vec3f)->vec3f{
if(!DEPTH_QUERY_MODE){return 1.0/d;}
return 1.0/select(d,select(vec3f(1e-20),vec3f(-1e-20),d<vec3f(0.0)),abs(d)<vec3f(1e-20));
}

fn fK(invD:vec3f,o:vec3f)->vec3f{
if(!DEPTH_QUERY_MODE){return vec3f(0.0);}
return abs(invD)*max(vec3f(1.0),abs(o))*1e-6;
}

fn bU(o:vec3f,Gg:vec3f,Gf:vec3f,invD:vec3f,eX:f32)->f32{
let Fk=(Gg-o)*invD;
let Fl=(Gf-o)*invD;
let padding=fK(invD,o);
let qB=min(Fk,Fl)-padding;
let yW=max(Fk,Fl)+padding;
let t0=max(qB.x,max(qB.y,qB.z));
let t1=min(yW.x,min(yW.y,yW.z));
return select(select(t1,t0,t0>0.0),-1.0,(t0>t1||t0>eX));
}

fn maxDimension(v:vec3f)->i32{
return select(select(2,1,v.y>v.z),select(2,0,v.x>v.z),v.x>v.y);
}

fn qd(d:vec3f,eu:i32)->vec3f{

if(eu==0){
return vec3f(-d.y,-d.z,1.0)/d.x;
}else if(eu==1){
return vec3f(-d.z,-d.x,1.0)/d.y;
}else{
return vec3f(-d.x,-d.y,1.0)/d.z;
}
}

fn ji(
si:ptr<function,SurfaceInteraction>,
kZ:fO,
hitBarycentric:vec3f,
fS:vec3i,
bD:bool,
ak:i32,
hitNormal:vec3f,
hitPosition:vec3f,
gk:i32
){
(*si).instanceIndex=ak;
(*si).barycentrics=hitBarycentric.xy;
(*si).normal=hitNormal;
(*si).position=hitPosition;
(*si).materialIndex=i32(ad(
bitcast<i32>(instancesBuffer[ak* ${Be}].z)
).x);

iA(
si,
kZ,
hitBarycentric,
fS,
bD,
gk
);

let l2w=mat4x4<f32>(
instancesBuffer[ak* ${Be} +5],
instancesBuffer[ak* ${Be} +6],
instancesBuffer[ak* ${Be} +7],
instancesBuffer[ak* ${Be} +8]
);
let w2l=mat4x4<f32>(
instancesBuffer[ak* ${Be} +1],
instancesBuffer[ak* ${Be} +2],
instancesBuffer[ak* ${Be} +3],
instancesBuffer[ak* ${Be} +4]
);
let aD=transpose(mat3x3<f32>(
w2l[0].xyz,
w2l[1].xyz,
w2l[2].xyz
));

(*si).faceNormal=normalize(aD*hitNormal);
(*si).vertexNormal=normalize(aD*(*si).vertexNormal);
(*si).normal=normalize(aD*(*si).normal);
${r?"  (*si).coatNormal=normalize(aD*(*si).coatNormal);":""}
if(USE_TANGENT&&dot((*si).tangent,(*si).tangent)>0.0){
(*si).tangent=normalize((l2w*vec4f((*si).tangent,0.0)).xyz);
}
${a?`
(*si).directionTangent=(l2w*vec4f((*si).directionTangent,0.0)).xyz;
(*si).directionBitangent=(l2w*vec4f((*si).directionBitangent,0.0)).xyz;
(*si).geometryTangent=(l2w*vec4f((*si).geometryTangent,0.0)).xyz;
(*si).geometryBitangent=(l2w*vec4f((*si).geometryBitangent,0.0)).xyz;
`:""}
(*si).shadowOffset=(l2w*vec4f((*si).shadowOffset,0.0)).xyz;
(*si).position=(l2w*vec4((*si).position,1.0)).xyz;
}

${ch(a,e,o)}

${l?d_(t,a,i,e)+`
`:""}${s||p_({materialHooks:o,perInstanceBounds:i,compactVertices:e,hasDisplacement:t,hasAnisotropyDirections:a,hasCoatNormals:r,blasLayoutMask:n})}`}const fh=(i="u32(rtUniform.outputSize.x)")=>`
const CAMERA_PIXEL=0u;
const CAMERA_LENS=1u;
const CAMERA_WAVELENGTH=2u;
const CAMERA_BEVEL_BASE=3u;
const LIGHT_SELECT=0u;
const LIGHT_POSITION=1u;
const BSDF_LOBE=2u;
const BSDF_DIRECTION=3u;
const MEDIUM_CHANNEL=4u;
const MEDIUM_DISTANCE=5u;
const PHASE_DIRECTION=6u;
const RUSSIAN_ROULETTE=7u;
const BOUNCE_STRIDE=64u;
const ONE_MINUS_EPS=1.0-1.0/16777216.0;

var<private>ar:vec2u;
var<private>am:u32;
var<private>samplingBounce:u32=0u;
var<private>hashedCounter:u32=0u;
fn cw(mE:u32)->u32{
var x=mE;
x^=x>>16u;x*=0x7feb352du;
x^=x>>15u;x*=0x846ca68bu;
return x^(x>>16u);
}
fn ag(a:u32,b:u32)->u32{
return cw(a^cw(b+0x9e3779b9u));
}
fn jV(mE:u32,seed:u32)->u32{
var x=mE+seed;
x^=x*0x6c50b47cu;x^=x*0xb82f1e52u;
x^=x*0xc7afe638u;x^=x*0x8d22f6e6u;
return x;
}
fn AT(x:u32,seed:u32)->u32{
return reverseBits(jV(reverseBits(x),seed));
}

fn sobolD1(mE:u32)->u32{
var r=reverseBits(mE);
${j0.map(([e,t])=>`r^=(r<< ${e}u)&0x${t.toString(16)}u;`).join(`
  `)}
return r;
}
fn Gt(index:u32,seed:u32)->vec2f{
let i=AT(index,ag(seed,0u));
let x=reverseBits(jV(i,ag(seed,1u)));
let y=AT(sobolD1(i),ag(seed,2u));
return vec2f(f32(x>>8u),f32(y>>8u))*(1.0/16777216.0);
}
fn Cj(p:vec2u)->u32{
var v=p&vec2u(255u);
v=(v|(v<<vec2u(4u)))&vec2u(0x0f0fu);
v=(v|(v<<vec2u(2u)))&vec2u(0x3333u);
v=(v|(v<<vec2u(1u)))&vec2u(0x5555u);
return v.x|(v.y<<1u);
}
${W0.map((e,t)=>`const Z_PERM_${t} = ${e}u;`).join(`
`)}
fn mI(Cq:u32)->u32{
let group=Cq>>2u;
var word=Z_PERM_5;
${[0,1,2,3,4].map(e=>`word=select(word,Z_PERM_${e},group== ${e}u);`).join(`
  `)}
return(word>>((Cq&3u)*8u))&255u;
}
fn vl(nr:u32,dim:u32,logSPP:u32)->u32{
let odd=logSPP&1u;
let wu=8u+((logSPP+1u)>>1u);
var result=0u;
for(var digit=i32(wu)-1;digit>=i32(odd);digit--){
let shift=2u*u32(digit)-odd;

var Av=0u;
if(shift<30u){Av=nr>>(shift+2u);}
let Cq=(cw(Av^(0x55555555u*dim))>>24u)%24u;
let d=(nr>>shift)&3u;
result|=((mI(Cq)>>(2u*d))&3u)<<shift;
}
if(odd!=0u){
result|=(nr&1u)^(cw((nr>>1u)^(0x55555555u*dim))&1u);
}
return result;
}

fn bf(slot:u32)->u32{
return CAMERA_BEVEL_BASE+u32(BEVEL_SAMPLES)+samplingBounce*BOUNCE_STRIDE+slot;
}
fn lightDim(candidate:u32,slot:u32)->u32{
if(candidate==0u){
if(slot==2u){return bf(8u);}
return bf(slot);
}
return bf(9u+(candidate-1u)*3u+slot);
}

var<private>iq:vec4u;
var<private>iu:u32;
var<private>gs:bool=false;
var<private>dE:bool=false;
var<private>dX:u32;
var<private>hp:u32;
var<private>fv:vec2f;
fn dR(dim:u32){

let ml=ar.x+ar.y* ${i};
let key=vec4u(dim,am,ml,rtUniform.sequenceSeed);
if(gs&&all(iq==key)&&iu==rtUniform.zSobolLogSPP){return;}
iq=key;iu=rtUniform.zSobolLogSPP;
gs=true;dE=false;
var seed=ag(ag(ml,dim),rtUniform.sequenceSeed);
var index=am;
if(SAMPLING_PATTERN==1){
var logSPP=rtUniform.zSobolLogSPP;
if(index==0u){logSPP=0u;}
else{index-=1u;}

var kH=index>>logSPP;
let mask=(1u<<logSPP)-1u;
let nr=(Cj(ar)<<logSPP)|(index&mask);
index=vl(nr,dim,logSPP);
let tile=ar>>vec2u(8u);
seed=ag(ag(dim,rtUniform.sequenceSeed),ag(tile.x,tile.y));

if(am!=0u){kH+=1u;}
seed=ag(seed,kH);
}
dX=AT(index,ag(seed,0u));
hp=seed;
let x=reverseBits(jV(dX,ag(seed,1u)));
fv.x=f32(x>>8u)*(1.0/16777216.0);
}
fn nI(dim:u32)->vec2f{
dR(dim);
if(!dE){
let y=AT(sobolD1(dX),ag(hp,2u));
fv.y=f32(y>>8u)*(1.0/16777216.0);
dE=true;
}
return fv;
}
fn sample1D(dim:u32)->f32{
if(SAMPLING_PATTERN==2){return min(rand(),ONE_MINUS_EPS);}
dR(dim);
return fv.x;
}
fn sample2D(dim:u32)->vec2f{
if(SAMPLING_PATTERN==2){
let x=sample1D(dim);let y=sample1D(dim);
return vec2f(x,y);
}
return nI(dim);
}

fn cC(slot:u32)->f32{
let dim=ag(ag(samplingBounce,slot),hashedCounter)|0x80000000u;
hashedCounter+=1u;
if(SAMPLING_PATTERN==2){return min(rand(),ONE_MINUS_EPS);}

let ml=ar.x+ar.y* ${i};
let seed=ag(ag(ml,dim),rtUniform.sequenceSeed);
let i=AT(am,ag(seed,0u));
let x=reverseBits(jV(i,ag(seed,1u)));
return f32(x>>8u)*(1.0/16777216.0);
}
`,g_=fh(),v_=`
var<private>s0:vec4u;

fn ga(p:vec2u,frame:i32){

s0=vec4u(p,u32(frame),u32(p.x)+u32(p.y));
}

fn FS(){
s0=s0*1664525u+1013904223u;
s0.x+=s0.y*s0.w;s0.y+=s0.z*s0.x;s0.z+=s0.x*s0.y;s0.w+=s0.y*s0.z;
s0=s0^(s0>>vec4(16u));
s0.x+=s0.y*s0.w;s0.y+=s0.z*s0.x;s0.z+=s0.x*s0.y;s0.w+=s0.y*s0.z;
}

fn rand()->f32{
FS();return f32(s0.x)/f32(0xffffffffu);
}

`;function hh(i,e,t,a,r=!1){const n=r?`${t}[(rtUniform.loopUnrollGuard-4u)&1u]`:t,s=Object.fromEntries(Object.keys(a).map(o=>[o,i?`${n}.${o}`:o]));return{refs:s,declarations:i?`struct ${e} { ${Object.entries(a).map(([o,l])=>`${o}: ${l},`).join(`
`)} };
var<private> ${t}: ${r?`array<${e},2>`:e};
`:"",init(o,l,c,u){return i?`${s[o]} = ${l};`:`${c?"let":"var"} ${s[o]}${u?`: ${a[o]}`:""} = ${l};`}}}function rn(i=!1){return i?"pendingSceneQuery[(rtUniform.loopUnrollGuard - 4u) & 1u]":"pendingSceneQuery"}function __(i=!1,e=!1){const t=rn(i);return`
struct PendingSceneQuery{
ray:Ray,
maximum:f32,
triangle:i32,
instance:i32,
kind:i32,
pending:bool,
occluded:bool,
contribution:vec3f,
${e?`  radianceSpecular: vec3f,
`:""}  weight:f32,
};
var<private>pendingSceneQuery: ${i?"array<PendingSceneQuery, 2>":"PendingSceneQuery"};

fn mq(ray:Ray,maximum:f32,triangle:i32,instance:i32,kind:i32){
${t}.ray=ray;
${t}.maximum=maximum;
${t}.triangle=triangle;
${t}.instance=instance;
${t}.kind=kind;
${t}.pending=true;
${e?`  ${t}.radianceSpecular=vec3f(0.0);
`:""}}
`}function dh(i=!0,e=!1,t=!1,a="",r=!1,n=!1,s=!1,o=!1,l=!1,c=!1,u=!1,f=!1){l&&=o;const d=rn(l),h={originalFace:"vec3f",ndv1:"f32",ffnormal:"vec3f",mediumSampled:"bool"};u&&(h.cacheEligible="bool"),l?(h.scattering="ScatteringWork",h.discrete="bool"):h.prepared="OpenPbrPreparedBsdf";const p=hh(o,"MaterialQueryState","materialQueryState",h,o),{originalFace:v,ndv1:m,ffnormal:y,mediumSampled:g}=p.refs,_=l?"prepared":p.refs.prepared,b=`!${_}.material.thinWalled&
(abs(${_}.material.relativeIor-1.0)<=1e-6)&
(${_}.probabilities[OPENPBR_LOBE_TRANSMISSION]>=1.0-1e-6)`,x=`rY(si,*ma, ${_},path, ${y},!${g}${o?l?", false":", resume":""})`;return p.declarations+`
struct qZ{
ray:Ray,
maxDistance:f32,
triangleIndex:i32,
contribution:vec3f,
${c?`  radianceSpecular:vec3f,
`:""}  

risTarget:f32,
lightSelectionPmf:f32,
valid:bool,
}

fn xH(
si:ptr<function,SurfaceInteraction>,
ma:OpenPbrResolvedMaterial,
path:ptr<function,Path>,
ffnormal:vec3f,
isSurface:bool,
lightSample:LightSampleRec,
f:vec3f,
${c?`  EP:vec3f,
`:""}  scatteringPdf:f32,
dK:ptr<function,qZ>
)->bool{
(*dK).valid=false;
(*dK).lightSelectionPmf=0.0;
(*dK).risTarget=0.0;
var Li=lightSample.emission;

let lightDir=lightSample.direction;${t?`
if(isSurface&&isCausticSpecular(ma)){
var connection=*path;
causticAdvance(&connection,ma,dot(ffnormal,lightDir)<0.0,true);
if(causticHitOwned(connection,lightSample.sourceType!=0u,true)){return false;}
}`:""}
let vw=-(*path).ray.d;
let lightPdf=lightSample.pdf;
let lightSelectionPmf=lightSample.selectionPmf;

${e?`var cosThetaL=dot(ffnormal,lightDir);
if(isSurface&&ma.coatNormalEnabled){cosThetaL=dot(ma.geometricNormal,lightDir);}`:"let cosThetaL = dot(ffnormal, lightDir);"}

if((lightPdf<=0.0)|(lightSelectionPmf<=0.0)|
(max(max(Li.x,Li.y),Li.z)<=0.0)){
return false;
}

if((scatteringPdf<=0.0)|(max(max(f.x,f.y),f.z)<=0.0)){
return false;
}

var ol:Ray;
var cD=(*si).position;
if(isSurface&&dot((*si).faceNormal,lightDir)*dot((*si).faceNormal,(*path).ray.d)>0.0){

cD-=lightDir*surfaceRayRoundoff((*si).position,(*path).ray.o);
}else if(isSurface){
cD=offsetSurfaceRay((*si).position,(*si).faceNormal,lightDir,(*path).ray.o);
let shadowTerminatorCutoff=0.1;
var dQ=dot((*si).normal,lightDir);
${e?"    if(ma.coatNormalEnabled){dQ=dot((*si).faceNormal,lightDir);}":""}
let geometricNormal=select(
(*si).faceNormal,
-(*si).faceNormal,
dQ<0.0
);
dQ=abs(dQ);
let jp=dot(geometricNormal,lightDir);
let sX=select(
clamp(1.0-jp/shadowTerminatorCutoff,0.0,1.0),
clamp(
2.0-(jp+dQ)/shadowTerminatorCutoff,
0.0,
1.0
),
dQ<shadowTerminatorCutoff
);
cD+=(*si).shadowOffset*sX;
}

var oZ=lightDir;
var lf=lightSample.dist-dot(cD-(*si).position,lightDir);
if(lightSample.sourceType==1u){
let Bw=
(*si).position+lightSample.direction*lightSample.dist;
let vF=offsetSurfaceRay(Bw,lightSample.normal,-lightDir,(*si).position);
let wh=vF-cD;
lf=length(wh);
oZ=normalize(wh);
}
initRay(&ol,cD,oZ);

if(isSurface&(cosThetaL<0.0)&(lightSample.sourceType==0u)){
let background=gm(ol);
Li=background.rgb*background.a;
}
if(SPECTRAL${n?" && rtUniform.dispersionWavelengths == 1":""}){
Li=sampling_spectral_rgb_filter(Li,(*si).spectralChannel);
}

let misWeight=select(
Cn(lightPdf,scatteringPdf),
1.0,
lightSample.isDelta
);
if(misWeight>0.0){
${f?`    let CQ=isSurface&&!ma.thinWalled&&
(ma.transmissionWeight>0.0||ma.subsurfaceWeight>0.0)&&dot((*si).faceNormal,lightDir)>0.0;
if(!(*si).volumeSuppressed||CQ){
Li*=volumeTransmittance(ol,lf);
}
`:""}    let mD=Li*f/lightPdf*(*path).beta;
(*dK).risTarget=max(
dot(max(mD*lightSelectionPmf,vec3f(0.0)), ${n?"select(luminance, vec3f(1.0 / 3.0), SPECTRAL && rtUniform.dispersionWavelengths != 1)":"luminance"}),
0.0
);
(*dK).ray=ol;
(*dK).maxDistance=lf;
(*dK).triangleIndex=(*si).triangleIndex;
(*dK).contribution=misWeight*mD;${n?`
if(SPECTRAL&&rtUniform.dispersionWavelengths!=1){
(*dK).contribution=sampling_spectral_rgb_filter((*dK).contribution,(*si).spectralChannel);
}`:""}
${c?`    if(isSurface&&(*path).fromEye){
(*dK).radianceSpecular=misWeight*(Li*EP/lightPdf*(*path).beta);
if(SPECTRAL){
(*dK).radianceSpecular=sampling_spectral_rgb_filter((*dK).radianceSpecular,(*si).spectralChannel);
}
}
`:""}    (*dK).lightSelectionPmf=lightSelectionPmf;
(*dK).valid=true;
return true;
}
return false;
}

struct ScatteringWork{
direction:vec3f,
response:vec3f,
pdf:f32,
transmission:bool,
${c?`  specularFraction:vec3f,
`:""}}

fn rY(
si:ptr<function,SurfaceInteraction>,
ma:OpenPbrResolvedMaterial,
prepared:OpenPbrPreparedBsdf,
path:ptr<function,Path>,
ffnormal:vec3f,
isSurface:bool${o?", resume: bool":""}
)->ScatteringWork{
let candidateCount=neeCandidateCount();
var selected:qZ;
selected.valid=false;
var qw=0.0;
var oN=0.0;
var result:ScatteringWork;
// The final iteration samples the continuation after NEE${l?"":" and its shadow ray"}.

// optical graph.${l?` Structured BSDF/phase dimensions are independent of

`:` Keep all random draws and visibility queries in their
`}
for(var event= ${o&&!l?"select(0u, candidateCount, resume)":"0u"};event<=candidateCount;event++){
let continuation=event==candidateCount;
var lightSample:LightSampleRec;
var lightDir:vec3f;
var scatteringPdf=0.0;
var response=vec3f(0.0);
${c?`    var nF=vec3f(0.0);
`:""}    var discrete=false;
if(continuation){
var lC=1.0;
var valid=selected.valid;
if(candidateCount>1u){
valid=valid&(qw>0.0);
if(valid){
lC=selected.lightSelectionPmf*oN/
(f32(candidateCount)*qw);
}
}
${o?`      if(valid&&!resume){
${d}.contribution=selected.contribution;
${d}.weight=lC;
mq(selected.ray,selected.maxDistance,selected.triangleIndex,(*si).instanceIndex,1);
${c?`        ${d}.radianceSpecular=selected.radianceSpecular;
`:""}${l?"":"        return result;"}
}
${l?"":`      if(resume&&!${d}.occluded){(*path).li+= ${d}.contribution* ${d}.weight;${c?`
if((*path).fromEye){cv+= ${d}.radianceSpecular* ${d}.weight;}
`:""} }`}
`:`      if(valid&&!intersectSceneShadow(selected.ray,selected.maxDistance,selected.triangleIndex,(*si).instanceIndex)){
${t?`        var connection=*path;
if(isSurface&&isCausticSpecular(ma)){causticAdvance(&connection,ma,dot(ffnormal,selected.ray.d)<0.0,true);}
connection.beta=vec3f(1.0);causticHotRecord(connection,selected.contribution*lC,0u);
`:""}        (*path).li+=selected.contribution*lC;
${c?`        if((*path).fromEye){cv+=selected.radianceSpecular*lC;}
`:""}      }
`}      if(!isSurface){
result.direction=gb(-(*path).ray.d,
(*si).mediumAnisotropy,sample2D(bf(PHASE_DIRECTION)));
result.pdf=bB(
dot(result.direction,-(*path).ray.d),(*si).mediumAnisotropy);
return result;
}
let DS=vec3f(sample2D(bf(BSDF_DIRECTION)),sample1D(bf(BSDF_LOBE)));
discrete=!prepared.material.thinWalled&
(abs(prepared.material.relativeIor-1.0)<=1e-6)&
(prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]>=1.0-1e-6);
if(discrete){
lightDir=openpbr_to_world(prepared.basis,-prepared.viewLocal);
response=aW(prepared.material)*cG(prepared,
${e?"select(-prepared.viewLocal.z, dot(prepared.coatBasis.normal, lightDir), prepared.material.coatNormalEnabled)":"-prepared.viewLocal.z"});
scatteringPdf=1.0;
result.transmission=true;
}else{
var roughness=1.0;var specular=false;var diffuse=true;
var lobe=u32(OPENPBR_LOBE_DIFFUSE);

var transmission=false;
if(!kC(prepared,DS,&lightDir,&transmission,
&roughness,&specular,&diffuse,&lobe)){return result;}
result.transmission=transmission;
}
}else{
let qh= ${s?"mx_nee_random(event)":"vec3f(sample2D(lightDim(event, 1u)), sample1D(lightDim(event, 0u)))"};
qs((*si).position,qh,event,candidateCount,&lightSample);
lightDir=lightSample.direction;
if((lightSample.pdf<=0.0)|(lightSample.selectionPmf<=0.0)|
(max(max(lightSample.emission.x,lightSample.emission.y),lightSample.emission.z)<=0.0)){continue;}
${e?`var cosThetaL=dot(ffnormal,lightDir);
if(isSurface&ma.coatNormalEnabled){cosThetaL=dot(ma.geometricNormal,lightDir);}`:"let cosThetaL=dot(ffnormal,lightDir);"}
if(isSurface&(cosThetaL<=0.0)&(ma.transmissionWeight<=0.0)&(ma.subsurfaceWeight<=0.0)){continue;}
}
if(!discrete){
if(isSurface){
response=openpbr_eval_prepared(prepared,lightDir,&scatteringPdf);
${c?`        if((*path).fromEye){
nF=nA(prepared,lightDir);
}
`:""}      }else{
scatteringPdf=bB(
dot(-(*path).ray.d,lightDir),(*si).mediumAnisotropy);
response=vec3f(scatteringPdf);
}
}
if(continuation){
result.direction=lightDir;result.response=response;result.pdf=scatteringPdf;
${c?`      result.specularFraction=clamp(nF/max(response,vec3f(1e-20)),vec3f(0.0),vec3f(1.0));
`:""}      return result;
}
var candidate:qZ;
let zY=xH(si,ma,path,ffnormal,isSurface,
lightSample,response, ${c?"nF, ":""}scatteringPdf,&candidate);
if(!zY){continue;}
if(candidateCount==1u){
selected=candidate;
continue;
}
let mt=candidate.risTarget/max(candidate.lightSelectionPmf,1e-20);
if(!(mt>0.0)|(mt!=mt)){continue;}
oN+=mt;
if(!selected.valid||
uC(event)*oN<=mt){
selected=candidate;
qw=candidate.risTarget;
}
}
return result;
}

fn emissiveHitMisWeight(
si:ptr<function,SurfaceInteraction>,
path:ptr<function,Path>
)->f32{${t?`
if(causticHitOwned(*path,true,true)){return 0.0;}`:""}

let rL=dot((*si).faceNormal,-(*path).ray.d);
if(rL<=0.0&&materialsBuffer[(*si).materialIndex].doubleSided<0.5){return 0.0;}
if((*path).fromEye|(rtUniform.lightWeightTotal<=0.0)|
(i32(materialsBuffer[(*si).materialIndex].matType)==UNLIT)){
return 1.0;
}
let samplingLuminance=dot(
materialsBuffer[(*si).materialIndex].emission,
luminance
);
if((samplingLuminance<=0.0)|(rL<=0.0)){
return 1.0;
}
let qQ=distance((*si).position,(*path).ray.o);
let lightPdf=samplingLuminance/rtUniform.lightWeightTotal*
qQ*qQ/max(rL,1e-8);
return gO((*path).scatteringPdf,lightPdf);
}

${e?`
fn fb(input:vec3f,face:vec3f,view:vec3f)->vec3f{
let front=dot(face,view)>=0.0;
let DH=select(-face,face,front);
let xG=select(-input,input,front);
if((dot(input,face)<=0.0)|(dot(xG,view)<=1e-6)){return DH;}
return xG;
}
`:""}
fn lv(
si:ptr<function,SurfaceInteraction>,
ma:ptr<function,OpenPbrResolvedMaterial>,
path:ptr<function,Path>${o?", resume: bool":""}${u?", atBounceLimit: bool":""}
){
${o?`  var crossedBoundary=false;
if(!resume){
`:""}${e?`
${p.init("originalFace","(*si).faceNormal",!0,!1)}
let qo=(*si).normal;
`:""}${u?`
if(nW&&samplingBounce>=1u){wm((*si).position,(*si).faceNormal,path);}`:""}
${p.init("ndv1","-dot((*si).faceNormal, (*path).ray.d)",!1,!0)}
var AH:f32=-dot((*si).normal,(*path).ray.d);
if((((*ma).transmissionWeight>0.0)|((*ma).subsurfaceWeight>0.0))&(*ma).thinWalled){

if(${m} <0.0){
(*si).faceNormal=-(*si).faceNormal;
${m} =-${m};
}
if(AH<0.0){
(*si).normal=-(*si).normal;
AH=-AH;
}
}

var vg:bool=(${m} >=0.0)&(AH<0.0);
var ndv:f32=select(AH, ${m},vg);
var N:vec3f=select((*si).normal,(*si).faceNormal,vg);

(*ma).inside=(ndv<=0.0)&!(*ma).thinWalled;

(*ma).relativeIor=select((*ma).specularIor,(1.0/(*ma).specularIor),ndv>0.0);
${p.init("ffnormal","select(-N, N, ndv >= 0.0)",!1,!1)}
${e?`
if((*ma).coatNormalEnabled){
let view=-(*path).ray.d;
let gR=dot(${v},view);
(*ma).geometricNormal=select(-${v}, ${v},gR>=0.0);
${y} =fb(qo, ${v},view);
(*ma).coatNormal=fb((*si).coatNormal, ${v},view);
(*ma).inside=(gR<=0.0)&!(*ma).thinWalled;
(*ma).relativeIor=select((*ma).specularIor,1.0/(*ma).specularIor,(gR>0.0)|(*ma).thinWalled);
}
`:""}

(*path).scatteringIsDelta=false;
${p.init("mediumSampled","false",!1,!1)}
${o?"":"  var crossedBoundary = false;"}
let mediumType=(*si).mediumType;
${o?"":`
var scatteringPdf:f32;
var cR:vec3f;`}

if(HAS_MEDIUM){
let d=distance((*si).position,(*path).ray.o);
let rB=(*path).ray.o;
let extinction=(*si).mediumExtinction;
let scattering=min((*si).mediumScattering,extinction);
let AF=max(max(extinction.x,extinction.y),extinction.z);
if((mediumType>0)&(AF>0.0)){

let rp=min(i32(sample1D(bf(MEDIUM_CHANNEL))*3.0),2);
let gw=extinction[rp];
let jG=select(
d,
min(-log(max(sample1D(bf(MEDIUM_DISTANCE)),1e-7))/gw,d),
gw>0.0
);
${g} =jG<d;
let transmittance=exp(-extinction*jG);
let density=select(
transmittance,
extinction*transmittance,
${g}
);
let mediumPdf=max((density.x+density.y+density.z)/3.0,1e-8);
if(${g}){
(*path).beta*=transmittance*scattering/mediumPdf;

if(all((*path).beta==vec3f(0.0))){(*path).abort=true;return;}

(*path).ray.o=rB+jG*(*path).ray.d;
(*si).position=(*path).ray.o;

(*si).triangleIndex=-1;
(*si).instanceIndex=-1;
}
else{
(*path).beta*=transmittance/mediumPdf;

if(all((*path).beta==vec3f(0.0))){(*path).abort=true;return;}
}
}
}

if(!${g}){

var surfaceEmission=(*ma).emission;
if(SPECTRAL){
surfaceEmission=sampling_spectral_rgb_filter(surfaceEmission,(*si).spectralChannel);
}
${t?`    let pS=emissiveHitMisWeight(si,path);
causticHotRecord(*path,pS*surfaceEmission,1u);causticEmitterRecord(*si,*path,pS,surfaceEmission);
(*path).li+=pS*surfaceEmission*(*path).beta;`:"    (*path).li += emissiveHitMisWeight(si, path) * surfaceEmission * (*path).beta;"}
}
if((*ma).materialType==UNLIT){
(*path).abort=true;
return;
}

${o&&!l?p.init("prepared","OpenPbrPreparedBsdf()",!1,!1):"var prepared: OpenPbrPreparedBsdf;"}
if(!${g}){
${i?`
(*ma).directionTangent=(*si).directionTangent;
(*ma).directionBitangent=(*si).directionBitangent;
(*ma).geometryTangent=(*si).geometryTangent;
(*ma).geometryBitangent=(*si).geometryBitangent;
`:""}
${_} =ce((*si).tangent,*ma,-(*path).ray.d, ${y});
}
${u?`  ${p.init("cacheEligible",`nW&&samplingBounce>=1u&&
(atBounceLimit||!nL||kt)&&!${g} &&
(*si).mediumType==0&&(*ma).alpha>=0.999&&(*ma).transmissionWeight==0.0&&
(*ma).subsurfaceWeight==0.0&& ${_}.probabilities[OPENPBR_LOBE_DIFFUSE]>=0.5`,!0,!1)}
`:""}${l?`  ${p.refs.scattering} = ${x};
${p.refs.discrete} = ${b};
`:""}${o?`  }${l?` else{
if(!${d}.occluded){(*path).li+= ${d}.contribution* ${d}.weight;${c?`
if((*path).fromEye){cv+= ${d}.radianceSpecular* ${d}.weight;}
`:""} }
}`:""}
var scatteringPdf:f32;
var cR:vec3f;
`:""}${a}${r?`  if(!${g}){let value=(*path).beta*wW(*si,${_},(*path).fromEye,!(*path).causticHasReceiver);causticEstimateRecord(value,1u);(*path).li+=value;}
`:""}  let lp= ${l?p.refs.scattering:x};
${o?`  if(${d}.pending){return;}
`:""}${u?`  if(${p.refs.cacheEligible}){
if(kt&&!atBounceLimit){
xp((*si).position,(*si).faceNormal,path);
}else if(CF((*si).position,(*si).faceNormal,path,atBounceLimit)){
(*path).abort=true;
return;
}
}
`:""}  cR=lp.direction;
scatteringPdf=lp.pdf;
${c?`  if((*path).fromEye){
hz=lp.specularFraction;
ds=(*path).li;
}
`:""}  if(!${g}){
let f=lp.response;
let isNextRefraction=lp.transmission;

if(!(scatteringPdf>0.0)|
!all(f==f)|!all(abs(f)<vec3f(3.402823e38))|
(dot(cR,cR)<0.5)){
(*path).scatteringPdf=0.0;
(*path).abort=true;
return;
}

(*path).scatteringIsDelta= ${l?p.refs.discrete:b};
${t?`    causticAdvance(path,*ma,isNextRefraction,true);
`:""}    (*path).beta*=f/scatteringPdf;

if(all((*path).beta==vec3f(0.0))){(*path).abort=true;return;}

crossedBoundary=isNextRefraction&!(*ma).thinWalled;
(*path).isNextRefraction=isNextRefraction;
let aF=(*path).ray.o;
if(isNextRefraction){
(*path).ray.o=gn((*si).position,cR,aF);
}else{
(*path).ray.o=offsetSurfaceRay((*si).position, ${e?v:"(*si).faceNormal"},cR,aF);
}
}
(*path).scatteringPdf=scatteringPdf;
(*path).ray=zP((*path).ray.o,cR);
if(${g}){${t?`
causticAdvance(path,*ma,false,false);`:""}
(*path).isNextRefraction=false;
}

(*path).fromEye=false;

${f?`  if(!${g} &&crossedBoundary){(*si).volumeSuppressed= ${m} >=0.0;}
`:""}  if(HAS_MEDIUM){

if(!${g} &crossedBoundary&((*ma).mediumType>0)){
if(${m} >=0.0){

(*si).mediumType=(*si).materialIndex+1;
(*si).mediumExtinction=(*ma).mediumExtinction;
(*si).mediumScattering=(*ma).mediumScattering;
(*path).scatteringMediumEntered=(*path).scatteringMediumEntered||any((*ma).mediumScattering>vec3f(0.0));
(*si).mediumAnisotropy=(*ma).mediumAnisotropy;
}
else if((*si).mediumType==(*si).materialIndex+1){
(*si).mediumType=0;
(*si).mediumExtinction=vec3f(0.0);
(*si).mediumScattering=vec3f(0.0);
(*si).mediumAnisotropy=0.0;
}
}
}
}
`}dh();function y_(i=!1,e=!1,t=!1){return`
fn fq(light:Light,gc:vec3f,kE:vec2f,lightSample:ptr<function,LightSampleRec>){
let jP=light.position-gc;
let aj=length(jP);
if(light.radiusOrSpread<=0.0){

if(aj<=1e-6){
(*lightSample).direction=vec3f(0.0,0.0,1.0);
(*lightSample).normal=vec3f(0.0,0.0,-1.0);
(*lightSample).dist=0.0;
(*lightSample).pdf=1.0;
(*lightSample).emission=vec3f(0.0);
(*lightSample).isDelta=true;
return;
}
(*lightSample).direction=jP/aj;
(*lightSample).normal=-(*lightSample).direction;
(*lightSample).dist=aj;
(*lightSample).pdf=1.0;
(*lightSample).emission=light.emission/
max(aj*aj,1e-8);
(*lightSample).isDelta=true;
return;
}
let radius=max(light.radiusOrSpread,1e-6);
(*lightSample).isDelta=false;
var hC:vec3f;

if(aj<=radius){
let z=1.0-2.0*kE.x;
let dS=sqrt(max(0.0,1.0-z*z));
let azimuth=TWOPI*kE.y;
hC=vec3f(
dS*cos(azimuth),
dS*sin(azimuth),
z
);
(*lightSample).pdf=INV4PI;
}
else{
let Bg=jP/aj;
let sinThetaMaxSquared=min(
1.0,
radius*radius/(aj*aj)
);
let cosThetaMax=sqrt(max(0.0,1.0-sinThetaMaxSquared));

let oneMinusCosThetaMax=sinThetaMaxSquared/(1.0+cosThetaMax);
let ns=kE.x*oneMinusCosThetaMax;
let cL=1.0-ns;
let sinTheta=sqrt(max(0.0,ns*(2.0-ns)));
let azimuth=TWOPI*kE.y;
var tangent:vec3f;
var bitangent:vec3f;
sampling_orthonormal_basis(Bg,&tangent,&bitangent);
hC=Bg*cL
+tangent*(sinTheta*cos(azimuth))
+bitangent*(sinTheta*sin(azimuth));
(*lightSample).pdf=1.0/max(
TWOPI*oneMinusCosThetaMax,
1e-8
);
}

let jQ=dot(hC,jP);
let vB=dot(jP,jP);
let aO=jQ*jQ
-vB+radius*radius;
let cX=jQ-sqrt(max(0.0,aO));
let cO=jQ+sqrt(max(0.0,aO));
(*lightSample).dist=select(cO,cX,cX>1e-6);
(*lightSample).direction=hC;
let zK=gc+hC*(*lightSample).dist;
(*lightSample).normal=normalize(zK-light.position);
(*lightSample).emission=light.emission;
}

fn bE(
light:Light,
surfacePoint:vec3f,
lowerLeft:vec3f,
result:ptr<function,LightSampleRec>
){
if(light.textureIndex<0.0){
return;
}
let width=length(light.u);
let height=length(light.v);
let relative=surfacePoint-lowerLeft;
let uv=vec2f(
dot(relative,light.u/width)/width,
dot(relative,light.v/height)/height
);
(*result).emission*=sampleMap(i32(light.textureIndex),uv).rgb;
}

fn lU(
light:Light,
shadingPoint:vec3f,
samplePoint:vec2f,
result:ptr<function,LightSampleRec>
){
let normal=normalize(cross(light.u,light.v));
let lowerLeft=light.position-0.5*(light.u+light.v);
let spread=clamp(light.radiusOrSpread,0.0,1.0);

if(spread<=0.001){
let gX=dot(normal,shadingPoint-light.position);
let surfacePoint=shadingPoint-normal*gX;
let relative=surfacePoint-lowerLeft;
let width=length(light.u);
let height=length(light.v);
let uv=vec2f(
dot(relative,light.u/width)/width,
dot(relative,light.v/height)/height
);
if(gX<=0.0||any(uv<vec2f(0.0))||any(uv>vec2f(1.0))){
(*result).emission=vec3f(0.0);
(*result).pdf=0.0;
return;
}
(*result).direction=-normal;
(*result).dist=gX;
(*result).normal=normal;
(*result).emission=light.emission;
(*result).pdf=1.0;
(*result).isDelta=true;
bE(light,surfacePoint,lowerLeft,result);
return;
}

let surfacePoint=lowerLeft
+light.u*samplePoint.x
+light.v*samplePoint.y;
let offset=surfacePoint-shadingPoint;
let distanceSquared=dot(offset,offset);
(*result).dist=sqrt(distanceSquared);
(*result).direction=offset/(*result).dist;
(*result).normal=normal;
let aP=dot(-(*result).direction,normal);
let tj=cos(0.5*PI*spread);
if(aP<=0.0||aP<tj){
(*result).emission=vec3f(0.0);
(*result).pdf=0.0;
return;
}
(*result).emission=light.emission;
(*result).pdf=distanceSquared/max(light.area*aP,1e-8);
bE(light,surfacePoint,lowerLeft,result);
}

fn lT(light:Light,shadingPoint:vec3f,samplePoint:vec2f,result:ptr<function,LightSampleRec>){
let r=sqrt(samplePoint.x);
let phi=TWOPI*samplePoint.y;
let surfacePoint=light.position+light.u*(r*cos(phi))+light.v*(r*sin(phi));
let normal=normalize(cross(light.u,light.v));
let offset=surfacePoint-shadingPoint;
let distanceSquared=dot(offset,offset);
(*result).dist=sqrt(distanceSquared);
(*result).direction=offset/max((*result).dist,1e-8);
(*result).normal=normal;
let aP=dot(-(*result).direction,normal);
if(aP<=0.0){(*result).emission=vec3f(0.0);(*result).pdf=0.0;return;}
(*result).emission=light.emission;
(*result).pdf=distanceSquared/max(light.area*aP,1e-8);
}

fn iQ(light:Light,shadingPoint:vec3f,samplePoint:vec2f,result:ptr<function,LightSampleRec>){
let axis=normalize(light.u);
let xX=normalize(light.v);
let radial1=normalize(cross(axis,xX));
let phi=TWOPI*samplePoint.y;
let normal=xX*cos(phi)+radial1*sin(phi);
let surfacePoint=light.position+light.u*(samplePoint.x-0.5)+normal*light.radiusOrSpread;
let offset=surfacePoint-shadingPoint;
let distanceSquared=dot(offset,offset);
(*result).dist=sqrt(distanceSquared);
(*result).direction=offset/max((*result).dist,1e-8);
(*result).normal=normal;
let aP=dot(-(*result).direction,normal);
if(aP<=0.0){(*result).emission=vec3f(0.0);(*result).pdf=0.0;return;}
(*result).emission=light.emission;
(*result).pdf=distanceSquared/max(light.area*aP,1e-8);
}

fn gS(
light:Light,
result:ptr<function,LightSampleRec>
){
(*result).direction=normalize(-light.u);
(*result).normal=-(*result).direction;
(*result).emission=light.emission;
(*result).dist=INF;
(*result).pdf=1.0;
(*result).isDelta=true;
}

fn lV(
light:Light,
shadingPoint:vec3f,
samplePoint:vec2f,
result:ptr<function,LightSampleRec>
){
fq(light,shadingPoint,samplePoint,result);
let surfacePoint=shadingPoint+(*result).direction*(*result).dist;
let ei=normalize(shadingPoint-surfacePoint);
(*result).emission*=evaluateSpotEmissionMultiplier(light,ei);
}

fn sampleAnalyticLight(
light:Light,
shadingPoint:vec3f,
samplePoint:vec2f,
result:ptr<function,LightSampleRec>
){
let bP=i32(light.litType);
if(HAS_SCENE_RECT_LIGHT&&bP==RECT_LIGHT){
lU(light,shadingPoint,samplePoint,result);
return;
}
if(HAS_SCENE_SPHERE_LIGHT&&bP==SPHERE_LIGHT){
fq(light,shadingPoint,samplePoint,result);
return;
}
if(HAS_SCENE_SPOT_LIGHT&&bP==SPOT_LIGHT){
lV(light,shadingPoint,samplePoint,result);
return;
}
if(HAS_SCENE_DIRECTIONAL_LIGHT&&bP==DIRECTIONAL_LIGHT){
gS(light,result);
return;
}
if(HAS_SCENE_DISK_LIGHT&&bP==DISK_LIGHT){
lT(light,shadingPoint,samplePoint,result);
return;
}
if(HAS_SCENE_CYLINDER_LIGHT&&bP==CYLINDER_LIGHT){
iQ(light,shadingPoint,samplePoint,result);
}
}

fn jE(kE:vec2f,lightSample:ptr<function,LightSampleRec>){
var uv:vec2f;

var pdf:f32;
let direction=tg(kE,&uv,&pdf);
(*lightSample).pdf=pdf;
(*lightSample).direction=direction;
(*lightSample).emission=textureLinear(envMap,uv).rgb;
(*lightSample).dist=INF;
}

fn loadLightSamplingTexel(jJ:i32)->vec4f{
let width=rtUniform.lightSamplingTextureWidth;
return textureLoad(
lightSamplingData,
vec2i(jJ%width,jJ/width),
0
);
}

fn getEmissiveTriangle(index:i32)->EmissiveTriangle{
let offset=index* ${i?7:6};
let a=loadLightSamplingTexel(offset);
let b=loadLightSamplingTexel(offset+1);
let c=loadLightSamplingTexel(offset+2);
let d=loadLightSamplingTexel(offset+3);
let e=loadLightSamplingTexel(offset+4);
let f=loadLightSamplingTexel(offset+5);
return EmissiveTriangle(
a.xyz,a.w,
b.xyz,b.w,
c.xyz,c.w,
d.xy,d.zw,e.xy,
e.zw,f.xy,f.zw
);
}

fn Ao(index:i32)->LightChoice{
let data=loadLightSamplingTexel(rtUniform.lightChoiceTexelOffset+index);
return LightChoice(
data.x,
bitcast<i32>(data.y),
bitcast<i32>(data.z),
bitcast<i32>(data.w)
);
}

fn fd(qV:i32,index:i32)->LightChoice{
return Ao(qV+index);
}

fn kd(
rnd:vec3f,
candidateIndex:u32,
candidateCount:u32
)->vec3f{
var le=rnd;
let count=max(candidateCount,1u);
le.z=(rnd.z+f32(min(candidateIndex,count-1u)))/
f32(count);
return le;
}

fn pn(
triangle:EmissiveTriangle,${i?`
  instanceIndex: i32,`:""}
gc:vec3f,
kE:vec2f,
lightSample:ptr<function,LightSampleRec>
){
let Bi=sqrt(kE.x);
let barycentric=vec3f(
1.0-Bi,
Bi*(1.0-kE.y),
Bi*kE.y
);
let vU=
barycentric.x*triangle.p0+
barycentric.y*triangle.p1+
barycentric.z*triangle.p2;
let uv=
barycentric.x*triangle.uv0+
barycentric.y*triangle.uv1+
barycentric.z*triangle.uv2;
let cS=
barycentric.x*triangle.secondaryUv0+
barycentric.y*triangle.secondaryUv1+
barycentric.z*triangle.secondaryUv2;
let normal=normalize(cross(triangle.p1-triangle.p0,triangle.p2-triangle.p0));
(*lightSample).direction=vU-gc;
(*lightSample).dist=length((*lightSample).direction);
if((*lightSample).dist<=EPS){
(*lightSample).emission=vec3f(0.0);
(*lightSample).pdf=0.0;
return;
}
(*lightSample).direction/=(*lightSample).dist;
(*lightSample).normal=normal;
let rL=dot(normal,-(*lightSample).direction);
if(rL<=0.0){
(*lightSample).emission=vec3f(0.0);
(*lightSample).pdf=0.0;
return;
}
(*lightSample).emission=getMaterialEmission(
i32(triangle.materialIndex),uv,cS
);
${t?`  (*lightSample).emission=mx_nee_lookup(i32(triangle.materialIndex),(*lightSample).emission);
`:e?`  (*lightSample).emission=mx_emission(i32(triangle.materialIndex),uv*materialsBuffer[i32(triangle.materialIndex)].uvScale,cS*materialsBuffer[i32(triangle.materialIndex)].uvScale,vU,${i?"instanceIndex":"-1"},(*lightSample).emission);
`:""}  (*lightSample).selectionPmf=triangle.selectionPmf;
(*lightSample).pdf=triangle.selectionPmf*
((*lightSample).dist*(*lightSample).dist)/
max(triangle.area*rL,1e-8);
}

fn ij(
gc:vec3f,
rnd:vec3f,
qV:i32,
choiceCount:i32,
qT:f32,
lightSample:ptr<function,LightSampleRec>
){
(*lightSample).emission=vec3f(0.0);
(*lightSample).pdf=0.0;
(*lightSample).selectionPmf=0.0;
(*lightSample).dist=INF;
(*lightSample).isDelta=false;
(*lightSample).sourceType=0u;
(*lightSample).sourceIndex=0xffffffffu;
if(choiceCount<=0){
return;
}

let mv=rnd.z*f32(choiceCount);
let column=min(i32(mv),choiceCount-1);
let lG=fd(qV,column);
let kG=select(
lG.aliasIndex,
column,
fract(mv)<lG.probability
);
let choice=fd(qV,kG);
if(USE_ENVMAP&&choice.sourceType== ${ur}){
(*lightSample).sourceType=0u;
(*lightSample).sourceIndex=u32(choice.sourceIndex);
jE(rnd.xy,lightSample);
(*lightSample).selectionPmf=rtUniform.envLightPmf;
(*lightSample).pdf*=rtUniform.envLightPmf;
}
else if(choice.sourceType== ${Aa}){
(*lightSample).sourceType=2u;
(*lightSample).sourceIndex=u32(choice.sourceIndex);
let light=analyticLights[choice.sourceIndex];
sampleAnalyticLight(light,gc,rnd.xy,lightSample);
(*lightSample).selectionPmf=light.selectionPmf;
(*lightSample).pdf*=light.selectionPmf;
}
else if(HAS_SCENE_EMISSIVE_LIGHT&&choice.sourceType== ${Xi}){
(*lightSample).sourceType=1u;
(*lightSample).sourceIndex=u32(choice.sourceIndex);
pn(
getEmissiveTriangle(choice.sourceIndex),${i?`
      i32(loadLightSamplingTexel(choice.sourceIndex*7+6).x),`:""}
gc,
rnd.xy,
lightSample
);
}
(*lightSample).selectionPmf*=qT;
(*lightSample).pdf*=qT;
}

fn sampleLight(
gc:vec3f,
rnd:vec3f,
lightSample:ptr<function,LightSampleRec>,
zI:bool
){
ij(
gc,
rnd,
0,
rtUniform.lightChoiceCount,
1.0,
lightSample
);
}

fn qs(
gc:vec3f,
rnd:vec3f,
candidateIndex:u32,
candidateCount:u32,
lightSample:ptr<function,LightSampleRec>
){
${t?`  mx_nee_candidate = candidateIndex;
`:""}  ij(
gc,
kd(rnd,candidateIndex,candidateCount),
0,
rtUniform.lightChoiceCount,
1.0,
lightSample
);
${t?`  mx_nee_candidate = 0xffffffffu;
`:""}}
${t?`
struct NeeGraphPoint{materialIndex:i32,instanceIndex:i32,uv:vec2f,uv1:vec2f,position:vec3f}

fn neeGraphPoint(rnd:vec3f,candidateIndex:u32,candidateCount:u32,point:ptr<function,NeeGraphPoint>)->bool{
let choiceCount=rtUniform.lightChoiceCount;
if(choiceCount<=0){return false;}
let le=kd(rnd,candidateIndex,candidateCount);
let mv=le.z*f32(choiceCount);
let column=min(i32(mv),choiceCount-1);
let lG=fd(0,column);
let choice=fd(0,select(lG.aliasIndex,column,fract(mv)<lG.probability));
if(!HAS_SCENE_EMISSIVE_LIGHT||choice.sourceType!= ${Xi}){return false;}
let triangle=getEmissiveTriangle(choice.sourceIndex);
let Bi=sqrt(le.x);
let b=vec3f(1.0-Bi,Bi*(1.0-le.y),Bi*le.y);
let materialIndex=i32(triangle.materialIndex);
let scale=materialsBuffer[materialIndex].uvScale;
(*point).materialIndex=materialIndex;
(*point).instanceIndex= ${i?"i32(loadLightSamplingTexel(choice.sourceIndex*7+6).x)":"-1"};
(*point).uv=(b.x*triangle.uv0+b.y*triangle.uv1+b.z*triangle.uv2)*scale;
(*point).uv1=(b.x*triangle.secondaryUv0+b.y*triangle.secondaryUv1+b.z*triangle.secondaryUv2)*scale;
(*point).position=b.x*triangle.p0+b.y*triangle.p1+b.z*triangle.p2;
return true;
}
`:""}`}const Ac=[0,1,2,3,4,5,6];function ph(i=!0,e=!1,t={},a=!1){const r=!!(t.graph||t.materialXNormals);return`
const OPENPBR_LOBE_FUZZ:i32=0;
const OPENPBR_LOBE_COAT:i32=1;
const OPENPBR_LOBE_METAL:i32=2;
const OPENPBR_LOBE_SPECULAR:i32=3;
const OPENPBR_LOBE_TRANSMISSION:i32=4;
const OPENPBR_LOBE_DIFFUSE:i32=5;
const OPENPBR_LOBE_SUBSURFACE:i32=6;
const OPENPBR_LOBE_COUNT:i32= ${Ac.length};

struct OpenPbrBasis{
tangent:vec3f,
bitangent:vec3f,
normal:vec3f,
};

struct OpenPbrPreparedBsdf{
material:OpenPbrResolvedMaterial,
basis:OpenPbrBasis,
${i?`
coatBasis:OpenPbrBasis,
directionFrames:bool,
`:""}
${e?"    coatViewLocal:vec3f,":""}
viewLocal:vec3f,
diffuseColor:vec3f,
specularEtaTOverEtaI:f32,
refractionEtaTOverEtaI:f32,
transmissionReflectionIor:f32,
thinFilmExteriorIor:f32,
thinFilmBaseIor:f32,
specularAlpha:f32,
diffuseSpecularEnergyCompensation:f32,
coatBaseScale:vec3f,
metalMsScale:vec3f,
metalMsFactor:f32,
metalMsProbability:f32,

dielectricMsReflectionScale:vec3f,
dielectricMsTransmissionScale:vec3f,
dielectricMsViewLoss:f32,
dielectricMsReflectionRatio:f32,
dielectricMsProbability:f32,

weights:array<f32,OPENPBR_LOBE_COUNT>,
probabilities:array<f32,OPENPBR_LOBE_COUNT>,
};

fn aA(color:vec3f)->f32{
return dot(color,vec3f(0.212671,0.715160,0.072169));
}

fn bJ(bn:f32)->f32{
let value=(bn-1.0)/(bn+1.0);
return value*value;
}

fn aX(
bn:f32,
specularWeight:f32
)->f32{
let Bd=min(
bJ(bn)*specularWeight,
0.9999
);
let Bh=sqrt(Bd);
let ob=(1.0+Bh)/(1.0-Bh);
return select(ob,1.0/ob,bn<1.0);
}

fn ae(cL:f32,relativeIor:f32)->f32{
if(abs(relativeIor-1.0)<1e-6){
return 0.0;
}
return sampling_dielectric_fresnel(cL,relativeIor);
}

fn aB(ior:f32)->f32{
if(ior<1.0){
return 15.0-((1.0/ior-1.0)/1.5)*15.0;
}
return 16.0+((ior-1.0)/1.5)*15.0;
}

fn F(Ac:i32,row:i32)->f32{
return textureLoad(openPbrEnergyLut,vec2i(Ac,row),0).r;
}

fn gU(
ef:f32,
bR:f32,
jn:f32
)->f32{
let bp=clamp(ef,0.0,31.0);
let aG=clamp(bR,0.0,31.0);
let bm=clamp(jn,0.0,31.0);
let er=i32(floor(bp));
let aL=i32(floor(aG));
let cT=i32(floor(bm));
let ior1=min(er+1,31);
let alpha1=min(aL+1,31);
let cosine1=min(cT+1,31);
let ct=bp-f32(er);
let cJ=aG-f32(aL);
let mZ=bm-f32(cT);

let Ej=F(cT,er*32+aL);
let v001=F(cosine1,er*32+aL);
let Ek=F(cT,er*32+alpha1);
let v011=F(cosine1,er*32+alpha1);
let El=F(cT,ior1*32+aL);
let v101=F(cosine1,ior1*32+aL);
let Em=F(cT,ior1*32+alpha1);
let v111=F(cosine1,ior1*32+alpha1);
let v00=mix(Ej,El,ct);
let v01=mix(v001,v101,ct);
let v10=mix(Ek,Em,ct);
let v11=mix(v011,v111,ct);
return mix(
mix(v00,v10,cJ),
mix(v01,v11,cJ),
mZ
);
}

fn hx(ef:f32,bR:f32)->f32{
let bp=clamp(ef,0.0,31.0);
let aG=clamp(bR,0.0,31.0);
let er=i32(floor(bp));
let aL=i32(floor(aG));
let ior1=min(er+1,31);
let alpha1=min(aL+1,31);
let ct=bp-f32(er);
let cJ=aG-f32(aL);
let v00=F(aL,1024+er);
let v01=F(alpha1,1024+er);
let v10=F(aL,1024+ior1);
let v11=F(alpha1,1024+ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

fn eH(
ef:f32,
bR:f32,
jn:f32
)->f32{
let bp=clamp(ef,0.0,31.0);
let aG=clamp(bR,0.0,31.0);
let bm=clamp(jn,0.0,31.0);
let er=i32(floor(bp));
let aL=i32(floor(aG));
let cT=i32(floor(bm));
let ior1=min(er+1,31);
let alpha1=min(aL+1,31);
let cosine1=min(cT+1,31);
let ct=bp-f32(er);
let cJ=aG-f32(aL);
let mZ=bm-f32(cT);

let Ej=F(cT, ${ii} +er*32+aL);
let v001=F(cosine1, ${ii} +er*32+aL);
let Ek=F(cT, ${ii} +er*32+alpha1);
let v011=F(cosine1, ${ii} +er*32+alpha1);
let El=F(cT, ${ii} +ior1*32+aL);
let v101=F(cosine1, ${ii} +ior1*32+aL);
let Em=F(cT, ${ii} +ior1*32+alpha1);
let v111=F(cosine1, ${ii} +ior1*32+alpha1);
let v00=mix(Ej,El,ct);
let v01=mix(v001,v101,ct);
let v10=mix(Ek,Em,ct);
let v11=mix(v011,v111,ct);
return mix(
mix(v00,v10,cJ),
mix(v01,v11,cJ),
mZ
);
}

fn eG(ef:f32,bR:f32)->f32{
let bp=clamp(ef,0.0,31.0);
let aG=clamp(bR,0.0,31.0);
let er=i32(floor(bp));
let aL=i32(floor(aG));
let ior1=min(er+1,31);
let alpha1=min(aL+1,31);
let ct=bp-f32(er);
let cJ=aG-f32(aL);
let v00=F(aL, ${Ni} +er);
let v01=F(alpha1, ${Ni} +er);
let v10=F(aL, ${Ni} +ior1);
let v11=F(alpha1, ${Ni} +ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

fn fi(ef:f32,bR:f32)->f32{
let bp=clamp(ef,0.0,31.0);
let aG=clamp(bR,0.0,31.0);
let er=i32(floor(bp));
let aL=i32(floor(aG));
let ior1=min(er+1,31);
let alpha1=min(aL+1,31);
let ct=bp-f32(er);
let cJ=aG-f32(aL);
let v00=F(aL, ${pa} +er);
let v01=F(alpha1, ${pa} +er);
let v10=F(aL, ${pa} +ior1);
let v11=F(alpha1, ${pa} +ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

fn aS(ior:f32,alpha:f32,cosine:f32)->f32{
return eH(aB(ior),sqrt(alpha)*31.0,cosine*31.0);
}
fn aV(ior:f32,alpha:f32)->f32{
return eG(aB(ior),sqrt(alpha)*31.0);
}
fn cc(ior:f32,alpha:f32)->f32{
return fi(aB(ior),sqrt(alpha)*31.0);
}

fn aN(alpha:f32,cosine:f32)->f32{
let jD=clamp(sqrt(alpha)*31.0,0.0,31.0);
let bm=clamp(cosine*31.0,0.0,31.0);
let r0=i32(floor(jD));
let c0=i32(floor(bm));
let r1=min(r0+1,31);
let c1=min(c0+1,31);
return mix(
mix(F(c0, ${da} +r0),F(c1, ${da} +r0),fract(bm)),
mix(F(c0, ${da} +r1),F(c1, ${da} +r1),fract(bm)),
fract(jD));
}

fn cF(alpha:f32)->f32{
let index=clamp(sqrt(alpha)*31.0,0.0,31.0);
let i0=i32(floor(index));
return mix(F(i0, ${Sa}),
F(min(i0+1,31), ${Sa}),fract(index));
}

fn aU(value:f32,ior:f32)->f32{
if((ior>2.5)|(ior<0.4)){
let CY=bJ(2.5);
let progress=(bJ(ior)-CY)/(1.0-CY);
return(1.0-progress)*value;
}
return value;
}

fn aq(
ior:f32,
alpha:f32,
cosine:f32
)->f32{
let value=gU(
aB(ior),
sqrt(alpha)*31.0,
cosine*31.0
);
return aU(value,ior);
}

fn cu(ior:f32,alpha:f32)->f32{
let value=hx(
aB(ior),
sqrt(alpha)*31.0
);
return aU(value,ior);
}

fn openpbr_to_world(basis:OpenPbrBasis,direction:vec3f)->vec3f{
return direction.x*basis.tangent
+direction.y*basis.bitangent
+direction.z*basis.normal;
}

fn openpbr_to_local(basis:OpenPbrBasis,direction:vec3f)->vec3f{
return vec3f(
dot(direction,basis.tangent),
dot(direction,basis.bitangent),
dot(direction,basis.normal)
);
}

fn fX(
aQ:vec3f,
normal:vec3f,
anisotropy:f32
)->OpenPbrBasis{
var basis:OpenPbrBasis;
basis.normal=normal;
var tangent=aQ;
var bitangent=vec3f(0.0);
if((dot(tangent,tangent)<0.001)|(anisotropy<=0.0)){
sampling_orthonormal_basis(normal,&tangent,&bitangent);
}
else{
bitangent=normalize(cross(normal,tangent));
tangent=normalize(cross(bitangent,normal));
}
basis.tangent=tangent;
basis.bitangent=bitangent;
return basis;
}

fn mi(
av:f32,
ah:f32,
J:f32,
aa:f32
)->f32{
return(av*J-ah*aa)
/(av*J+ah*aa);
}

fn mh(
av:f32,
ah:f32,
J:f32,
aa:f32
)->f32{
return(ah*J-av*aa)
/(av*aa+ah*J);
}

fn ie(
av:f32,
ah:f32,
J:f32,
aa:f32
)->f32{
return 2.0*av*J
/(av*J+ah*aa);
}

fn hZ(
av:f32,
ah:f32,
J:f32,
aa:f32
)->f32{
return 2.0*av*J
/(av*aa+ah*J);
}

fn aR(a:vec2f,b:vec2f)->vec2f{
return vec2f(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);
}

fn aY(a:vec2f,b:vec2f)->vec2f{
let denominator=max(dot(b,b),1e-9);
return vec2f(
(a.x*b.x+a.y*b.y)/denominator,
(a.y*b.x-a.x*b.y)/denominator
);
}

fn jw(value:vec2f)->vec2f{
let magnitude=length(value);
let AZ=sqrt(max(0.0,0.5*(magnitude+value.x)));
let fT=sqrt(max(0.0,0.5*(magnitude-value.x)));
return vec2f(AZ,select(-fT,fT,value.y>=0.0));
}

fn bW(
J:f32,
av:f32,
ah:vec2f,
wV:bool
)->vec2f{
let sL=sqrt(max(0.0,1.0-J*J));
let AA=aY(vec2f(av,0.0),ah);
let iJ=AA*sL;
var aa=jw(
vec2f(1.0,0.0)-aR(iJ,iJ)
);
if(aR(ah,aa).y<0.0){
aa=-aa;
}

let gF=vec2f(av*J,0.0);
let eW=aR(ah,aa);
if(wV){
let ci=ah*J;
let bZ=aa*av;
return aY(
ci-bZ,
ci+bZ
);
}
return aY(
gF-eW,
gF+eW
);
}

fn eP(
ka:f32,
hE:f32,
reflection21:f32,
transmission21:f32,
mo:vec2f,
phase:f32
)->f32{
let rr=vec2f(cos(phase),sin(phase));
let jB=aR(mo,rr);
let jY=jB*(hE*transmission21);
let denominator=vec2f(1.0,0.0)-jB*reflection21;
let iI=vec2f(ka,0.0)
+aY(jY,denominator);
return dot(iI,iI);
}

fn ao(
J:f32,
wavelength:f32,
thickness:f32,
aJ:f32,
cj:f32,
eR:vec2f
)->f32{
let dJ=clamp(abs(J),1e-5,1.0);
let iB=pow(aJ/cj,2.0)
*(1.0-dJ*dJ);
if(iB>=1.0){
return 1.0;
}
let dg=sqrt(1.0-iB);
let nU=mi(
aJ,cj,dJ,dg
);
let nT=mh(
aJ,cj,dJ,dg
);
let kS=ie(
aJ,cj,dJ,dg
);
let kR=hZ(
aJ,cj,dJ,dg
);
let hj=cj*dg
/max(aJ*dJ,1e-9);
let phase=2.0*PI*(2.0*cj*thickness*dg)/wavelength;
var reflectance=0.0;

for(var mn=0u;mn<(rtUniform.loopUnrollGuard>>1u);mn++){
let ka=select(nU,nT,mn==1u);
let hE=select(kS,kR,mn==1u);
let mo=bW(
dg,cj,eR,mn==1u);
reflectance+=eP(ka,hE,
-ka,hE*hj,mo,phase);
}
return clamp(0.5*reflectance,0.0,1.0);
}

fn openpbr_metal_fresnel(cosine:f32,f0:vec3f,tint:vec3f)->vec3f{
let xZ=mix(f0,vec3f(1.0),aE(cosine));
if(all(tint==vec3f(1.0))){return xZ;}
let dH=1.0/7.0;
let pQ=1.0-dH;
let gC=mix(f0,vec3f(1.0),aE(dH));
let dF=1.0-cosine;
let correction=cosine*aE(cosine)*dF
/(dH*pow(pQ,6.0));
return clamp(xZ-correction*(gC-tint*gC),vec3f(0.0),vec3f(1.0));
}

fn cZ(f0:f32,Cf:f32)->vec2f{
let el=clamp(f0,0.0,0.99);
let hD=sqrt(el);
let wO=(1.0-el)/(1.0+el);
let wL=(1.0+hD)/max(1.0-hD,1e-9);
let ior=mix(wL,wO,clamp(Cf,0.0,1.0));
let lL=(
(ior+1.0)*(ior+1.0)*el
-(ior-1.0)*(ior-1.0)
)/max(1.0-el,1e-9);
return vec2f(ior,sqrt(max(lL,0.0)));
}

fn bN(thickness:f32,weight:f32)->f32{
return clamp(weight,0.0,1.0)*smoothstep(1e-9,30.0,thickness);
}

fn br(
material:OpenPbrResolvedMaterial,
color:vec3f,
viewLocal:vec3f,
lightLocal:vec3f,
ge:f32,
pdf:ptr<function,f32>
)->vec3f{
*pdf=0.0;
if(lightLocal.z<=0.0){
return vec3f(0.0);
}

let roughness=material.diffuseRoughness;
let hR=0.5-2.0/(3.0*PI);
let sE=2.0/3.0-28.0/(15.0*PI);
let sV=lightLocal.z;
let qj=viewLocal.z;
let directional=dot(lightLocal,viewLocal)-sV*qj;
let hO=select(
directional,
directional/max(max(sV,qj),1e-7),
directional>0.0
);
let jI=1.0/(1.0+hR*roughness);
let rC=color*INVPI*jI
*(1.0+roughness*hO);

let dz=1.0-sV;
let outputComplement=1.0-qj;
let sM=dz*(
0.0571085289+dz*(
0.491881867+dz*(
-0.332181442+dz*0.0714429953
)
)
);
let outputGOverPi=outputComplement*(
0.0571085289+outputComplement*(
0.491881867+outputComplement*(
-0.332181442+outputComplement*0.0714429953
)
)
);
let ut=(1.0+roughness*sM)
/(1.0+hR*roughness);
let outputAlbedo=(1.0+roughness*outputGOverPi)
/(1.0+hR*roughness);
let gN=jI*(1.0+sE*roughness);
let iR=color*color*gN
/max(vec3f(1e-7),vec3f(1.0)-color*(1.0-gN));
let oI=iR*INVPI
*max(1e-7,1.0-outputAlbedo)
*max(1e-7,1.0-ut)
/max(1e-7,1.0-gN);
*pdf=lightLocal.z*INVPI;
return(rC+oI)*ge;
}

fn aM(viewCosine:f32,roughness:f32)->f32{
let x=clamp(viewCosine,0.0,1.0);
let y=clamp(roughness,0.01,1.0);
let scale=y*(0.0206607+1.58491*y)
/(0.0379424+y*(1.32227+y));
let mean=y*(-0.193854+y*(-1.14885+y*(1.7932-0.95943*y*y)))
/(0.046391+y);
let offset=y*(0.000654023+(-0.0207818+0.119681*y)*y)
/(1.26264+y*(-1.92021+y));
let gaussian=exp(-0.5*pow((x-mean)/scale,2.0))
/(scale*sqrt(2.0*PI));
return max(gaussian+offset,0.0);
}

fn mg(
material:OpenPbrResolvedMaterial,
viewLocal:vec3f,
lightLocal:vec3f,
pdf:ptr<function,f32>
)->vec3f{
*pdf=0.0;
if((viewLocal.z<=0.0)|(lightLocal.z<=0.0)){
return vec3f(0.0);
}
let albedo=aM(
viewLocal.z,
material.fuzzRoughness
);
*pdf=lightLocal.z*INVPI;
return material.fuzzColor*albedo*INVPI;
}

fn ai(
material:OpenPbrResolvedMaterial,
viewLocal:vec3f,
lightLocal:vec3f,
U:vec3f,
fresnel:vec3f,
pdf:ptr<function,f32>
)->vec3f{
*pdf=0.0;
if(lightLocal.z<=0.0){
return vec3f(0.0);
}

let alpha=vec2f(material.alphaX,material.alphaY);
let distribution=sampling_ggx_ndf(U,alpha);
let lZ=sampling_ggx_smith_g1(viewLocal,alpha);
let eE=lZ
*sampling_ggx_smith_g1(lightLocal,alpha);

*pdf=lZ*distribution/(4.0*max(viewLocal.z,1e-8));
return fresnel*distribution*eE
/(4.0*max(lightLocal.z*viewLocal.z,1e-8));
}

fn dI(
material:OpenPbrResolvedMaterial,
relativeIor:f32,
tint:vec3f,
viewLocal:vec3f,
lightLocal:vec3f,
U:vec3f,
fresnel:vec3f,
pdf:ptr<function,f32>
)->vec3f{
*pdf=0.0;
if(lightLocal.z>=0.0){
return vec3f(0.0);
}

let lightHalf=dot(lightLocal,U);
let viewHalf=dot(viewLocal,U);

if((viewHalf<=0.0)|(lightHalf>=0.0)){
return vec3f(0.0);
}
let alpha=vec2f(material.alphaX,material.alphaY);
let distribution=sampling_ggx_ndf(U,alpha);
let lZ=sampling_ggx_smith_g1(viewLocal,alpha);
let eE=lZ
*sampling_ggx_smith_g1(lightLocal,alpha);
var denominator=lightHalf+viewHalf*relativeIor;
denominator*=denominator;
let uB=abs(lightHalf)/max(denominator,1e-8);
let ld=relativeIor*relativeIor;

*pdf=lZ*max(0.0,viewHalf)*distribution*uB
/max(viewLocal.z,1e-8);
return tint*(vec3f(1.0)-fresnel)*distribution*eE
*abs(viewHalf)*uB*ld
/max(abs(lightLocal.z*viewLocal.z),1e-8);
}

fn aW(material:OpenPbrResolvedMaterial)->vec3f{
if(HAS_MEDIUM&(material.mediumType>0)){
return vec3f(1.0);
}
return material.transmissionColor;
}

fn dc(af:f32)->f32{
return 2.0*af/(1.0+af);
}

fn ap(
af:vec3f,
transmissionWeight:f32
)->vec3f{
let windowFresnel=2.0*af
/(vec3f(1.0)+af);
return mix(
af,
windowFresnel,
clamp(transmissionWeight,0.0,1.0)
);
}

fn bH(
material:OpenPbrResolvedMaterial,
J:f32,
bn:f32
)->vec3f{
let tint=aW(material);
if(!material.thinWalled){
return tint;
}
let kh=max(0.0,1.0-J*J);
let em=kh
/max(bn*bn,1e-9);
if(em>=1.0){
return vec3f(0.0);
}
let aa=sqrt(1.0-em);
return pow(max(tint,vec3f(0.0)),vec3f(1.0/max(aa,1e-5)));
}

fn ek(
material:OpenPbrResolvedMaterial,
viewLocal:vec3f,
lightLocal:vec3f,
pdf:ptr<function,f32>
)->vec3f{
*pdf=0.0;
if((viewLocal.z<=0.0)|(lightLocal.z>=0.0)){
return vec3f(0.0);
}
let aa=-lightLocal.z;
let sB=sampling_dielectric_fresnel(
viewLocal.z,
material.relativeIor
);
*pdf=aa*INVPI;
return vec3f(1.0-sB)*INVPI;
}

fn ev(prepared:ptr<function,OpenPbrPreparedBsdf>){

let yF=min(OPENPBR_LOBE_COUNT,i32(rtUniform.loopUnrollGuard*2u));
var total=(*prepared).probabilities[OPENPBR_LOBE_FUZZ];
for(var lobe=1;lobe<yF;lobe++){
total+=(*prepared).probabilities[lobe];
}
if(total<=1e-8){
for(var lobe=0;lobe<yF;lobe++){
(*prepared).probabilities[lobe]=0.0;
}
return;
}
let sO=1.0/total;
for(var lobe=0;lobe<yF;lobe++){
(*prepared).probabilities[lobe]*=sO;
}
}

fn bL(eta:f32)->f32{
if(abs(eta-1.0)<1e-6){return 0.0;}
if(eta>1.0){return(eta-1.0)/(4.08567+1.00071*eta);}
return 0.997118+0.1014*eta-0.965241*eta*eta-0.130607*eta*eta*eta;
}

fn bO(f0:vec3f,tint:vec3f)->vec3f{
let dH=1.0/7.0;
let gC=mix(f0,vec3f(1.0),aE(dH));
let b=gC*(vec3f(1.0)-tint)/(dH*pow(1.0-dH,6.0));
return clamp(f0+(vec3f(1.0)-f0)/21.0-b/126.0,vec3f(0.0),vec3f(1.0));
}

fn cP(material:OpenPbrResolvedMaterial,cosine:f32)->vec3f{
if(cosine<=0.0){return vec3f(1.0);}
let oL=sqrt(max(0.0,1.0-(1.0-cosine*cosine)/(material.coatIor*material.coatIor)));
let Cp=pow(max(material.coatColor,vec3f(0.0)),vec3f(0.5/max(oL,1e-5)));
return mix(vec3f(1.0),Cp,material.coatWeight);
}

fn hh(material:OpenPbrResolvedMaterial,cosine:f32)->f32{
if(material.coatRoughness<=ROUGHNESS_MIN){
return ae(cosine,1.0/material.coatIor);
}

return clamp(1.0-aq(material.coatIor,
material.coatRoughness*material.coatRoughness,cosine),0.0,1.0);
}

fn hY(prepared:OpenPbrPreparedBsdf)->vec3f{
let material=prepared.material;
let dielectric=1.0-material.baseMetalness;
let opaque=dielectric*(1.0-material.transmissionWeight)*(1.0-material.subsurfaceWeight);
let sss=dielectric*(1.0-material.transmissionWeight)*material.subsurfaceWeight;
let Dz=dielectric*material.transmissionWeight;
let gK=bL(prepared.specularEtaTOverEtaI);
let nK=bL(1.0/prepared.transmissionReflectionIor);
let uZ=clamp(opaque*gK+(sss+Dz)*nK+material.baseMetalness,0.0,1.0);
let kV=mix(1.0,material.specularRoughness,uZ);
let ks=bL(material.coatIor);
let kr=1.0-(1.0-ks)/(material.coatIor*material.coatIor);
let k=mix(ks,kr,kV);
let eb=material.baseMetalness*material.specularWeight*bO(material.baseWeight*material.baseColor,material.specularColor)
+opaque*mix(material.baseWeight*material.baseColor,vec3f(1.0),gK)
+sss*material.subsurfaceColor+vec3f(Dz);
let delta=vec3f(1.0-k)/max(vec3f(1.0)-eb*k,vec3f(1e-6));
return mix(vec3f(1.0),delta,material.coatWeight*material.coatDarkening);
}

fn cG(prepared:OpenPbrPreparedBsdf,oj:f32)->vec3f{
if(prepared.material.coatWeight<=0.0){return vec3f(1.0);}
if(prepared.material.inside){

return cP(prepared.material,-oj);
}

return prepared.coatBaseScale*cP(prepared.material,oj);
}

${i?`
fn bM(fallback:OpenPbrBasis,tangent:vec3f,bitangent:vec3f,direction:vec2f)->OpenPbrBasis{
var t=tangent-fallback.normal*dot(fallback.normal,tangent);
if(dot(t,t)<1e-8){t=fallback.tangent;}
t=normalize(t);
let b=cross(fallback.normal,t)*select(1.0,-1.0,dot(cross(fallback.normal,t),bitangent)<0.0);
t=t*direction.x+b*direction.y;
if(dot(t,t)<1e-8){return fallback;}
var basis=fallback;
basis.tangent=normalize(t);
basis.bitangent=normalize(cross(basis.normal,basis.tangent));
basis.tangent=normalize(cross(basis.bitangent,basis.normal));
return basis;
}

`:""}
fn ce(
tangent:vec3f,
material:OpenPbrResolvedMaterial,
bF:vec3f,
normal:vec3f
)->OpenPbrPreparedBsdf{
var prepared:OpenPbrPreparedBsdf;
prepared.material=material;
prepared.basis=fX(
tangent,
normal,
max(material.specularAnisotropy,material.coatAnisotropy)
);
${i?`
${r?`    if((material.anisotropyDirectionEnabled&2u)!=0u&&max(material.specularAnisotropy,material.coatAnisotropy)>0.0){
prepared.basis=bM(prepared.basis,material.geometryTangent,material.geometryBitangent,vec2f(1.0,0.0));
}
`:""}prepared.coatBasis=prepared.basis;
prepared.directionFrames=false;
${e?`
if(material.coatNormalEnabled){
prepared.coatBasis=fX(material.geometryTangent,material.coatNormal,material.coatAnisotropy);
prepared.directionFrames=true;
}
`:""}
if((material.specularAnisotropy>0.0)& ${r?"((material.anisotropyDirectionEnabled & 1u) != 0u)":"material.anisotropyDirectionEnabled"}){
prepared.basis=bM(prepared.basis,material.directionTangent,material.directionBitangent,material.anisotropyDirection);
prepared.directionFrames=true;
}
if((material.coatAnisotropy>0.0)&(material.coatAnisotropyRotation!=0.0)){
prepared.coatBasis=bM(prepared.coatBasis,material.geometryTangent,material.geometryBitangent,vec2f(cos(material.coatAnisotropyRotation),sin(material.coatAnisotropyRotation)));
prepared.directionFrames=true;
}
`:""}
prepared.viewLocal=openpbr_to_local(prepared.basis,bF);
${e?"    prepared.coatViewLocal=openpbr_to_local(prepared.coatBasis,bF);":""}
prepared.diffuseColor=material.baseColor;

let cN=1.0-material.baseMetalness;
let ej=cN
*(1.0-material.transmissionWeight);
prepared.weights[OPENPBR_LOBE_FUZZ]=material.fuzzWeight;
prepared.weights[OPENPBR_LOBE_COAT]=material.coatWeight;
if(material.inside){prepared.weights[OPENPBR_LOBE_COAT]=0.0;}
prepared.weights[OPENPBR_LOBE_METAL]=material.baseMetalness;
prepared.weights[OPENPBR_LOBE_SPECULAR]=cN;
prepared.weights[OPENPBR_LOBE_TRANSMISSION]=cN
*material.transmissionWeight;
prepared.weights[OPENPBR_LOBE_DIFFUSE]=ej
*(1.0-material.subsurfaceWeight)*material.baseWeight;
prepared.weights[OPENPBR_LOBE_SUBSURFACE]=ej
*material.subsurfaceWeight;

prepared.specularEtaTOverEtaI=aX(
1.0/material.relativeIor,
material.specularWeight
);
prepared.material.relativeIor=1.0/prepared.specularEtaTOverEtaI;
prepared.refractionEtaTOverEtaI=prepared.specularEtaTOverEtaI;
prepared.transmissionReflectionIor=prepared.material.relativeIor;

if(material.coatWeight>0.0){
var weightedCoatIor=1.0;
if(!material.inside){weightedCoatIor=mix(1.0,material.coatIor,material.coatWeight);}
let weightedBaseIor=weightedCoatIor*aX(
material.specularIor/weightedCoatIor,material.specularWeight);
var eQ=weightedBaseIor/weightedCoatIor;
if((weightedCoatIor>weightedBaseIor)&(weightedBaseIor>=1.0)){
eQ=1.0/eQ;
}
prepared.specularEtaTOverEtaI=eQ;
prepared.transmissionReflectionIor=1.0/eQ;
prepared.refractionEtaTOverEtaI=weightedBaseIor;
if(material.inside){
prepared.refractionEtaTOverEtaI=1.0/weightedBaseIor;
prepared.transmissionReflectionIor=weightedBaseIor;
}
prepared.material.relativeIor=1.0/prepared.refractionEtaTOverEtaI;
}

prepared.thinFilmExteriorIor=1.0;
prepared.thinFilmBaseIor=prepared.specularEtaTOverEtaI;
if(material.coatWeight>0.0){
if(material.inside){
prepared.thinFilmExteriorIor=1.0/prepared.refractionEtaTOverEtaI;
prepared.thinFilmBaseIor=1.0;
}
else{
prepared.thinFilmExteriorIor=mix(1.0,material.coatIor,material.coatWeight);
prepared.thinFilmBaseIor=prepared.refractionEtaTOverEtaI;
}
}
prepared.specularAlpha=material.specularRoughness
*material.specularRoughness;
let viewCosine=abs(prepared.viewLocal.z);
let af=ae(
viewCosine,
1.0/prepared.specularEtaTOverEtaI
);
let gp=material.specularColor*select(
af,
mix(
af,
dc(af),
material.transmissionWeight
),
material.thinWalled
);
let jt=material.specularWeight*openpbr_metal_fresnel(
viewCosine,
material.baseWeight*material.baseColor,
material.specularColor
);
let fu=select(
ae(viewCosine,prepared.transmissionReflectionIor),
dc(ae(viewCosine,prepared.transmissionReflectionIor)),
material.thinWalled
);
let hF=bH(
material,
viewCosine,
prepared.refractionEtaTOverEtaI
);
let jL=aq(
prepared.specularEtaTOverEtaI,
prepared.specularAlpha,
viewCosine
);
let hl=cu(
prepared.specularEtaTOverEtaI,
prepared.specularAlpha
);
prepared.diffuseSpecularEnergyCompensation=jL
/max(hl,1e-12);

prepared.probabilities[OPENPBR_LOBE_FUZZ]=prepared.weights[OPENPBR_LOBE_FUZZ]
*aA(material.fuzzColor)
*max(aM(
viewCosine,
material.fuzzRoughness
),0.02);
prepared.probabilities[OPENPBR_LOBE_COAT]=0.0;
prepared.coatBaseScale=vec3f(1.0);
if((material.coatWeight>0.0)&!material.inside){
${e?"let coatViewCosine=select(viewCosine,max(prepared.coatViewLocal.z,0.0),material.coatNormalEnabled);":""}
let mW=hh(material, ${e?"coatViewCosine":"viewCosine"});
prepared.probabilities[OPENPBR_LOBE_COAT]=prepared.weights[OPENPBR_LOBE_COAT]*mW;
prepared.coatBaseScale=cP(material, ${e?"coatViewCosine":"viewCosine"})
*(1.0-prepared.weights[OPENPBR_LOBE_COAT]*mW)*hY(prepared);
}
prepared.probabilities[OPENPBR_LOBE_METAL]=prepared.weights[OPENPBR_LOBE_METAL]
*aA(jt);
prepared.metalMsScale=vec3f(0.0);
prepared.metalMsFactor=0.0;
prepared.metalMsProbability=0.0;

if((material.specularRoughness>=0.04)&(prepared.weights[OPENPBR_LOBE_METAL]>0.0)){
let je=bO(material.baseWeight*material.baseColor,material.specularColor);
prepared.metalMsScale=material.specularWeight*je*je;
let vh=aN(prepared.specularAlpha,viewCosine);
prepared.metalMsFactor=vh/max(cF(prepared.specularAlpha),1e-12);
let fV=prepared.weights[OPENPBR_LOBE_METAL]*aA(prepared.metalMsScale)*vh;
prepared.probabilities[OPENPBR_LOBE_METAL]+=fV;
prepared.metalMsProbability=fV/max(prepared.probabilities[OPENPBR_LOBE_METAL],1e-12);
}
prepared.probabilities[OPENPBR_LOBE_SPECULAR]=prepared.weights[OPENPBR_LOBE_SPECULAR]
*aA(gp);
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]=prepared.weights[OPENPBR_LOBE_TRANSMISSION]
*(1.0-fu)
*aA(hF);

prepared.dielectricMsReflectionScale=vec3f(0.0);
prepared.dielectricMsTransmissionScale=vec3f(0.0);
prepared.dielectricMsViewLoss=0.0;
prepared.dielectricMsReflectionRatio=0.0;
prepared.dielectricMsProbability=0.0;
if(!material.thinWalled&(material.transmissionWeight>0.0)&
(prepared.specularAlpha>=0.0016)&(prepared.weights[OPENPBR_LOBE_TRANSMISSION]>0.0)&
(abs(prepared.refractionEtaTOverEtaI-1.0)>1e-6)){
let oJ=prepared.weights[OPENPBR_LOBE_TRANSMISSION]+prepared.weights[OPENPBR_LOBE_SUBSURFACE];
prepared.dielectricMsReflectionScale=select(material.specularColor,vec3f(1.0),material.inside)*oJ;
prepared.dielectricMsTransmissionScale=hF*prepared.weights[OPENPBR_LOBE_TRANSMISSION]
+vec3f(prepared.weights[OPENPBR_LOBE_SUBSURFACE]);
prepared.dielectricMsReflectionRatio=cc(prepared.refractionEtaTOverEtaI,prepared.specularAlpha);
prepared.dielectricMsViewLoss=aS(prepared.refractionEtaTOverEtaI,prepared.specularAlpha,viewCosine);
let sl=mix(prepared.dielectricMsTransmissionScale,prepared.dielectricMsReflectionScale,prepared.dielectricMsReflectionRatio);
let fV=aA(sl)*prepared.dielectricMsViewLoss;
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]+=fV;
prepared.dielectricMsProbability=fV/max(prepared.probabilities[OPENPBR_LOBE_TRANSMISSION],1e-12);
}
prepared.probabilities[OPENPBR_LOBE_DIFFUSE]=prepared.weights[OPENPBR_LOBE_DIFFUSE]
*aA(prepared.diffuseColor)
*prepared.diffuseSpecularEnergyCompensation;
prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]=prepared.weights[OPENPBR_LOBE_SUBSURFACE]
*(1.0-fu)
*aA(material.subsurfaceColor)
*prepared.diffuseSpecularEnergyCompensation;

if((material.coatWeight>0.0)&HAS_THIN_FILM&(material.thinFilmWeight>0.0)){
let oe=0.02*bN(material.thinFilmThickness,material.thinFilmWeight);
prepared.probabilities[OPENPBR_LOBE_SPECULAR]=max(prepared.probabilities[OPENPBR_LOBE_SPECULAR],prepared.weights[OPENPBR_LOBE_SPECULAR]*oe);
prepared.probabilities[OPENPBR_LOBE_METAL]=max(prepared.probabilities[OPENPBR_LOBE_METAL],prepared.weights[OPENPBR_LOBE_METAL]*material.specularWeight*oe);
}
if((material.coatWeight>0.0)&!material.inside){
let hm=max(max(prepared.coatBaseScale.x,prepared.coatBaseScale.y),prepared.coatBaseScale.z);
prepared.probabilities[OPENPBR_LOBE_METAL]*=hm;
prepared.probabilities[OPENPBR_LOBE_SPECULAR]*=hm;
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*=hm;
prepared.probabilities[OPENPBR_LOBE_DIFFUSE]*=hm;
prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*=hm;
}
ev(&prepared);
return prepared;
}

fn da(prepared:OpenPbrPreparedBsdf,cosine:f32,reflection:bool)->f32{
if(prepared.material.coatWeight<=0.0){
return ae(cosine,prepared.material.relativeIor);
}
let mC=ae(cosine,prepared.transmissionReflectionIor);
if(!reflection){return mC;}
let rq=ae(cosine,1.0/prepared.specularEtaTOverEtaI);
let yJ=prepared.material.transmissionWeight+(1.0-prepared.material.transmissionWeight)*prepared.material.subsurfaceWeight;
return mix(rq,mC,yJ);
}

fn hc(
prepared:OpenPbrPreparedBsdf,
lightDirection:vec3f,
allowedLobe:i32,
includeProjectedCosine:bool,
pdf:ptr<function,f32>
)->vec3f{
let material=prepared.material;
let viewLocal=prepared.viewLocal;
let lightLocal=openpbr_to_local(prepared.basis,lightDirection);
let reflection=lightLocal.z*viewLocal.z>0.0;
${e?`
let independentCoat=material.coatNormalEnabled;
let geometricReflection=dot(material.geometricNormal,lightDirection)>0.0;
let coatLightCosine=dot(prepared.coatBasis.normal,lightDirection);
let coatReflection=geometricReflection&(prepared.coatViewLocal.z>0.0)&(coatLightCosine>0.0);
`:""}

var U:vec3f;
if(reflection){
U=normalize(lightLocal+viewLocal);
}
else{
U=normalize(lightLocal+viewLocal*material.relativeIor);
}
if(U.z<0.0){
U=-U;
}

var response=vec3f(0.0);
*pdf=0.0;
var lobePdf=0.0;
let allowAll= ${a?"allowedLobe == -1":"allowedLobe < 0"};
let EH=allowAll${a?" | (allowedLobe == -2)":""} |(allowedLobe==OPENPBR_LOBE_FUZZ);
let BH=allowAll${a?" | (allowedLobe == -2)":""} |(allowedLobe==OPENPBR_LOBE_COAT);
let zS=allowAll${a?" | (allowedLobe == -2)":""} |(allowedLobe==OPENPBR_LOBE_METAL);
let vK=allowAll${a?" | (allowedLobe == -2)":""} |(allowedLobe==OPENPBR_LOBE_SPECULAR);
let lA=allowAll|(allowedLobe==OPENPBR_LOBE_TRANSMISSION);
let BT=allowAll|(allowedLobe==OPENPBR_LOBE_DIFFUSE);
let tA=allowAll|(allowedLobe==OPENPBR_LOBE_SUBSURFACE);
let viewHalf=abs(dot(viewLocal,U));

var thinWallHalf=U;
var dielectricViewHalf=viewHalf;
if(!reflection&material.thinWalled){
thinWallHalf=normalize(vec3f(lightLocal.xy,-lightLocal.z)+viewLocal);
if(thinWallHalf.z<0.0){thinWallHalf=-thinWallHalf;}
dielectricViewHalf=abs(dot(viewLocal,thinWallHalf));
}
let pX=
(reflection&(prepared.weights[OPENPBR_LOBE_SPECULAR]>0.0)&vK)|
(!reflection&(prepared.weights[OPENPBR_LOBE_TRANSMISSION]>0.0)&lA);
let vT=reflection&(prepared.weights[OPENPBR_LOBE_METAL]>0.0)&zS;
var rP:array<vec3f,2>;
if(pX){
rP[0]=vec3f(da(prepared,dielectricViewHalf,reflection));
}
if(vT){
rP[1]=openpbr_metal_fresnel(viewHalf,material.baseWeight*material.baseColor,material.specularColor);
}
if(HAS_THIN_FILM&(material.thinFilmWeight>0.0)){
let wavelengths=vec3f(620.0,540.0,450.0);

for(var nJ=0u;nJ<(rtUniform.loopUnrollGuard>>1u);nJ++){
if(!select(pX,vT,nJ==1u)){continue;}
var EQ=vec3f(0.0);
let J=select(dielectricViewHalf,viewHalf,nJ==1u);
for(var channel=0u;channel+1u<rtUniform.loopUnrollGuard;channel++){
var ior=vec2f(prepared.thinFilmBaseIor,0.0);
if(nJ==1u){
ior=cZ(material.baseWeight*material.baseColor[channel],material.specularColor[channel]);
}
EQ[channel]=ao(J,
wavelengths[channel],material.thinFilmThickness,prepared.thinFilmExteriorIor,material.thinFilmIor,ior);
}
rP[nJ]=mix(rP[nJ],EQ,
bN(material.thinFilmThickness,material.thinFilmWeight));
}
}
let eI=rP[0];
let diffuseSpecularEnergyCompensation=
prepared.diffuseSpecularEnergyCompensation
*aq(
prepared.specularEtaTOverEtaI,
prepared.specularAlpha,
abs(lightLocal.z)
);

${e?`
if(!independentCoat|((lightLocal.z!=0.0)&(reflection==geometricReflection))){
`:""}
if(reflection){
if((prepared.weights[OPENPBR_LOBE_DIFFUSE]>0.0)&BT){
response+=prepared.weights[OPENPBR_LOBE_DIFFUSE]*br(
material,
prepared.diffuseColor,
viewLocal,
lightLocal,
diffuseSpecularEnergyCompensation,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_DIFFUSE]*lobePdf;
}

if((prepared.weights[OPENPBR_LOBE_SUBSURFACE]>0.0)&material.thinWalled&tA){
response+=0.5*prepared.weights[OPENPBR_LOBE_SUBSURFACE]*br(
material,
material.subsurfaceColor,
viewLocal,
lightLocal,
diffuseSpecularEnergyCompensation,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*0.5*lobePdf;
}

if((prepared.weights[OPENPBR_LOBE_SPECULAR]>0.0)&vK){
var cB=eI;
if(material.thinWalled){
cB=ap(
cB,
material.transmissionWeight
);
}
let fresnel=material.specularColor*cB;
response+=prepared.weights[OPENPBR_LOBE_SPECULAR]*ai(
material,
viewLocal,
lightLocal,
U,
fresnel,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_SPECULAR]*lobePdf;
}

if((prepared.weights[OPENPBR_LOBE_METAL]>0.0)&zS){
let fresnel=material.specularWeight*rP[1];
response+=prepared.weights[OPENPBR_LOBE_METAL]*ai(
material,
viewLocal,
lightLocal,
U,
fresnel,
&lobePdf
);
if(prepared.metalMsFactor>0.0){
let factor=min(prepared.metalMsFactor*aN(prepared.specularAlpha,lightLocal.z),1.0/max(lightLocal.z,1e-8));
response+=prepared.weights[OPENPBR_LOBE_METAL]*prepared.metalMsScale*factor*INVPI;
lobePdf=mix(lobePdf,0.5*INVPI,prepared.metalMsProbability);
}
*pdf+=prepared.probabilities[OPENPBR_LOBE_METAL]*lobePdf;
}
}
else{
let fresnel=eI;
if((prepared.weights[OPENPBR_LOBE_TRANSMISSION]>0.0)&lA){
if(material.thinWalled){
let nQ=vec3f(lightLocal.xy,-lightLocal.z);
let windowFresnel=ap(
eI,
1.0
);
let tint=bH(
material,
abs(viewLocal.z),
prepared.refractionEtaTOverEtaI
);
response+=prepared.weights[OPENPBR_LOBE_TRANSMISSION]
*ai(
material,
viewLocal,
nQ,
thinWallHalf,
tint*(vec3f(1.0)-windowFresnel),
&lobePdf
);
}
else{
response+=prepared.weights[OPENPBR_LOBE_TRANSMISSION]
*dI(
material,
material.relativeIor,
aW(material),
viewLocal,
lightLocal,
U,
fresnel,
&lobePdf
);
}
if(prepared.dielectricMsProbability>0.0){
lobePdf*=1.0-prepared.dielectricMsProbability;
}
*pdf+=prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*lobePdf;
}
if((prepared.weights[OPENPBR_LOBE_SUBSURFACE]>0.0)&tA){
if(material.thinWalled){
let sD=vec3f(lightLocal.xy,-lightLocal.z);
response+=0.5*prepared.weights[OPENPBR_LOBE_SUBSURFACE]
*br(
material,
material.subsurfaceColor,
viewLocal,
sD,
diffuseSpecularEnergyCompensation,
&lobePdf
);
lobePdf*=0.5;
}
else{
response+=prepared.weights[OPENPBR_LOBE_SUBSURFACE]*ek(
material,
viewLocal,
lightLocal,
&lobePdf
);
}
*pdf+=prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*lobePdf;
}
}

if((prepared.dielectricMsProbability>0.0)&lA){
let cosine=abs(lightLocal.z);
if(cosine>0.0){
let ior=select(1.0/prepared.refractionEtaTOverEtaI,prepared.refractionEtaTOverEtaI,reflection);
let ratio=select(1.0-prepared.dielectricMsReflectionRatio,prepared.dielectricMsReflectionRatio,reflection);
let sC=prepared.dielectricMsViewLoss*aS(ior,prepared.specularAlpha,cosine)
/max(aV(ior,prepared.specularAlpha),1e-12);
let factor=min(sC*ratio,1.0/cosine);
let scale=select(prepared.dielectricMsTransmissionScale,prepared.dielectricMsReflectionScale,reflection);
response+=scale*factor*INVPI;
*pdf+=prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*prepared.dielectricMsProbability*ratio*0.5*INVPI;
}
}

${e?"    } ":""}
if(material.coatWeight>0.0){
response*=cG(prepared, ${e?"select(lightLocal.z, coatLightCosine, independentCoat)":"lightLocal.z"});
}
${e?`
if(independentCoat&includeProjectedCosine){response*=abs(lightLocal.z);}
`:""}

${i?`
if(${e?"select(reflection, coatReflection, independentCoat)":"reflection"} &(prepared.weights[OPENPBR_LOBE_COAT]>0.0)){
var ec=viewLocal;
var mY=lightLocal;
var coatHalf=U;
var coatViewHalf=viewHalf;
if(prepared.directionFrames){
ec= ${e?"select(openpbr_to_local(prepared.coatBasis, openpbr_to_world(prepared.basis, viewLocal)), prepared.coatViewLocal, independentCoat)":"openpbr_to_local(prepared.coatBasis, openpbr_to_world(prepared.basis, viewLocal))"};
mY=openpbr_to_local(prepared.coatBasis,lightDirection);
coatHalf=normalize(mY+ec);
if(coatHalf.z<0.0){coatHalf=-coatHalf;}
coatViewHalf=abs(dot(ec,coatHalf));
}

let oa=vec3f(ae(
coatViewHalf,
1.0/material.coatIor
));
var ea=material;
let lh=aH(material.coatRoughness,material.coatAnisotropy);
ea.alphaX=lh.x;
ea.alphaY=lh.y;
if(BH){
response+=prepared.weights[OPENPBR_LOBE_COAT]${e?" * select(1.0, max(coatLightCosine, 0.0), independentCoat & includeProjectedCosine)":""} *ai(
ea,
ec,
mY,
coatHalf,
oa,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_COAT]*lobePdf;
}
}
`:`
if(${e?"select(reflection, coatReflection, independentCoat)":"reflection"} &(prepared.weights[OPENPBR_LOBE_COAT]>0.0)){
let oa=vec3f(ae(
viewHalf,
1.0/material.coatIor
));
var ea=material;
let lh=aH(material.coatRoughness,material.coatAnisotropy);
ea.alphaX=lh.x;
ea.alphaY=lh.y;
if(BH){
response+=prepared.weights[OPENPBR_LOBE_COAT]${e?" * select(1.0, max(coatLightCosine, 0.0), independentCoat & includeProjectedCosine)":""} *ai(
ea,
viewLocal,
lightLocal,
U,
oa,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_COAT]*lobePdf;
}
}
`}

if(${e?"select(reflection, geometricReflection, independentCoat)":"reflection"} &(prepared.weights[OPENPBR_LOBE_FUZZ]>0.0)){
let wC=aM(
abs(viewLocal.z),
material.fuzzRoughness
);
response*=max(
vec3f(0.0),
vec3f(1.0-prepared.weights[OPENPBR_LOBE_FUZZ]*wC)
);
if(EH){
response+=prepared.weights[OPENPBR_LOBE_FUZZ]${e?" * select(1.0, max(lightLocal.z, 0.0), independentCoat & includeProjectedCosine)":""} *mg(
material,
viewLocal,
lightLocal,
&lobePdf
);
*pdf+=prepared.probabilities[OPENPBR_LOBE_FUZZ]*lobePdf;
}
}

return response* ${e?"select(select(1.0, abs(lightLocal.z), includeProjectedCosine), 1.0, independentCoat & includeProjectedCosine)":"select(1.0, abs(lightLocal.z), includeProjectedCosine)"};
}

fn openpbr_eval_prepared(
prepared:OpenPbrPreparedBsdf,
lightDirection:vec3f,
pdf:ptr<function,f32>
)->vec3f{
return jx(prepared,lightDirection,-1,pdf);
}

fn jx(
prepared:OpenPbrPreparedBsdf,
lightDirection:vec3f,
allowedLobe:i32,
pdf:ptr<function,f32>
)->vec3f{
return hc(prepared,lightDirection,allowedLobe,true,pdf);
}

fn qn(
prepared:OpenPbrPreparedBsdf,
lightDirection:vec3f,
pdf:ptr<function,f32>
)->vec3f{
return hc(prepared,lightDirection,-1,false,pdf);
}

${a?`fn nA(
prepared:OpenPbrPreparedBsdf,
lightDirection:vec3f,
)->vec3f{
var ignoredPdf=0.0;
return jx(prepared,lightDirection,-2,&ignoredPdf);
}

`:""}fn xU(
tangent:vec3f,
material:OpenPbrResolvedMaterial,
bF:vec3f,
normal:vec3f,
lightDirection:vec3f,
pdf:ptr<function,f32>
)->vec3f{
let prepared=ce(
tangent,
material,
bF,
normal
);
return openpbr_eval_prepared(prepared,lightDirection,pdf);
}

fn kC(
prepared:OpenPbrPreparedBsdf,cl:vec3f,
lightDirection:ptr<function,vec3f>,isTransmissionEvent:ptr<function,bool>,
aK:ptr<function,f32>,bh:ptr<function,bool>,
cQ:ptr<function,bool>,bc:ptr<function,u32>
)->bool{
let material=prepared.material;
let viewLocal=prepared.viewLocal;
var cI=cl.x;
let gj=cl.y;
let bi=cl.z;
*isTransmissionEvent=false;
*aK=1.0;
*bh=false;
*cQ=false;
*bc=u32(OPENPBR_LOBE_DIFFUSE);
*lightDirection=prepared.basis.normal;

var cdf:array<f32,OPENPBR_LOBE_COUNT>;
cdf[OPENPBR_LOBE_FUZZ]=prepared.probabilities[OPENPBR_LOBE_FUZZ];
${Ac.slice(1).map(n=>`cdf[${n}]=cdf[${n-1}]+prepared.probabilities[${n}];`).join(`
    `)}
if(cdf[OPENPBR_LOBE_SUBSURFACE]<=0.0){
return false;
}

var lightLocal:vec3f;
if((bi<cdf[OPENPBR_LOBE_FUZZ])|(
(bi>=cdf[OPENPBR_LOBE_TRANSMISSION])&(bi<cdf[OPENPBR_LOBE_DIFFUSE])
)){
let uU=bi<cdf[OPENPBR_LOBE_FUZZ];
*aK=select(
1.0,
material.fuzzRoughness,
uU
);
*cQ=!uU;
*bc=select(
u32(OPENPBR_LOBE_DIFFUSE),
u32(OPENPBR_LOBE_FUZZ),
uU
);
lightLocal=aI(vec2f(cI,gj));
}
${i?`
else if(bi<cdf[OPENPBR_LOBE_COAT]){
*aK=material.coatRoughness;
*bh=true;
*bc=u32(OPENPBR_LOBE_COAT);
var ec=viewLocal;
if(prepared.directionFrames){ec= ${e?"select(openpbr_to_local(prepared.coatBasis, openpbr_to_world(prepared.basis, viewLocal)), prepared.coatViewLocal, material.coatNormalEnabled)":"openpbr_to_local(prepared.coatBasis, openpbr_to_world(prepared.basis, viewLocal))"};}
var U=aw(
ec,

aH(material.coatRoughness,material.coatAnisotropy),
vec2f(cI,gj)
);
if(U.z<0.0){
U=-U;
}
lightLocal=normalize(reflect(-ec,U));
${e?`
if(material.coatNormalEnabled){

*lightDirection=openpbr_to_world(prepared.coatBasis,lightLocal);
return(lightLocal.z>0.0)&(dot(material.geometricNormal,*lightDirection)>0.0);
}
`:""}
if(prepared.directionFrames){lightLocal=openpbr_to_local(prepared.basis,openpbr_to_world(prepared.coatBasis,lightLocal));}
}
`:`
else if(bi<cdf[OPENPBR_LOBE_COAT]){
*aK=material.coatRoughness;
*bh=true;
*bc=u32(OPENPBR_LOBE_COAT);
var U=aw(
viewLocal,

aH(material.coatRoughness,material.coatAnisotropy),
vec2f(cI,gj)
);
if(U.z<0.0){
U=-U;
}
lightLocal=normalize(reflect(-viewLocal,U));
}
`}
else if(bi<cdf[OPENPBR_LOBE_SPECULAR]){
*aK=material.specularRoughness;
*bh=true;
*bc=select(
u32(OPENPBR_LOBE_SPECULAR),
u32(OPENPBR_LOBE_METAL),
bi<cdf[OPENPBR_LOBE_METAL]
);
let sP=bi<cdf[OPENPBR_LOBE_METAL];
let yG=(bi-cdf[OPENPBR_LOBE_COAT])/max(prepared.probabilities[OPENPBR_LOBE_METAL],1e-12);
if(sP&(yG<prepared.metalMsProbability)){
let z=cI;
let dS=sqrt(max(0.0,1.0-z*z));
let azimuth=TWOPI*gj;
lightLocal=vec3f(dS*cos(azimuth),dS*sin(azimuth),z);
}
else{
var U=aw(
viewLocal,
vec2f(material.alphaX,material.alphaY),
vec2f(cI,gj)
);
if(U.z<0.0){
U=-U;
}
lightLocal=normalize(reflect(-viewLocal,U));
}
}
else if(bi<cdf[OPENPBR_LOBE_TRANSMISSION]){
*aK=material.specularRoughness;
*bh=true;
*isTransmissionEvent=true;
*bc=u32(OPENPBR_LOBE_TRANSMISSION);

let DV=(bi-cdf[OPENPBR_LOBE_SPECULAR])/max(prepared.probabilities[OPENPBR_LOBE_TRANSMISSION],1e-12);
if((prepared.dielectricMsProbability>0.0)&(DV<prepared.dielectricMsProbability)){
let ratio=prepared.dielectricMsReflectionRatio;
let pH=cI<ratio;
var z:f32;
if(pH){z=min(cI/ratio,0.99999994);}
else{z=-min((cI-ratio)/(1.0-ratio),0.99999994);}
let dS=sqrt(max(0.0,1.0-z*z));
let azimuth=TWOPI*gj;
lightLocal=vec3f(dS*cos(azimuth),dS*sin(azimuth),z);
*isTransmissionEvent=!pH;
*bc=select(u32(OPENPBR_LOBE_TRANSMISSION),u32(OPENPBR_LOBE_SPECULAR),pH);
}
else{
var U=aw(
viewLocal,
vec2f(material.alphaX,material.alphaY),
vec2f(cI,gj)
);
if(U.z<0.0){
U=-U;
}
if(material.thinWalled){
let jA=normalize(reflect(-viewLocal,U));
lightLocal=vec3f(jA.xy,-jA.z);
}
else{
lightLocal=refract(
-viewLocal,
U,
prepared.material.relativeIor
);
if(dot(lightLocal,lightLocal)<=1e-8){
*isTransmissionEvent=false;
return false;
}
lightLocal=normalize(lightLocal);
}
}
}
else{
*aK=1.0;
*cQ=true;
*isTransmissionEvent=true;
*bc=u32(OPENPBR_LOBE_SUBSURFACE);
if(material.thinWalled){
let ve=cI>=0.5;
if(ve){
cI=(cI-0.5)*2.0;
}
else{
cI*=2.0;
}
lightLocal=aI(vec2f(cI,gj));
if(ve){
lightLocal.z=-lightLocal.z;
}
else{
*isTransmissionEvent=false;
}
}
else{
lightLocal=aI(vec2f(cI,gj));
lightLocal.z=-lightLocal.z;
}
}

*lightDirection=openpbr_to_world(prepared.basis,lightLocal);

if((lightLocal.z==0.0)|((lightLocal.z<0.0)!=*isTransmissionEvent)){
return false;
}
${e?`
if(material.coatNormalEnabled&
((dot(material.geometricNormal,*lightDirection)<=0.0)!=*isTransmissionEvent)){return false;}
`:""}
return true;
}

fn openpbr_sample_prepared(
prepared:OpenPbrPreparedBsdf,
cl:vec3f,
lightDirection:ptr<function,vec3f>,
pdf:ptr<function,f32>,
isTransmissionEvent:ptr<function,bool>,
aK:ptr<function,f32>,
bh:ptr<function,bool>,
cQ:ptr<function,bool>,
bc:ptr<function,u32>,
marginalPdf:ptr<function,f32>,
lM:ptr<function,vec3f>
)->vec3f{
*pdf=0.0;
*marginalPdf=0.0;
*lM=vec3f(0.0);

if(!prepared.material.thinWalled&
(abs(prepared.material.relativeIor-1.0)<=1e-6)&
(prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]>=1.0-1e-6)){
*lightDirection=openpbr_to_world(
prepared.basis,
-prepared.viewLocal
);
let rV=aW(prepared.material)
*cG(prepared, ${e?"select(-prepared.viewLocal.z, dot(prepared.coatBasis.normal, *lightDirection), prepared.material.coatNormalEnabled)":"-prepared.viewLocal.z"});
*pdf=1.0;
*marginalPdf=1.0;
*lM=rV;
*isTransmissionEvent=true;
*aK=0.0;
*bh=true;
*cQ=false;
*bc=u32(OPENPBR_LOBE_TRANSMISSION);
return rV;
}
if(!kC(prepared,cl,lightDirection,
isTransmissionEvent,aK,bh,
cQ,bc)){return vec3f(0.0);}
let response=openpbr_eval_prepared(prepared,*lightDirection,pdf);
*marginalPdf=*pdf;
*lM=response;
return response;
}

fn AO(
tangent:vec3f,
material:OpenPbrResolvedMaterial,
cl:vec3f,
bF:vec3f,
normal:vec3f,
lightDirection:ptr<function,vec3f>,
pdf:ptr<function,f32>,
isTransmissionEvent:ptr<function,bool>,
aK:ptr<function,f32>,
bh:ptr<function,bool>,
cQ:ptr<function,bool>,
bc:ptr<function,u32>,
marginalPdf:ptr<function,f32>
)->vec3f{
let prepared=ce(
tangent,
material,
bF,
normal
);
var lM=vec3f(0.0);
return openpbr_sample_prepared(
prepared,
cl,
lightDirection,
pdf,
isTransmissionEvent,
aK,
bh,
cQ,
bc,
marginalPdf,
&lM
);
}`}ph();const b_=`
fn aw(view:vec3f,alpha:vec2f,samplePoint:vec2f)->vec3f{
let tk=vec3f(alpha,1.0);
let cn=normalize(tk*view);
let vj=min(cn.z,1.0);
let lD=1.0+vj;
let me=(1.0-samplePoint.y)*lD;
let yM=samplePoint.y*lD;
let AN=me+(1.0-vj);
let dS=sqrt(max(0.0,AN*yM));
let azimuth=TWOPI*samplePoint.x;
let oO=vec3f(
cn.x+dS*cos(azimuth),
cn.y+dS*sin(azimuth),
me
);
return normalize(tk*oO);
}

fn sampling_ggx_ndf(sJ:vec3f,alpha:vec2f)->f32{
let iw=vec3f(
sJ.x/alpha.x,
sJ.y/alpha.y,
sJ.z
);
let denominator=dot(iw,iw);
return 1.0/(
PI*alpha.x*alpha.y*denominator*denominator
);
}

fn sampling_ggx_smith_g1(direction:vec3f,alpha:vec2f)->f32{
let fh=abs(direction.z);
if(fh<=1e-8){
return 0.0;
}
let jC=alpha*direction.xy;
let oP=dot(jC,jC)
/(fh*fh);
return 2.0/(1.0+sqrt(1.0+oP));
}

fn aE(cosine:f32)->f32{
let dF=clamp(1.0-cosine,0.0,1.0);
return pow(dF,5.0);
}

fn sampling_dielectric_fresnel(J:f32,cU:f32)->f32{
let jR=clamp(abs(J),0.0,1.0);
let mw=cU*cU
*max(0.0,1.0-jR*jR);
if(mw>=1.0){
return 1.0;
}

let pe=sqrt(max(0.0,1.0-mw));
let aZ=(jR-cU*pe)
/max(jR+cU*pe,1e-8);
let uN=(cU*jR-pe)
/max(cU*jR+pe,1e-8);
return 0.5*(
aZ*aZ+uN*uN
);
}

fn ha(samplePoint:vec2f)->vec2f{
let offset=2.0*samplePoint-vec2f(1.0);
if(offset.x==0.0&&offset.y==0.0){
return vec2f(0.0);
}

var radius:f32;
var angle:f32;
if(abs(offset.x)>abs(offset.y)){
radius=offset.x;
angle=0.25*PI*(offset.y/offset.x);
}
else{
radius=offset.y;
angle=0.5*PI-0.25*PI*(offset.x/offset.y);
}
return radius*vec2f(cos(angle),sin(angle));
}

fn aI(samplePoint:vec2f)->vec3f{
let ng=ha(samplePoint);
return vec3f(
ng,
sqrt(max(0.0,1.0-dot(ng,ng)))
);
}

fn aC(firstPdf:f32,secondPdf:f32)->f32{
let scale=max(firstPdf,secondPdf);
if(scale<=0.0){
return 0.0;
}
let normalized=vec2f(firstPdf,secondPdf)/scale;
let squared=normalized*normalized;
return squared.x/(squared.x+squared.y);
}

fn sampling_orthonormal_basis(
normal:vec3f,
tangent:ptr<function,vec3f>,
bitangent:ptr<function,vec3f>
){
let jH=select(-1.0,1.0,normal.z>=0.0);
let factor=-1.0/(jH+normal.z);
let xy=normal.x*normal.y*factor;
*tangent=vec3f(
1.0+jH*normal.x*normal.x*factor,
jH*xy,
-jH*normal.x
);
*bitangent=vec3f(
xy,
jH+normal.y*normal.y*factor,
-normal.y
);
}

fn sampling_spectral_rgb_filter(rgb:vec3f,channel:i32)->vec3f{
if(channel==0){
return rgb;
}
var filtered=vec3f(0.0);
filtered[channel-1]=rgb[channel-1];
return filtered;
}

fn sampling_cauchy_ior(
wavelength:f32,
ig:f32,
iv:f32,
wk:f32
)->f32{
if(wavelength==0.0||iv<=0.0){
return ig;
}

let FRAUNHOFER_C=656.3;
let FRAUNHOFER_D=587.6;
let FRAUNHOFER_F=486.1;
let lQ=1.0/(
1.0/(FRAUNHOFER_F*FRAUNHOFER_F)
-1.0/(FRAUNHOFER_C*FRAUNHOFER_C)
);
let rj=max(wk/iv,1e-6);
let xr=(ig-1.0)*lQ/rj;
let BY=ig
-xr/(FRAUNHOFER_D*FRAUNHOFER_D);
return BY+xr/(wavelength*wavelength);
}

fn gb(
ht:vec3f,
anisotropy:f32,
samplePoint:vec2f
)->vec3f{
var cosine:f32;
if(abs(anisotropy)<0.001){
cosine=1.0-2.0*samplePoint.y;
}
else{
let ratio=(1.0-anisotropy*anisotropy)
/(1.0+anisotropy-2.0*anisotropy*samplePoint.y);
cosine=(
ratio*ratio-1.0-anisotropy*anisotropy
)/(2.0*anisotropy);
}

let BD=sqrt(max(0.0,1.0-cosine*cosine));
let azimuth=TWOPI*samplePoint.x;
var tangent:vec3f;
var bitangent:vec3f;
sampling_orthonormal_basis(ht,&tangent,&bitangent);
return tangent*(BD*cos(azimuth))
+bitangent*(BD*sin(azimuth))
+ht*cosine;
}

fn bB(cosine:f32,anisotropy:f32)->f32{
let denominator=1.0+anisotropy*anisotropy
+2.0*anisotropy*cosine;
return INV4PI*(1.0-anisotropy*anisotropy)
/(denominator*sqrt(denominator));
}
`,x_=`
fn halton(Gp:u32,base:u32)->f32{
var index=Gp;
var factor=1.0;
var result=0.0;
while(index>0u){
factor/=f32(base);
result+=factor*f32(index%base);
index/=base;
}
return result;
}
`;function S_(i,e,t=!1){return`  if(${t?"false":"SAMPLING_PATTERN == 0 || SAMPLING_PATTERN == 1"}){
jitter=(sample2D(CAMERA_PIXEL)-0.5)/ ${i};
}${e?` else if(SAMPLING_PATTERN==2){
jitter=(vec2f(halton(am,2u),halton(am,3u))-0.5)/ ${i};
}`:""}`}const M_=`fn mr(ip:vec2f)->vec2f{
let p=2.0*ip-1.0;
let greater=abs(p.x)>abs(p.y);
let r=select(p.y,p.x,greater);
let theta=select(PI*(0.5-0.25*p.x/p.y),0.25*PI*p.y/p.x,greater);
return r*vec2f(cos(theta),sin(theta));
}

`,nn=400,mh=300,gh=[[[1.056,599.8,37.9,31],[.362,442,16,26.7],[-.065,501.1,20.4,26.2]],[[.821,568.8,46.9,40.5],[.286,530.9,16.3,31.1]],[[1.217,437,11.8,36],[.681,459,26,13.8]]],vh=[[3.2406,-1.5372,-.4986],[-.9689,1.8758,.0415],[.0557,-.204,1.057]];function _h(i){const e=gh.map(t=>{let a=0;for(const r of t){const n=(i-r[1])/(i<r[1]?r[2]:r[3]);a+=r[0]*Math.exp(-.5*n*n)}return a});return vh.map(t=>Math.max(0,t[0]*e[0]+t[1]*e[1]+t[2]*e[2]))}function w_(){const e=[0,0,0];for(let t=0;t<3e3;t++){const a=_h(nn+mh*(t+.5)/3e3);for(let r=0;r<3;r++)e[r]+=a[r]/3e3}return e.map(t=>Number((1/t).toFixed(6)))}const yh=w_();function A_(i){return _h(i).map((e,t)=>e*yh[t])}const jt=60,kr=mh/jt,Ec=3;function E_(){const e=[];for(let t=0;t<=Ec;t++){const a=[0];for(let r=0;r<jt;r++){let n=0;for(let s=0;s<20;s++){const o=A_(nn+(r+(s+.5)/20)*kr);n+=t===Ec?o[0]+o[1]+o[2]:o[t]}a.push(a[r]+n)}for(const r of a)e.push(Number((r/a[jt]).toFixed(7)))}return e}const C_=E_(),ji=500,Nr=25,bh=C_.map(i=>i.toFixed(7)).join(","),T_=i=>i.map(e=>`${e[0]}f*spectrumLobe(wavelength,${e[1]}f,${e[2]}f,${e[3]}f)`).join("+"),P_=`
fn spectrumLobe(wavelength:f32,mean:f32,below:f32,above:f32)->f32{
let t=(wavelength-mean)/select(above,below,wavelength<mean);
return exp(-0.5*t*t);
}
fn spectrumRgb(wavelength:f32)->vec3f{
let xyz=vec3f(${gh.map(T_).join(",")});
let rgb=mat3x3f(${[0,1,2].map(i=>vh.map(e=>`${e[i]}f`).join(",")).join(",")})*xyz;
return max(rgb,vec3f(0.0))*vec3f(${yh.map(i=>`${i}f`).join(",")});
}
fn spectrumIorWavelength(wavelength:f32)->f32{
if(wavelength>=${ji}.0){return wavelength;}
return ${ji}.0-${Nr}.0*(1.0-exp((wavelength-${ji}.0)/${Nr}.0));
}
const SPECTRUM_CDF=array<f32,${(jt+1)*4}>(${bh});
fn spectrumSample(distribution:u32,u:f32,pdf:ptr<function,f32>)->f32{
let first=distribution*${jt+1}u;
var low=0u;
var high=${jt}u;
while(high-low>1u){
let middle=(low+high)/2u;
if(SPECTRUM_CDF[first+middle]<=u){low=middle;}else{high=middle;}
}
let mass=SPECTRUM_CDF[first+low+1u]-SPECTRUM_CDF[first+low];
*pdf=mass/${kr}.0;
return ${nn}.0+${kr}.0*(f32(low)+(u-SPECTRUM_CDF[first+low])/mass);
}

fn cm(channel:u32,u:f32)->f32{
var pdf=0.0;
return spectrumIorWavelength(spectrumSample(channel,u,&pdf));
}
`,Ox=`
const float SPECTRUM_CDF[${(jt+1)*4}]=float[${(jt+1)*4}](${bh});

float cm(int channel,float u){
int first=channel*${jt+1};
int low=0;
int high=${jt};
while(high-low>1){
int middle=(low+high)/2;
if(SPECTRUM_CDF[first+middle]<=u){low=middle;}else{high=middle;}
}
float start=SPECTRUM_CDF[first+low];
float wavelength=${nn}.0+${kr}.0*(float(low)+(u-start)/(SPECTRUM_CDF[first+low+1]-start));
if(wavelength>=${ji}.0){return wavelength;}
return ${ji}.0-${Nr}.0*(1.0-exp((wavelength-${ji}.0)/${Nr}.0));
}
`,xh=4;function Sh(i=!1,e=!1){const t=rn(e),a=hh(i,"CatcherQueryState","catcherQueryState",{counts:"vec2f",candidate:"u32"},e),{counts:r,candidate:n}=a.refs;return a.declarations+`
const SHADOW_CATCHER_LIGHT_SAMPLES= ${xh}u;

fn sampleShadowCatcher(si:SurfaceInteraction,bounce:i32,path:ptr<function,Path>${i?", resume: bool":""})->vec2f{
let vw=-(*path).ray.d;
${i?`  if (!resume) {
`:""}  ${a.init("counts","vec2f(0.0)",!1,!1)}
${i?`${a.init("candidate","0u",!1,!1)} }var resumed=resume;
`:""}

if(rtUniform.shadowCatcherChoiceCount>0){
for(${i?"":"var candidate = 0u"}; ${n} <SHADOW_CATCHER_LIGHT_SAMPLES; ${n}++){
${i?`      if (!resumed) {
`:""}      var lightSample:LightSampleRec;
let qh=vec3f(sample2D(lightDim(${n},1u)),sample1D(lightDim(${n},0u)));
ij(
si.position,
qh,
rtUniform.shadowCatcherChoiceOffset,
rtUniform.shadowCatcherChoiceCount,
1.0,
&lightSample
);
let lightDir=lightSample.direction;
let cosThetaL=dot(si.normal,lightDir);
let uM=dot(si.normal,vw)*cosThetaL;
if(lightSample.pdf>0.0&&uM>=0.0){
if(dot(lightSample.emission,luminance)*abs(cosThetaL)>0.0){
var ray:Ray;
let origin=offsetSurfaceRay(si.position,si.faceNormal,lightDir,(*path).ray.o);
let distance=lightSample.dist-dot(origin-si.position,lightDir);
initRay(&ray,origin,lightDir);
${i?`          mq(ray,distance,si.triangleIndex,si.instanceIndex,2);
return ${r};
}
}
continue;
}
resumed=false;
let occluded= ${t}.occluded;
`:`          let occluded=intersectSceneShadow(ray,distance,si.triangleIndex,si.instanceIndex);
`}          ${r} +=vec2f(select(0.0,1.0,occluded),1.0);
${i?"":`        }
      }`}
}
}
(*path).fromEye=false;
return ${r};
}
`}Sh();const R_=`
fn textureLinear(tex:texture_2d<f32>,_uv:vec2f)->vec4f{

let size=vec2f(textureDimensions(tex,0));

let uv2f=_uv*size-vec2f(0.5);
let uvFloor=floor(uv2f);
let f=fract(uv2f);
let uv2i=vec2i(uvFloor);
let maximum=vec2i(size)-vec2i(1);

let s1=textureLoad(tex,clamp(uv2i+vec2i(0,0),vec2i(0),maximum),0);
let s2=textureLoad(tex,clamp(uv2i+vec2i(1,0),vec2i(0),maximum),0);
let s3=textureLoad(tex,clamp(uv2i+vec2i(0,1),vec2i(0),maximum),0);
let s4=textureLoad(tex,clamp(uv2i+vec2i(1,1),vec2i(0),maximum),0);

return mix(mix(s1,s2,f.x),mix(s3,s4,f.x),f.y);

}

fn fo(gY:vec3f)->vec2f{
var phi=atan2(-gY.z,-gY.x);
if(phi<0.0){
phi+=TWOPI;
}
let theta=acos(clamp(gY.y,-1.0,1.0));
return vec2f(phi*0.5*INVPI,theta*INVPI);
}

fn lK()->mat3x3f{
return mat3x3f(rtUniform.environmentRotation[0].xyz,rtUniform.environmentRotation[1].xyz,rtUniform.environmentRotation[2].xyz);
}

fn dm(worldDirection:vec3f)->vec2f{
return fo(transpose(lK())*worldDirection);
}

fn wF(u:f32,vOffset:ptr<function,i32>,pdf:ptr<function,vec2f>)->f32{
let size=vec2i(textureDimensions(envMap,0));

var left=0;
var right=size.y+1; 
while(left<right){
let mid=(left+right)>>1;
let s=textureLoad(envMapDistribution,vec2i(0,mid),0).x;
if(s<=u){
left=mid+1;
}else{
right=mid;
}
}
*vOffset=left-1;

let s0=textureLoad(envMapDistribution,vec2i(0,*vOffset),0).xy;
let s1=textureLoad(envMapDistribution,vec2i(0,*vOffset+1),0).xy;

(*pdf).y=s0.y;

return(f32(*vOffset)+(u-s0.x)/(s1.x-s0.x))/f32(size.y);
}

fn wE(u:f32,vOffset:i32,pdf:ptr<function,vec2f>)->f32{
let size=vec2i(textureDimensions(envMap,0));

var left=0;
var right=size.x+1; 
while(left<right){
let mid=(left+right)>>1;
let s=textureLoad(envMapDistribution,vec2i(1+mid,vOffset),0).x;
if(s<=u){
left=mid+1;
}else{
right=mid;
}
}
let tu=left-1;

let s0=textureLoad(envMapDistribution,vec2i(1+tu,vOffset),0).xy;
let s1=textureLoad(envMapDistribution,vec2i(1+tu+1,vOffset),0).xy;

(*pdf).x=s0.y;

return(f32(tu)+(u-s0.x)/(s1.x-s0.x))/f32(size.x);
}

fn envMapSolidAnglePdf(partialPdf:vec2f,v:f32)->f32{
if(!(v>0.0&&v<1.0)){return 0.0;}
let sinTheta=sin(min(v,1.0-v)*PI);
return partialPdf.x*partialPdf.y*INVPI2/(2.0*sinTheta);
}

fn tg(random:vec2f,uv:ptr<function,vec2f>,pdf:ptr<function,f32>)->vec3f{
var partialPdf:vec2f;
var vOffset:i32;

(*uv).y=wF(random.x,&vOffset,&partialPdf);
(*uv).x=wE(random.y,vOffset,&partialPdf);

let phi=(*uv).x*TWOPI;
let theta=(*uv).y*PI;
let cL=cos(theta);
let sinTheta=sin(theta);
let DD=cos(phi);
let Ee=sin(phi);

let dir=vec3f(-sinTheta*DD,cL,-sinTheta*Ee);

*pdf=envMapSolidAnglePdf(partialPdf,(*uv).y);

return lK()*dir;
}

fn envMapPdf(_uv:vec2f)->f32{
let size=vec2f(textureDimensions(envMap,0));

let GK=clamp(vec2i(_uv*size),vec2i(0),vec2i(size)-vec2i(1));

let AU=textureLoad(envMapDistribution,vec2i(1+GK.x,GK.y),0).y;
let AV=textureLoad(envMapDistribution,vec2i(0,GK.y),0).y;

return envMapSolidAnglePdf(vec2f(AU,AV),_uv.y);
}

`,I_=`
fn sphericalProjection(pos:vec3f)->vec2f{
let n=normalize(pos);
let theta=atan2(n.x,n.z)/(2.0*PI)+0.5;
let phi=acos(n.y)/PI;
return vec2f(theta,1.0-phi);
}
fn ko(pos:vec3f,normal:vec3f)->vec2f{
let dL=abs(normal);
var uv=vec2f(0.0);
if(dL.x>dL.y&&dL.x>dL.z){
uv=pos.yz;
}else if(dL.y>dL.x&&dL.y>dL.z){
uv=pos.xz;
}else{
uv=pos.xy;
}
return uv;
}

fn iP(pos:vec3f,normal:vec3f)->vec2f{
let theta=atan2(pos.z,pos.x)/(2.0*PI)+0.5;
return vec2f(theta,pos.y);
}

fn hA(fY:i32,pos:vec3f,normal:vec3f)->vec2f{
if(fY== ${Jt.triplanar}){
return ko(pos,normal);
}else if(fY== ${Jt.spherical}){
return sphericalProjection(pos);
}else if(fY== ${Jt.cylindrical}){
return iP(pos,normal);
}
return vec2f(0.0);
}
`,$i=8;function B_(i,e="",t=!1,a){const r=!t&&(i.hasVolumes?i.volumeMode==="singleBox":!i.hasAlpha&&i.spectral===!1&&!i.unifiedEditingQueries)?xv(i.continuation,!!i.hasVolumes):void 0,n=i.radianceCache,s=n?", atBounceLimit: bool":"",o=n?", atBounceLimit":"",l=n?", event + 1 >= select(eventLimit, min(eventLimit, bounceLimit + 1), isNotTransparent)":"",c=n?`  cacheBeginPath(true);
`:"",u=n?" + cacheTrainingBounces()":"",f=Y=>n?`zG(${Y}.li);`:"",d=!!i.sampleIndexedRandomJitter&&!0,h=i.materialHooks??{},p=!!i.radianceOutputs,v=h.graph?.precomputed!==void 0,m=i.maxPathEvents??Ga,y=i.hasVolumes?void 0:$f()?.compute(i),g=y?.enabled??!1,_=y?.maxDepth??20,b=y?.debugGroup??i.debugGroup??-1;let{compactVertices:x=!1,hasDisplacement:w,workgroupSize:S=$i,hasVolumes:M=!1,lightTracing:E=!1,photonMapping:P=!1,photonMaxDepth:T=20,hasAnisotropyDirections:R=!1,hasCoatNormals:B=!1,hasAlpha:U=!0,hasSceneAlpha:D=!0,blasLayoutMask:I=1,spectral:z,sceneCapabilities:C,dynamicEnvironment:$=!1,radianceOutputs:G=!1,materialCapabilities:F=Co,lightCapabilities:X}=i;const j=!M&&!!i.unifiedEditingQueries&&z===!1&&!U&&I===1&&x&&v&&!!h.graph?.opacity&&!g&&!E&&!P,Z=j&&(i.samplingPattern===0||i.samplingPattern===1),ce=rn(Z);if(j&&1+Math.max(1,xh)>8)throw new Error("Unified editing queries: catcher light samples exceed the query stages");R||=B;const we=U,ie=!!(i.rasterWindow||i.cameraProjectionInverse),fe=C===void 0||(C&ct.HAS_SHADOW_CATCHER)!==0,oe=i.shareSpectralPrefix??!1,_e={path:["Path","path"],si:["SurfaceInteraction","*si"],ma:["OpenPbrResolvedMaterial","*ma"],aux:["RayTraceAuxiliary","*outAux"],depth:["i32","depth"],event:["i32","event"],ignored:["bool","sampleIgnored"],opaque:["bool","isNotTransparent"],...ih},ue={..._e,si:["SurfaceInteraction","si"],ma:["OpenPbrResolvedMaterial","ma"],aux:["RayTraceAuxiliary","wavelengthAux"]},Re=wc(),Ue=Y=>"",He=(Y="si",le="ma",Le="path",ze="var path: Path;")=>`${Ue()}  if(${fe?`${Y}.hit&& ${le}.materialType==SHADOW_CATCHER`:"false"}){
(*outAux).isShadowCatcher=true;

(*outAux).albedo=vec3f(1.0);
(*outAux).normal=select(${Y}.normal,-${Y}.normal,dot(${Y}.normal,ray.d)>0.0);
${ze}
${Le}.ray=ray;
${Le}.fromEye=true;
(*outAux).shadowCounts=sampleShadowCatcher(${Y},0,&${Le}${j?", queryStage != 0u":""});
${j?`    if(${ce}.pending){continue;}
`:""}    

return vec4f(1.0);
}
else{
if(HAS_BEVEL&&rtUniform.bevel!=0){
if(${le}.bevel>0.0){
${Y}.normal=lN(${Y}, ${le}.bevel);
}
}

if(${Y}.hit&&(${le}.materialType==STANDARD|| ${le}.materialType==UNLIT)){
cY(&${Y},&${le},outAux);
}

(*outAux).isShadowCatcher=false;

}
`,de=He(),W=j?"querySurfaces[(rtUniform.loopUnrollGuard - 4u) & 1u]":"si",he=Z&&!0,xe=he?"queryMaterials[(rtUniform.loopUnrollGuard - 4u) & 1u]":"ma",H=he?"queryPaths[(rtUniform.loopUnrollGuard - 4u) & 1u]":"path",be=he?"var queryMaterials: array<OpenPbrResolvedMaterial, 2>;":"var ma: OpenPbrResolvedMaterial;",et=he?"var queryPaths: array<Path, 2>;":"var path: Path;";let pe=`
${t_}

${a_({hasVolumes:M,materialHooks:h,independentTextures:i.independentTextures,compactVertices:x,runtimeVertexLayout:i.runtimeVertexLayout,cameraProjectionInverse:i.cameraProjectionInverse,rasterWindow:ie,analyticLightStorage:i.analyticLightStorage,hasSceneAlpha:D,hasAnisotropyDirections:R,hasCoatNormals:B,lightCapabilities:X,caustics:E||P,radianceOutputs:p})}

${I_}

${lh({materialHooks:h,independentTextures:i.independentTextures,hasSceneAlpha:D,hasAnisotropyDirections:R,hasCoatNormals:B,caustics:E||P,hasTransmission:(F&Ua.transmission)!==0,hasMetalness:(F&Ua.metal)!==0})}

${m_({materialHooks:h,compactVertices:x,perInstanceBounds:i.perInstanceBounds,hasDisplacement:w,blasLayoutMask:I,hasAnisotropyDirections:R,hasCoatNormals:B,sceneIntersections:e,queryPoints:j})}
${v_}
${ie?`
fn rasterSize(local:vec2f)->vec2f{
return select(local,cameraUniform.rasterWindow.zw,cameraUniform.rasterWindow.z>0.0);
}
fn rasterPixel(local:vec2u)->vec2u{
return local+vec2u(cameraUniform.rasterWindow.xy);
}
`+fh("u32(rasterSize(rtUniform.outputSize).x)"):g_}
${R_}

${b_}${d?x_:""}
${P_}
${ph(R,B,h,p)}
${y_(i.emissiveInstanceIndices,!!h.graph?.emission,h.graph?.precomputed!==void 0)}

var<private>bounceIndex:u32=0u;

fn neeCandidateCount()->u32{
return u32(max(rtUniform.directLightCandidates,1));
}

fn uC(salt:u32)->f32{

if(SAMPLING_PATTERN==2){_=rand();}
let ml=ar.x+ar.y* ${ie?"u32(rasterSize(rtUniform.outputSize).x)":"u32(rtUniform.outputSize.x)"};
let key=ag(ag(ml,am),rtUniform.sequenceSeed);
let dimension=ag(samplingBounce,salt)^0xa511e9b3u;
return f32(cw(key^dimension)>>8u)*(1.0/16777216.0);
}

fn Cn(lightPdf:f32,scatteringPdf:f32)->f32{
let candidateCount=neeCandidateCount();
if(candidateCount<=1u){
return aC(lightPdf,scatteringPdf);
}
let weightedLightPdf=f32(candidateCount)*lightPdf;
return weightedLightPdf/
max(weightedLightPdf+scatteringPdf,1e-20);
}

fn gO(scatteringPdf:f32,lightPdf:f32)->f32{
let candidateCount=neeCandidateCount();
if(candidateCount<=1u){
return aC(scatteringPdf,lightPdf);
}
let weightedLightPdf=f32(candidateCount)*lightPdf;
return scatteringPdf/
max(scatteringPdf+weightedLightPdf,1e-20);
}

${E||P?Fv(g,E,P,_,b>=30,T):""}${y?.declarations??""}${P?`const CAUSTIC_LIGHT_TRACING=${E};
const CAUSTIC_MNEE=${g};
const CAUSTIC_MNEE_MAX_DEPTH=${_}u;
const CAUSTIC_PHOTON_MAX_DEPTH=${T}u;
`+Bv(b,!E&&(i.photonDirectSubset??!0)):""}${n?s0(3,Ao):""}${M?kv(i.volumeMode,E||P):""}${dh(R,B,E||P,y?.contribution,P,i.channelIndependentRis,h.graph?.precomputed!==void 0,j,Z,G,n,M)}
${Sh(j,Z)}
${j?__(Z,p)+`
`:""}

${r?Sv(r)+`
`:""}@group(3)@binding(0)var<storage,read_write>outColor:array<vec4f>;
@group(3)@binding(1)var<storage,read_write>outNormal:array<vec4f>;
@group(3)@binding(2)var<storage,read_write>outAlbedo:array<vec4f>;
${G?`@group(3) @binding(14) var<storage, read_write> outRadiance: array<vec4f>;
`:""}
${Io}
@group(3)@binding(3)var<storage,read_write>outShadowCatcher:array<ShadowCatcherAccumulation>;

fn jb(
gW:u32,
radiance:vec3f,
normal:vec3f
){
if(rtUniform.varianceMoments!=0){
let value=dot(radiance,luminance);
outNormal[gW]+=vec4f(value*value,0.0,0.0,1.0);
}
else{
outNormal[gW]+=vec4f(normal,1.0);
}
}

fn kp(gW:u32,value:f32){
outShadowCatcher[gW].moments+=vec4f(value,value*value,0.0,0.0);
}

struct RayTraceAuxiliary{

albedo:vec3f,
isShadowCatcher:bool,
normal:vec3f,
isBlank:bool,

shadowCounts:vec2f,
${p?`  
specularRadiance:vec3f,
`:""}  

guideTint:vec3f,
guideRemain:f32,
guideBlendAlbedo:vec3f,
guideBlendNormal:vec3f,
guideOwnNormal:vec3f,
}

${Xv(!!i.transmissionDenoisingGuides)}

${Lv}fn dk(ray:Ray,channel:i32)->vec4f{
let bg=gm(ray);
if(SPECTRAL){
return vec4f(sampling_spectral_rgb_filter(bg.rgb,channel),bg.a);
}
return bg;
}

fn ow(uv:vec2f,path:ptr<function,Path>,depth:ptr<function,i32>,si:ptr<function,SurfaceInteraction>,ma:ptr<function,OpenPbrResolvedMaterial>,outAux:ptr<function,RayTraceAuxiliary>,fM:ptr<function,bool>,exhausted:bool${j?", resume: bool":""}${s}){
${j?`  let matType=(*ma).materialType;
var shadeMaterial=false;if(!resume){
`:""}  samplingBounce=u32(max(*depth,0));
${j?"":"  let matType = (*ma).materialType;"}

let coverage=clamp((*ma).alpha,0.0,1.0);
*fM=(*si).hit&&bI(matType,(*path).fromEye)&&coverage<1.0&&(coverage<=0.0||cC(3u)>=coverage);
if((exhausted||(*path).hitLight)&&!*fM){(*path).abort=true;return;}
let isShadowCatcher= ${fe?"matType==SHADOW_CATCHER":"false"};
if(isShadowCatcher){
if((*path).fromEye){
(*si).hit=false;
}
else if(!*fM){

if(USE_ENVMAP){
if((*path).isNextRefraction){

let bg=dk(
(*path).ray,
(*si).spectralChannel
);
let df=select(gO((*path).scatteringPdf,
envMapPdf(dm((*path).ray.d))*rtUniform.envLightPmf),
1.0,(*path).scatteringIsDelta);
(*path).li+=df*(*path).beta*bg.rgb*bg.a;
(*path).alpha=max((*path).alpha,bg.a);
}
else{
let CP=dm((*path).ray.d);
var emission=textureLinear(envMap,CP).rgb;
if(SPECTRAL){
emission=sampling_spectral_rgb_filter(emission,(*si).spectralChannel);
}
(*path).li+=(*path).beta*emission*
gO((*path).scatteringPdf,envMapPdf(CP));
}
}
else{
let bg=dk(
(*path).ray,
(*si).spectralChannel
);
${M?"if (!(*path).volumeScattered) { ":""}(*path).li+=(*path).beta*bg.rgb*bg.a;${M?" }":""}
}
(*path).abort=true;
return;
}
}
if(!(*si).hit){
if(!(*si).albedoSampled){ey(si,outAux);}

let bg=dk(
(*path).ray,
(*si).spectralChannel
);
if((*path).fromEye){

(*path).li=(*path).beta*bg.rgb*bg.a;
(*path).alpha=bg.a;

(*outAux).isBlank=bg.a<0.001||
(USE_BACKGROUND&&!USE_BACKGROUND_MAP);
}
else{
let cam=dr(uv);
let towardsCam=dot(cam.d,(*path).ray.d)>0.0;
if(rtUniform.transmissiveOutputAlphaMin<1.0){
if(towardsCam){
(*path).alpha=max((*path).alpha,bg.a);
}else{
(*path).alpha=1.0;
}
}
if(!USE_ENVMAP){

if(towardsCam${M?" && !(*path).volumeScattered":""}){

(*path).li+=(*path).beta*
gO((*path).scatteringPdf,1.0)*bg.rgb;
}
}
}
(*path).abort=true;
return;
}

if(*fM){

(*path).ray=ck((*path).ray,*si);
}
else if((matType==STANDARD||matType==UNLIT)){
if(rtUniform.transmissiveOutputAlphaMin<1.0){

let outputAlpha=max(1.0-(*ma).transmissionWeight,1.0-pow(1.0-rtUniform.transmissiveOutputAlphaMin,f32(*depth)));
(*path).alpha=max(outputAlpha,(*path).alpha);
}
bounceIndex=u32(max(*depth,0));
${j?"    shadeMaterial = true;":`    lv(si,ma,path${o});`}
}

${j?`  }
if(resume||shadeMaterial){
lv(si,ma,path,resume${o});
if(${ce}.pending){return;}
}
`:""}  if(!(*si).albedoSampled&&!(*fM)){
tY(si,ma,outAux,*depth);
}

if(USE_RR){
if(*depth>=select(2,RR_MAX,(*path).scatteringMediumEntered)&&!(*fM)){
let te=(*path).beta;

let sT=max(max(te.x,te.y),te.z);
let q:f32=max(0.0,1.0-sT);
if(sample1D(bf(RUSSIAN_ROULETTE))<q){

if(!(*si).albedoSampled){ey(si,outAux);}
(*path).alpha=1.0;
(*path).abort=true;
}
else{
(*path).beta/=1.0-q;
}
}
}
if((*path).abort){
return;
}
}

${Ev(E||P)}
fn hq(path:ptr<function,Path>,depth:ptr<function,i32>,si:ptr<function,SurfaceInteraction>,ma:ptr<function,OpenPbrResolvedMaterial>,sampleIgnored:bool){
if(SPECTRAL){

if((*ma).transmissionWeight>0.001){
(*ma).specularIor=sampling_cauchy_ior(
(*si).wavelength,
(*ma).specularIor,
(*ma).transmissionDispersionScale,
(*ma).dispersionAbbeNumber
);
}
}

if(sampleIgnored&&(*path).fromEye){
return;
}

lw(path,(*si).spectralChannel,select(INF,(*si).rayT,(*si).hit));

if(USE_ENVMAP){
if(!(*si).hit){${E||P?`
if(causticHitOwned(*path,false,true)){(*path).abort=true;return;}`:""}
if((*path).isNextRefraction){

let bg=dk(
(*path).ray,
(*si).spectralChannel
);
let df=select(gO((*path).scatteringPdf,
envMapPdf(dm((*path).ray.d))*rtUniform.envLightPmf),
1.0,(*path).scatteringIsDelta);
(*path).li+=df*(*path).beta*bg.rgb*bg.a;
(*path).alpha=max((*path).alpha,bg.a);
(*path).abort=true;
return;
}
let _uv=dm((*path).ray.d);
var emission=textureLinear(envMap,_uv).rgb;
let misWeight=gO(
(*path).scatteringPdf,
envMapPdf(_uv)*rtUniform.envLightPmf
);
if(SPECTRAL){
emission=sampling_spectral_rgb_filter(emission,(*si).spectralChannel);
}

if(!USE_BACKGROUND){
(*path).alpha=1.0;
}
(*path).li+=(*path).beta*emission*misWeight;
(*path).abort=true;
}
}

*depth+=select(1,0,sampleIgnored);
}

${i.cameraProjectionInverse?`
fn dr(coord:vec2f)->Ray{

let origin=cameraUniform.projectionInv*vec4f(coord*2.0-1.0,-1.0,1.0);
let center=cameraUniform.projectionInv*vec4f(coord*2.0-1.0,1.0,1.0);
let direction=center.xyz*origin.w-origin.xyz*center.w;
var cam:Ray;
initRay(&cam,(cameraUniform.viewInv*vec4f(origin.xyz/origin.w,1.0)).xyz,
normalize((cameraUniform.viewInv*vec4f(direction,0.0)).xyz));
return cam;
}
`:`fn dr(coord:vec2f)->Ray{
let origin=cameraUniform.viewProjectionInv*vec4f(coord*2.0-1.0,-1.0,1.0);
let center=cameraUniform.viewProjectionInv*vec4f(coord*2.0-1.0,1.0,1.0);
var cam:Ray;
initRay(&cam,origin.xyz/origin.w,normalize(center.xyz*origin.w-origin.xyz*center.w));

return cam;
}`}

fn mR(radius:f32,xi:f32)->vec2f{
var x=0.25;
for(var iteration=0;iteration<10;iteration++){
let x2=x*x;
let x3=x2*x;
let nt=1.0-x;
let value=10.0*x2-20.0*x3+15.0*x2*x2-
4.0*x2*x3-xi;
let pP=20.0*x*nt*nt*nt;
if(abs(value)<1e-6||pP==0.0){break;}
x=clamp(x-value/pP,0.0,1.0);
}
let kU=x*radius;
return vec2f(kU,sqrt(max(radius*radius-kU*kU,0.0)));
}

fn bevelCubicPdf(radius:f32,hr:f32)->f32{
if(hr>=radius){return 0.0;}
let falloff=radius-hr;
return falloff*falloff*falloff;
}

fn lN(source:SurfaceInteraction,radius:f32)->vec3f{
var geometricNormal=source.faceNormal;
if(dot(geometricNormal,source.vertexNormal)<0.0){
geometricNormal=-geometricNormal;
}
var tangent:vec3f;
var bitangent:vec3f;
sampling_orthonormal_basis(geometricNormal,&tangent,&bitangent);
var normalSum=vec3f(0.0);

for(var jF=0;jF<BEVEL_SAMPLES;jF++){
let ue=sample2D(CAMERA_BEVEL_BASE+u32(jF));
var cK=ue.x;
let tc=ue.y;
var dG=geometricNormal;
var gz=tangent;
var eK=bitangent;
var gV=0.5;
var jz=0.25;
var hy=0.25;
if(cK<0.5){
cK*=2.0;
}
else if(cK<0.75){
let qA=dG;
dG=gz;
gz=qA;
gV=0.25;
jz=0.5;
cK=(cK-0.5)*4.0;
}
else{
let qA=dG;
dG=eK;
eK=qA;
gV=0.25;
hy=0.5;
cK=(cK-0.75)*4.0;
}

let hP=mR(radius,tc);
let phi=TWOPI*cK;
let wv=hP.x*
(cos(phi)*gz+sin(phi)*eK);
var ray:Ray;
initRay(
&ray,
source.position+dG*hP.y+wv,
-dG
);
var hit:SurfaceInteraction;
intersectSceneBevel(
ray,
&hit,
source.instanceIndex,
max(2.0*hP.y,EPS)
);
if(!hit.hit){continue;}

let nD=gV*abs(dot(dG,hit.faceNormal));
let qp=jz*abs(dot(gz,hit.faceNormal));
let mj=hy*abs(dot(eK,hit.faceNormal));
var weight=nD/max(
nD*nD+qp*qp+
mj*mj,
1e-8
);
weight*=bevelCubicPdf(radius,distance(hit.position,source.position))/
max(bevelCubicPdf(radius,hP.x),1e-8);
normalSum+=weight*hit.vertexNormal;
}

if(dot(normalSum,normalSum)<=1e-12){return source.normal;}
let lB=normalize(normalSum);
let result=source.normal+lB-source.vertexNormal;
if(dot(result,result)>1e-12){return normalize(result);}
return source.normal;
}

${oe?Cv(!g,p)+Ls("spSurface",_e)+Ls("spFlat",ue):""}${p?`fn finalizeRadianceSplit(path:ptr<function,Path>,outAux:ptr<function,RayTraceAuxiliary>){
(*outAux).specularRadiance=cv+
((*path).li-ds)*hz;
}

`:""}fn cW(uv:vec2f,si:ptr<function,SurfaceInteraction>,ray:Ray,ma:ptr<function,OpenPbrResolvedMaterial>,outAux:ptr<function,RayTraceAuxiliary>,initialQuery:bool)->vec4f{
var path:Path;
path.ray=ray;
path.li=vec3f(0.0);
path.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
path.beta=vec3f(1.0);
path.fromEye=true;
path.scatteringPdf=0.0;
path.scatteringIsDelta=false;
path.isNextRefraction=false;
path.abort=false;
${p?`  resetRadianceSplit();
`:""}
${n&&oe?"":`${n?`  cacheBeginPath((*si).spectralChannel == 0);
`:""}  let bounceLimit=max(rtUniform.bounces,0)${u};
let eventLimit=min(bounceLimit* ${yi}, ${m});
`}  var depth=0;
var sampleIgnored=false;
var isNotTransparent=false;
${oe?`  let spSlot=uX;uX++;
if(ch&&spChannel>1&&fI[spSlot].ready){return yg(spSlot,outAux);}
var spEvent=0;var spResume=false;
if(ch&&spChannel>1&&il==spSlot){
var event=0;
${Ds("spSurface",_e)}
spEvent=event;spResume=true;uY(&path,si);
}else if(vt){(*si).spectralChannel=select(spChannel,0,ch);(*si).wavelength=mz;}
`:""}${n&&oe?`  cacheBeginPath((*si).spectralChannel==0||spResume);
let bounceLimit=max(rtUniform.bounces,0)${u};
let eventLimit=min(bounceLimit* ${yi}, ${m});
if(spResume){cacheDiscardPath();}
`:""}  

for(var event= ${oe?"spEvent":"0"};event<=eventLimit;event++){
${v?er(oe?"!spResume && ((event != 0) | initialQuery)":"(event != 0) | initialQuery","intersectScene(path.ray, si, depth, event != 0, path.isNextRefraction, false);","ma","(*si)","select(u32(depth), u32(depth + 1), (event != 0) & !sampleIgnored)",h,"(*si).hit & (event < eventLimit)"):`if(${oe?"!spResume && ((event != 0) | initialQuery)":"(event != 0) | initialQuery"}){
intersectScene(path.ray,si,depth,event!=0,path.isNextRefraction,false);
${Wt("ma","(*si)",h)}
}`}
if(event==0){
if(initialQuery&(*si).hit&((*ma).materialType==STANDARD)){
cY(si,ma,outAux);
}
isNotTransparent=((*ma).transmissionWeight<0.001)&((*ma).subsurfaceWeight<0.001)&((*ma).alpha>0.99);
}else{${oe?`
if(ch&&(*ma).transmissionWeight>0.001&&hI(*ma)){
${Os("spSurface",_e)}
il=spSlot;uY(&path,si);
${n?`        cacheDiscardPath();
`:""}      }`:""}
hq(&path,&depth,si,ma,sampleIgnored);
}
${oe?`    spResume = false;
`:""}    if(path.abort|(event>=eventLimit)){break;}
ow(uv,&path,&depth,si,ma,outAux,&sampleIgnored,isNotTransparent&(depth>bounceLimit)${j?", false":""}${l});
if(path.abort){break;}
}

${n?`  ${f("path")}
`:""}${p?`  finalizeRadianceSplit(&path, outAux);
`:""}  return ${oe?"spFinish(spSlot, vec4f(path.li, path.alpha), *outAux)":"vec4f(path.li, path.alpha)"};
}

fn jU(uv:vec2f,si:ptr<function,SurfaceInteraction>,ray:Ray,ma:ptr<function,OpenPbrResolvedMaterial>,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
${we?`let coverage=clamp((*ma).alpha,0.0,1.0);

let split=(*si).hit&bI((*ma).materialType,true)&(coverage<1.0);
var vn=ray;
var zV=*si;
var zU=*ma;
var iL=*outAux;
if(split){
vn=ck(vn,*si);
zV.albedoSampled=false;
}
var back:vec4f;
var backAux:RayTraceAuxiliary;

let CE=select(1u,rtUniform.loopUnrollGuard>>1u,split&(coverage>0.0));
for(var BW=0u;BW<CE;BW++){
let result=cW(uv,&zV,vn,&zU,&iL,split&(BW==0u));
if(!split|(coverage<=0.0)){*outAux=iL;return result;}
if(BW==0u){
back=result;backAux=iL;
zV=*si;zU=*ma;zU.alpha=1.0;
vn=ray;iL=*outAux;
}else{
(*outAux).albedo=mix(backAux.albedo,iL.albedo,coverage);
let bC=mix(backAux.normal,iL.normal,coverage);
(*outAux).normal=select(vec3f(0.0),normalize(bC),dot(bC,bC)>1e-12);
(*outAux).isBlank=backAux.isBlank&iL.isBlank;
(*outAux).isShadowCatcher=backAux.isShadowCatcher&iL.isShadowCatcher;
(*outAux).shadowCounts=mix(backAux.shadowCounts,iL.shadowCounts,coverage);
${p?`      (*outAux).specularRadiance=mix(backAux.specularRadiance,iL.specularRadiance,coverage);
`:""}      return mix(back,result,coverage);
}
}
return vec4f(0.0);`:"return cW(uv,si,ray,ma,outAux,false);"}
}

${M?$v(we,i.volumeMode,m,oe,h,Ue(),p,t||b>=0,r):z===!1&&we?`fn integrator(uv:vec2f,ray:Ray,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
${Re}
var primarySi:SurfaceInteraction;
var primaryMa:OpenPbrResolvedMaterial;
var AX:RayTraceAuxiliary;
var primaryReady=false;
var query=true;
var split=false;
var coverage=1.0;
var front=false;
var back:vec4f;
var backAux:RayTraceAuxiliary;
var path:Path;path.ray=ray;
path.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
path.beta=vec3f(1.0);path.fromEye=true;
${p?`  resetRadianceSplit();
`:""}${c}  let bounceLimit=max(rtUniform.bounces,0)${u};
let eventLimit=min(bounceLimit* ${yi}, ${m});
var event=0;var depth=0;var sampleIgnored=false;
var isNotTransparent=false;

for(var step=0;step<(${m} +1)*2+2;step++){
${v?er("query","intersectScene(path.ray, &si, depth, event != 0, path.isNextRefraction, !primaryReady);","&ma","si","select(u32(depth), u32(depth + 1), (event != 0) & !sampleIgnored)",h,"si.hit & (event < eventLimit)"):`if(query){
intersectScene(path.ray,&si,depth,event!=0,path.isNextRefraction,!primaryReady);
${Wt("&ma","si",h)}
}`}
query=true;
if(!primaryReady){
${de}
primarySi=si;primaryMa=ma;AX=*outAux;
primaryReady=true;
coverage=clamp(ma.alpha,0.0,1.0);
split=si.hit&bI(ma.materialType,true)&(coverage<1.0);
if(split){
path.ray=ck(path.ray,si);
si.albedoSampled=false;
continue;
}
}else if((event==0)&!front&split){
if(si.hit&(ma.materialType==STANDARD)){
cY(&si,&ma,outAux);
}
}
if(event==0){
isNotTransparent=(ma.transmissionWeight<0.001)&(ma.subsurfaceWeight<0.001)&(ma.alpha>0.99);
}else{
hq(&path,&depth,&si,&ma,sampleIgnored);
}
if(!path.abort&(event<eventLimit)){
ow(uv,&path,&depth,&si,&ma,outAux,&sampleIgnored,isNotTransparent&(depth>bounceLimit)${j?", false":""}${l});
}
if(path.abort|(event>=eventLimit)){
${n?`      ${f("path")}
`:""}      let result=vec4f(path.li,path.alpha);
${p?`      finalizeRadianceSplit(&path, outAux);
`:""}      if(!split|(coverage<=0.0)){return result;}
if(front){
(*outAux).albedo=mix(backAux.albedo,(*outAux).albedo,coverage);
let bC=mix(backAux.normal,(*outAux).normal,coverage);
(*outAux).normal=select(vec3f(0.0),normalize(bC),dot(bC,bC)>1e-12);
(*outAux).isBlank=backAux.isBlank&(*outAux).isBlank;
(*outAux).isShadowCatcher=backAux.isShadowCatcher&(*outAux).isShadowCatcher;
(*outAux).shadowCounts=mix(backAux.shadowCounts,(*outAux).shadowCounts,coverage);
${p?`        (*outAux).specularRadiance=mix(backAux.specularRadiance,(*outAux).specularRadiance,coverage);
`:""}        return mix(back,result,coverage);
}
back=result;backAux=*outAux;
front=true;query=false;event=0;depth=0;sampleIgnored=false;
si=primarySi;ma=primaryMa;ma.alpha=1.0;*outAux=AX;
path=Path();path.ray=ray;path.beta=vec3f(1.0);path.fromEye=true;
${p?`      resetRadianceSplit();
`:""}${n?`      cacheBeginPath(true);
`:""}      path.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
}else{event++;}
}
return vec4f(0.0);
}
`:z===!1&&!we?`fn integrator(uv:vec2f,ray:Ray,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
${j?wc(W,"var querySurfaces: array<SurfaceInteraction, 2>;",be):Re}
${et}
${H}.ray=ray;
${H}.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
${H}.beta=vec3f(1.0);
${H}.fromEye=true;
${p?`  resetRadianceSplit();
`:""}${c}  let bounceLimit=max(rtUniform.bounces,0)${u};
let eventLimit=min(bounceLimit* ${yi}, ${m});
var isNotTransparent=false;
var depth=0;
var sampleIgnored=false;

${r?Qf(r):"  for (var event = 0; event <= eventLimit; event++) {"}
${j?`
${ce}.ray= ${H}.ray;
${ce}.maximum=RAY_MAX_DISTANCE;
${ce}.triangle= ${W}.triangleIndex;
${ce}.instance= ${W}.instanceIndex;
${ce}.kind=0;

for(var queryStage=0u;queryStage<rtUniform.loopUnrollGuard*2u;queryStage++){
let shadow=queryStage!=0u;
${ce}.occluded=vE(${ce}.ray,&${W},
select(depth,1,shadow),(event!=0)||shadow,!shadow&& ${H}.isNextRefraction,
!shadow&&event==0,select(0,1,shadow), ${ce}.maximum,
${ce}.triangle, ${ce}.instance);
if(!shadow){
mx_vertex(true,&${xe},&${W},select(u32(depth),u32(depth+1),(event!=0)&!sampleIgnored), ${W}.hit&(event<eventLimit));
}
${ce}.pending=false;
${h.materialXNormals?`      if(!shadow){materialx_normal(&${W});}`:""}
if(${ce}.kind!=1){
`:`    ${v?er("true",`intersectScene(${H}.ray,&${W},depth,event!=0, ${H}.isNextRefraction,event==0);`,`&${xe}`,"si","select(u32(depth), u32(depth + 1), (event != 0) & !sampleIgnored)",h,`${W}.hit&(event<eventLimit)`):`intersectScene(${H}.ray,&${W},depth,event!=0, ${H}.isNextRefraction,event==0);
${Wt(`&${xe}`,"si",h)}`}
`}
if(event==0){
${He(W,xe,H,et)}
isNotTransparent= ${xe}.transmissionWeight<0.001&& ${xe}.subsurfaceWeight<0.001&& ${xe}.alpha>0.99;
}else{
hq(&${H},&depth,&${W},&${xe},sampleIgnored);
}
if(${H}.abort||event>=eventLimit){ ${j?`${n?f(H)+" ":""}${p?`finalizeRadianceSplit(&${H},outAux);`:""} return vec4f(${H}.li, ${H}.alpha);`:"break;"} }
${j?"      }":""}
ow(uv,&${H},&depth,&${W},&${xe},outAux,&sampleIgnored,isNotTransparent&&depth>bounceLimit${j?", queryStage != 0u":""}${l});
${j?`      if(${ce}.pending){continue;}`:""}
${r?Jf(r)+`
`:""}    if(${H}.abort){ ${j?`${n?f(H)+" ":""}${p?`finalizeRadianceSplit(&${H},outAux);`:""} return vec4f(${H}.li, ${H}.alpha);`:"break;"} }
${j?`      break;
}`:""}
}
${n?`  ${f(H)}
`:""}${p?`  finalizeRadianceSplit(&${H},outAux);
`:""}  return vec4f(${H}.li, ${H}.alpha);
}
`:z===!0&&!we?`
fn integrator(uv:vec2f,ray:Ray,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
${Re}
var primarySi:SurfaceInteraction;
var primaryMa:OpenPbrResolvedMaterial;
var primaryReady=false;
var path:Path;path.ray=ray;
${n?"var":"let"} bounceLimit=max(rtUniform.bounces,0);
${n?"var":"let"} eventLimit=min(bounceLimit* ${yi}, ${m});
var depth=0;var event=0;var sampleIgnored=false;
var isNotTransparent=false;
var wavelengthIndex=0;
let bd=rtUniform.dispersionWavelengths==1;
var fc=false;
var fp=0;
var wavelengthSample=0.0;
var wavelengthRngState:vec4u;
var wavelengthHashedCounter=0u;
var wavelengthAux:RayTraceAuxiliary;
var color=vec3f(0.0);var alpha=0.0;
var dU=vec3f(0.0);
var dV=vec3f(0.0);
${p?`  var cA=vec3f(0.0);
`:""}  var jc=true;

let stepLimit=min((${m} +1)*3,i32(rtUniform.loopUnrollGuard* ${Math.ceil((m+1)*3/4)}u));
for(var step=0;step<stepLimit;step++){
${v?er("!primaryReady | ((event != 0) & !path.abort)","intersectScene(path.ray, &si, depth, event != 0, path.isNextRefraction, !primaryReady);","&ma","si","select(0u, select(u32(depth), u32(depth + 1), !sampleIgnored), event != 0)",h,"si.hit & (event < eventLimit)"):`if(!primaryReady|((event!=0)&!path.abort)){
intersectScene(path.ray,&si,depth,event!=0,path.isNextRefraction,!primaryReady);
${Wt("&ma","si",h)}
}`}
if(event==0){
if(!primaryReady){
${de}
primarySi=si;primaryMa=ma;primaryReady=true;
fc=si.hit&(ma.transmissionWeight>0.001)&(ma.transmissionDispersionScale>0.001);
wavelengthSample=sample1D(CAMERA_WAVELENGTH);
if(bd){
fp=min(i32(floor(wavelengthSample*3.0)),2);
wavelengthSample=fract(wavelengthSample*3.0);
}
wavelengthRngState=s0;wavelengthHashedCounter=hashedCounter;
}
si=primarySi;ma=primaryMa;wavelengthAux=*outAux;
${p?`      wavelengthAux.specularRadiance=vec3f(0.0);
resetRadianceSplit();
`:""}      if(!bd){
s0=wavelengthRngState;hashedCounter=wavelengthHashedCounter;samplingBounce=0u;
wavelengthAux.isBlank=false;wavelengthAux.isShadowCatcher=false;
}
si.wavelength=0.0;si.spectralChannel=0;
if(!bd|fc){
let channel=select(wavelengthIndex,fp,bd);
si.spectralChannel=channel+1;
si.wavelength=cm(u32(channel),wavelengthSample);
${oe?`        Cx(channel+1,si.wavelength,hI(ma));
if(ch){si.spectralChannel=0;}
`:""}        ma.specularIor=sampling_cauchy_ior(si.wavelength,ma.specularIor,
ma.transmissionDispersionScale,ma.dispersionAbbeNumber);
}
path=Path();path.ray=ray;path.beta=vec3f(1.0);path.fromEye=true;
path.alpha=select(1.0,0.0,rtUniform.transmissiveOutputAlphaMin<1.0);
${n?`      cacheBeginPath(si.spectralChannel==0);
bounceLimit=max(rtUniform.bounces,0)${u};
eventLimit=min(bounceLimit* ${yi}, ${m});
`:""}      depth=0;sampleIgnored=false;
isNotTransparent=(ma.transmissionWeight<0.001)&(ma.subsurfaceWeight<0.001)&(ma.alpha>0.99);
${oe?`      if(ch&&wavelengthIndex>0&&il==0){
${Ds("spFlat",ue)}
uY(&path,&si);
${n?`        cacheDiscardPath();
`:""}      }
}
if(event>0&&!path.abort){
if(ch&&ma.transmissionWeight>0.001&&hI(ma)){
${Os("spFlat",ue)}
il=0;uY(&path,&si);
${n?`        cacheDiscardPath();
`:""}      }
hq(&path,&depth,&si,&ma,sampleIgnored);
}`:`    }else if(!path.abort){
hq(&path,&depth,&si,&ma,sampleIgnored);
}`}
if(!path.abort&(event<eventLimit)){
ow(uv,&path,&depth,&si,&ma,&wavelengthAux,&sampleIgnored,isNotTransparent&(depth>bounceLimit)${j?", false":""}${l});
}
if(path.abort|(event>=eventLimit)){
${n?`      ${f("path")}
`:""}${p?`      finalizeRadianceSplit(&path, &wavelengthAux);
`:""}      let result=vec4f(path.li,path.alpha);
if(bd){
*outAux=wavelengthAux;
let scale=select(1.0,3.0,fc);
${p?`        (*outAux).specularRadiance*=scale;
`:""}        return vec4f(result.rgb*scale,result.a);
}
${oe?`      if(ch){
(*outAux).isBlank=wavelengthAux.isBlank;

(*outAux).albedo=(wavelengthAux.albedo+wavelengthAux.albedo+wavelengthAux.albedo)/3.0;
(*outAux).normal=(wavelengthAux.normal+wavelengthAux.normal+wavelengthAux.normal)/3.0;
${p?`        (*outAux).specularRadiance=wavelengthAux.specularRadiance;
`:""}        return result;
}
`:""}${p?`      cA+=wavelengthAux.specularRadiance;
`:""}      color+=result.rgb;alpha=max(alpha,result.a);
dU+=wavelengthAux.albedo;
dV+=wavelengthAux.normal;
jc=jc&wavelengthAux.isBlank;
wavelengthIndex++;
if(wavelengthIndex>=3){
(*outAux).albedo=dU/3.0;
(*outAux).normal=dV/3.0;
(*outAux).isBlank=jc;
${p?`        (*outAux).specularRadiance=cA;
`:""}        return vec4f(color,alpha);
}
event=0;
}else{event++;}
}
return vec4f(0.0);
}
`:`fn integrator(uv:vec2f,ray:Ray,outAux:ptr<function,RayTraceAuxiliary>)->vec4f{
${Re}
intersectScene(ray,&si,0,false,false,true);
${Wt("&ma","si",h)}
${de}
if(SPECTRAL){

var CJ=vec3f(0.0);
var alpha=0.0;
var dU=vec3f(0.0);
var dV=vec3f(0.0);
${p?`      var cA=vec3f(0.0);
`:""}      var jc=true;
var si2=si;
var ma2=ma;
var wavelengthSample=sample1D(CAMERA_WAVELENGTH);
let wavelengthRngState=s0;
let wavelengthHashedCounter=hashedCounter;
let bd=rtUniform.dispersionWavelengths==1;
let fc=si.hit&&
ma.transmissionWeight>0.001&&
ma.transmissionDispersionScale>0.001;
let wavelengthCount=select(3,1,bd);
var fp=0;
if(bd){

fp=min(i32(floor(wavelengthSample*3.0)),2);
wavelengthSample=fract(wavelengthSample*3.0);
}
for(var i=0;i<wavelengthCount;i++){

if(!bd){
s0=wavelengthRngState;
hashedCounter=wavelengthHashedCounter;
samplingBounce=0u;
}
si.wavelength=0.0;
si.spectralChannel=0;
if(!bd||fc){
let channel=select(i,fp,bd);
si.spectralChannel=channel+1;
si.wavelength=cm(u32(channel),wavelengthSample);
${oe?`          Cx(channel+1,si.wavelength,hI(ma));
if(ch){si.spectralChannel=0;}
`:""}          ma.specularIor=sampling_cauchy_ior(
si.wavelength,
ma.specularIor,
ma.transmissionDispersionScale,
ma.dispersionAbbeNumber
);
}
var wavelengthAux:RayTraceAuxiliary;
if(bd){
wavelengthAux=*outAux;
}else{
wavelengthAux.albedo=(*outAux).albedo;
wavelengthAux.normal=(*outAux).normal;
wavelengthAux.isBlank=false;
wavelengthAux.isShadowCatcher=false;
eq(&wavelengthAux);
${p?`          wavelengthAux.specularRadiance=vec3f(0.0);
`:""}        }
let res=jU(uv,&si,ray,&ma,&wavelengthAux);
if(bd){
*outAux=wavelengthAux;
let scale=select(1.0,3.0,fc);
${p?`          (*outAux).specularRadiance*=scale;
`:""}          return vec4f(res.rgb*scale,res.a);
}
${p?`        cA+=wavelengthAux.specularRadiance;
`:""}        CJ+=res.rgb;
alpha=max(alpha,res.a);
dU+=wavelengthAux.albedo;
dV+=wavelengthAux.normal;
jc=jc&&wavelengthAux.isBlank;
si=si2;
ma=ma2;
}
(*outAux).albedo=dU/3.0;
(*outAux).normal=dV/3.0;
(*outAux).isBlank=jc;
${p?`      (*outAux).specularRadiance=cA;
`:""}      return vec4f(CJ,alpha);
}
else{
return jU(uv,&si,ray,&ma,outAux);
}
}
`}

${M_}${i.previewJitter?Zg:""}@compute@workgroup_size(${S}, ${S},1)
fn main(@builtin(global_invocation_id)globalId:vec3u){
let outputSize=rtUniform.outputSize;
let scaleOffset=rtUniform.scaleOffset;
var jitter=rtUniform.jitter;

${t?`  if(globalId.y>=mtPathParameters.y){return;}
let pathId=vec2u(globalId.x,globalId.y+mtPathParameters.x);
`:""}${r?Av(S,r):`  let coord= ${t?"pathId":"globalId.xy"} *vec2u(scaleOffset.xy)+vec2u(scaleOffset.zw);`}
if(coord.x>=u32(outputSize.x)||coord.y>=u32(outputSize.y)){
return;
}
let idx=coord.x+coord.y*u32(outputSize.x);

if(
rtUniform.adaptiveSampling!=0&&
outNormal[idx].a>=textureLoad(
adaptiveSampleTargets,
vec2i(coord),
0
).r
){
return;
}

${ie?`  let rayPixel=rasterPixel(coord);
let raySize=rasterSize(outputSize);
`:""}  let uv=(vec2<f32>(f32(${ie?"rayPixel":"coord"}.x),f32(${ie?"rayPixel":"coord"}.y))+vec2f(0.5))/ ${ie?"raySize":"outputSize"};

ar= ${ie?"rayPixel":"coord"};
am=u32(outNormal[idx].a)+rtUniform.sampleSequenceOffset;
samplingBounce=0u;hashedCounter=0u;
${i.previewJitter?`  if (!hasPreviewJitter()) {
`:""}${S_(ie?"raySize":"outputSize",d,!1)}
${i.previewJitter?`  }
`:""}  ga(${ie?"rayPixel":"coord"},i32(am^cw(rtUniform.sequenceSeed)));
${i.previewJitter?`  if(hasPreviewJitter()){
jitter=oX(u32(outNormal[idx].a), ${ie?"raySize":"outputSize"});
}
`:""}  var cam=dr(uv+jitter);

if(cameraUniform.apertureRadius>0.0){

let eye=cameraUniform.viewInv[3].xyz;
let forward=-normalize(cameraUniform.viewInv[2].xyz);
let kW= ${r?"fma(cam.d, vec3f(cameraUniform.focusDistance / dot(cam.d, forward)), eye)":"eye + cam.d * (cameraUniform.focusDistance / dot(cam.d, forward))"};
let yE=cameraUniform.apertureRadius*mr(sample2D(CAMERA_LENS));
let origin=(cameraUniform.viewInv*vec4f(yE,0.0,1.0)).xyz;
let dir=normalize(kW-origin);
initRay(&cam,origin,dir);
}

var outAux:RayTraceAuxiliary;
outAux.albedo=vec3f(0.0);
outAux.normal=vec3f(0.0);
outAux.isBlank=false;
outAux.isShadowCatcher=false;
eq(&outAux);
${p?`  outAux.specularRadiance=vec3f(0.0);
`:""}${t?`  mtPathBegin(coord);
`:""}  var liAndAlpha=integrator(uv+jitter,cam,&outAux);
${r!==void 0&&!Ci(r)?`  if (suspended) { return; }
`:""}
${(E||P)&&b>=0?`  liAndAlpha=${b>=50?"vec4f(photonQueryStats,1.0)":b>=30?`vec4f(causticHot[${b-30}],1.0)`:y?.debugOutput??"liAndAlpha"};
`:""}  

${G?`  let unclampedColor = liAndAlpha.rgb;
`:""}  if(rtUniform.clamping>0.0){
let clamping=rtUniform.clamping;
liAndAlpha=vec4(clamp(liAndAlpha.rgb,-vec3f(clamping),vec3f(clamping)),liAndAlpha.a);
}
if(!(liAndAlpha.x<INF&&liAndAlpha.x>-EPS)){
liAndAlpha=vec4f(0.0,0.0,0.0,1.0);
}

if(outAux.isShadowCatcher){

let aT=gm(cam);
let vL=select(0.0,1.0,aT.a>=0.01);
let lg=vec4f(aT.rgb*aT.a,aT.a);

outShadowCatcher[idx].mask+=vec4f(1.0,aT.a,vL,0.0);
outShadowCatcher[idx].moments+=vec4f(0.0,0.0,outAux.shadowCounts);
outShadowCatcher[idx].background+=lg;
outColor[idx]+=lg;
outAlbedo[idx]+=vec4f(outAux.albedo,vL);
jb(idx,aT.rgb,outAux.normal);

let counts=outAux.shadowCounts;
let visibility=1.0-select(0.0,counts.x/counts.y,counts.y>0.0);
kp(idx,visibility*select(
1.0,dot(aT.rgb,luminance),aT.a>=0.01
));
}
else{
if(HAS_SHADOW_CATCHER&&outAux.isBlank&&USE_BACKGROUND&&!USE_BACKGROUND_MAP&&rtUniform.backgroundColor.a>=0.99999){

outShadowCatcher[idx].background+=liAndAlpha;
outShadowCatcher[idx].mask.g+=liAndAlpha.a;
}
outColor[idx]+=liAndAlpha;
outAlbedo[idx]+=vec4f(outAux.albedo,select(1.0,0.0,outAux.isBlank));
jb(idx,liAndAlpha.rgb,outAux.normal);
kp(idx,dot(liAndAlpha.rgb,luminance));
}
${G?`  if(!outAux.isShadowCatcher){

let denominator=select(vec3f(1.0),unclampedColor,abs(unclampedColor)>vec3f(1e-20));
let reflected=outAux.specularRadiance*(liAndAlpha.rgb/denominator);
outRadiance[idx]+=vec4f(select(vec3f(0.0),reflected,all(abs(reflected)<vec3f(INF))),0.0);
}
`:""}${t?`  mtPathEnd(outAux.normal, outAux.albedo);
`:""}}
`+oh(h)+Zv+(i.displayAovStorage?sh(h,G,B,ie,i.previewJitter,i.transmissionDenoisingGuides):Bo(h,G,B,i.centerMaterialAov,ie,!1,i.previewJitter,i.transmissionDenoisingGuides));const Te={USE_BACKGROUND:1,USE_BACKGROUND_MAP:2,USE_GROUNDED_BACKGROUND:4};return pe=pe.replace(/\b(?:USE_BACKGROUND|USE_BACKGROUND_MAP|USE_GROUNDED_BACKGROUND)\b/g,Y=>`((rtUniform.backgroundFlags& ${Te[Y]})!=0)`),pe=pe.replace(new RegExp(`\\b(?:${Object.keys(ct).join("|")})\\b`,"g"),Y=>C===void 0||$&&Y==="USE_ENVMAP"&&(C&ct[Y])!==0?`((rtUniform.sceneFeatureFlags& ${ct[Y]}u)!=0u)`:(C&ct[Y])!==0?"true":"false"),pe}const Lo=["ATTR_STRIDE","NORMAL_OFF","UV_OFF","UV1_OFF","COLOR_OFF","TANGENT_OFF","MATERIALINDEX_OFF"],Oo=["HAS_VERTEX_UV","HAS_VERTEX_TANGENT","HAS_TRIANGLE_MATERIAL","COLOR_FLOAT","NORMAL_FLOAT","USE_VERTEX_COLOR"],Mh=[...Lo,...Oo,"USE_UV","USE_TANGENT"];function L_(i,e){Lo.forEach((t,a)=>{e[a]=Number(i[t]??0)}),e[7]=Oo.reduce((t,a,r)=>t|(i[a]?1<<r:0),0)}function O_(i){const e={};return Lo.forEach((t,a)=>{e[t]=`rtUniform.${a<4?"vertexLayout0":"vertexLayout1"}.${"xyzw"[a%4]}`}),Oo.forEach((t,a)=>{e[t]=`((rtUniform.vertexLayout1.w& ${1<<a})!=0)`}),e.USE_UV=e.HAS_VERTEX_UV,e.USE_TANGENT=e.HAS_VERTEX_TANGENT,i.replace(new RegExp(`\\b(?:${Mh.join("|")})\\b`,"g"),t=>e[t])}const Do=["NUM_MAPS","TLAS_STACK_SIZE","BLAS_STACK_SIZE","NUM_UNIFORM_LIGHTS"],D_=[...Object.keys(ct),"USE_BACKGROUND","USE_BACKGROUND_MAP","USE_GROUNDED_BACKGROUND",...Eu,"USE_ANISOTROPY_DIRECTIONS","USE_COAT_NORMAL_FRAMES","HAS_ALPHA_BLEND","HAS_ALPHA_MASK"];function wh(i,e=!1){return Object.keys(i).sort().filter(t=>!Do.includes(t)&&!D_.includes(t)&&!(e&&Mh.includes(t)))}function U_(i,e=!1,t=!1){const a=Do.map(s=>`const ${s} = ${i[s]};`).join(`
`),n=wh(i,t).map(s=>{const o=i[s];return`${e?"const":"override"} ${s} = ${typeof o=="boolean"?o?"true":"false":o.toString()};`}).join(`
`);return`
${a}
${n}
`}function z_(i){return i.SINGLE_VOLUME_BOX?"singleBox":"analytic"}function k_(i,e,t=!1,a="",r=!1,n){i.HAS_VOLUMES||(i=i);const s=B_({...e,hasVolumes:!!i.HAS_VOLUMES,volumeMode:z_(i),spectral:t?!!i.SPECTRAL:void 0,samplingPattern:t?Number(i.SAMPLING_PATTERN):void 0,sceneCapabilities:t&&i.SCENE_CAPABILITIES!==void 0?Number(i.SCENE_CAPABILITIES):void 0,materialCapabilities:t&&i.MATERIAL_CAPABILITIES!==void 0?Number(i.MATERIAL_CAPABILITIES):void 0,lightCapabilities:t&&i.LIGHT_CAPABILITIES!==void 0?Number(i.LIGHT_CAPABILITIES):void 0},a,r);return(e.independentTextures?`enable wgpu_binding_array;
`:"")+U_(i,t,e.runtimeVertexLayout)+(e.runtimeVertexLayout?O_(s):s)}function N_(i){let e=1;for(let t=i.indexOf(`
`);t>=0;t=i.indexOf(`
`,t+1))e++;return e}function $_(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619);return(e>>>0).toString(16).padStart(8,"0")}function F_(i){return i.projection!=="perspective"?0:.5*i.sensorHeight*Math.max(i.zoom,Number.EPSILON)/Math.tan(i.fov*Math.PI/360)}function Us(i){if(!(i.fStop>0)||!(i.metersPerUnit>0))return 0;const e=F_(i)/(2*i.fStop)/1e3/i.metersPerUnit;return Number.isFinite(e)&&e>0?e:0}function Cc(i){return Number.isFinite(i.metersPerUnit)&&i.metersPerUnit>0?i.metersPerUnit:1}function G_(i,e,t,a,r,n,s){const o=new Float32Array(n?56:s?40:36);for(let l=0;l<16;l++)o[l]=i[l],o[16+l]=e[l];return o[32]=t,o[33]=a,o[34]=r,n&&o.set(n,36),s&&o.set([s.x,s.y,s.fullWidth,s.fullHeight],n?52:36),o}const W_=["position","normal","tangent","color","uv","uv1","indices","materialIndex"];function Tc(i){return[i.version,i.dynamic,je(i),...W_.flatMap(e=>{const t=i[e];return[t?.array,t?.array.length,t?.itemSize]})]}class j_{_states=new Map;capture(e){this._states.clear();for(const t of e.residentBindings)t.mesh.geometry===t.geometry&&this._states.set(t.geometry,Tc(t.geometry))}update(e,t){const a=new Map(e.geometries.map((c,u)=>[c,u])),r=new Set;for(const c of t){const u=this._states.get(c.geometry);if(!u||c.materials.length!==1||c.geometry.materialIndex||c.materials[0].displacementMap)return;if(!r.has(c.geometry)){if(Tc(c.geometry).some((d,h)=>d!==u[h]))return;r.add(c.geometry)}}const n=[],s=new Map,o=new Map(e.residentBindings.map(c=>[c.geometry,c])),l=t.filter(c=>c.geometry.position.array.length>0).map(c=>{const u=c.materials[0];let f=s.get(u);f==null&&(f=n.length,n.push(u),s.set(u,f));const d=o.get(c.geometry);return{mesh:c,geometry:c.geometry,blasIndex:a.get(c.geometry),materialIndices:[f],displacementScale:0,bvhBounds:d?.bvhBounds??Jr(c.geometry)}});return af({...e,materials:n,residentBindings:l},t)}}function H_(i,e){const t=new Map(e.map(a=>[a,jr(a)]));for(const a of i)for(let r=0;r<a.materials.length;r++){const n=t.get(a.materials[r]);n!==void 0&&(a.materialKeys[r]=n)}}function V_(i){const e=new Map,t=a=>{let r=e.get(a);return r===void 0&&(r=jr(a),e.set(a,r)),r};return i.map(a=>({mesh:a,instanceCount:a instanceof Mt?a.count:1,instanceVersion:a instanceof Mt?a.transformsVersion:0,instanceTransforms:a instanceof Mt?a.transforms:void 0,instanceColors:a instanceof Mt?a.colors:void 0,colorVersion:a instanceof Mt?a.colorsVersion:0,geometry:a.geometry,bvh:je(a.geometry),materials:a.materials.slice(),materialKeys:a.materials.map(t),visible:a.visible,geometryVersion:a.geometry.version,positionArray:a.geometry.position.array,positionItemSize:a.geometry.position.itemSize,indexArray:a.geometry.indices.array,indexItemSize:a.geometry.indices.itemSize,materialIndexArray:a.geometry.materialIndex?.array,materialIndexItemSize:a.geometry.materialIndex?.itemSize,matrix:Array.from(a.transform)}))}function tr(i){const e=new WeakMap;return i.forEach(t=>e.set(t.mesh,t)),e}function q_(i,e){return i.length!==e.length||i.some((t,a)=>t.mesh!==e[a]?.mesh||t.instanceCount!==e[a]?.instanceCount||t.visible!==e[a]?.visible||t.materials.some((r,n)=>r!==e[a]?.materials[n]))}function Y_(i,e,t){const a=new Map(i.flatMap(r=>r.materials.map((n,s)=>[n,r.materialKeys[s]])));return e.length!==t.length||e.some((r,n)=>r!==t[n]||a.has(r)&&jr(r)!==a.get(r))}function X_(i,e,t){return{level:i?.level==="textures"?"textures":e.level,emission:!!i?.emission||e.emission,emissiveMap:!!i?.emissiveMap||e.emissiveMap,materials:new Set([...i?.materials??[],...t])}}const K_=["position","normal","uv","uv1","color","tangent","materialIndex"],Pc=new WeakMap;function zs(i){let e=Pc.get(i);if(!e){e={source:new Map,prepared:new Map};for(const t of i.instanceBindings)for(const[a,r]of[[e.source,t.mesh.geometry],[e.prepared,t.geometry]]){let n=a.get(r);n||a.set(r,n=[]),n.push(t)}Pc.set(i,e)}return e}function Z_(i,e){return e.every(t=>{const a=zs(i).source.get(t)??[];return a.length>0&&a.every(r=>!r.mesh.materials.some(n=>n.displacementMap)&&r.geometry.position.array===t.position.array)})}function J_(i,e,t,a,r){const{vertexOffset:n,indexOffset:s,materialIndices:o}=t,l=i.vertexCount;for(const u of K_){if(u==="materialIndex"||r&&u!=="position"&&u!=="normal"&&u!=="tangent")continue;const f=e[u];if(!f)continue;const d=u==="uv1"?i.uv1??i.uv:i[u],h=n*f.itemSize;if(d&&d.itemSize!==f.itemSize)for(let p=0;p<l;p++)for(let v=0;v<f.itemSize;v++)f.array[h+p*f.itemSize+v]=v<d.itemSize?d.array[p*d.itemSize+v]:u==="tangent"&&!js(i)?2:0;else d?f.array.set(d.array,h):f.array.fill(u==="color"?1:0,h,h+l*f.itemSize)}if(!a)return;ef(i,o,e.materialIndex.array,n);const c=i.indexArray;for(let u=0;u<c.length;u++)ey(e,s+u,c[u]+n)}function Ah(i,e){const t=i?.geometryStates.get(e);return!!t&&(t.topologyVersion!==e.topologyVersion||t.indices!==e.indices.array||t.indexCount!==e.indexArray.length)}function Q_(i,e,t={}){const a=[],r=[],n=new Set;let s=!1,o=!1,l=0;const c=new Map;i.geometries.forEach((u,f)=>{const d=zs(i).prepared.get(u)?.[0].mesh.geometry??u,h=f<i.blases.length?i.blases[f].bvh:void 0;if(e.has(d)){const p=i.geometryRegions.get(u),v=Ah(i,d),m=!v&&Ju(d);if(t.softwareBvhs!==!1){const _=t.displacement?.get(u),b=_?u:d;let x=c.get(b);if(!x){x=_?je(u)??je(d):je(d);const w=_?{normal:d.normal.array,scale:_.scale,ranges:_.ranges}:void 0;(v||!x||d.dynamic&&x.builder!=="builtin"||!df(x,d,w))&&(x=bo(d,_?.scale,_?.ranges)),ei(d,x),c.set(b,x)}ei(u,x),i.blases[f].bvh=x,s||=h?.buffer.byteLength!==x.buffer.byteLength,o||=h?.buffer.byteLength!==x.buffer.byteLength||h?.layout!==x.layout,r.push({blas:x,offset:l})}u.version=d.version,i.mergedAttributes!==!1&&J_(d,i.geometry,p,v,m);const y=d.vertexCount,g=a[a.length-1];i.mergedAttributes!==!1&&g&&g.first+g.count===p.vertexOffset&&g.topologyChanged===v&&g.deformationOnly===m?g.count+=y:a.push({first:p.vertexOffset,count:y,topologyChanged:v,deformationOnly:m});for(const _ of zs(i).prepared.get(u)??[]){const b=t.softwareBvhs===!1?_o(u):Jr(u);Bl(_.bvhBounds[0],$e(b[0])),Bl(_.bvhBounds[1],$e(b[1])),n.add(_.mesh)}}f<i.blases.length&&(l+=i.blases[f].bvh.buffer.byteLength)});for(const u of e)i.geometryStates.set(u,{topologyVersion:u.topologyVersion,indices:u.indices.array,indexCount:u.indexArray.length});return{vertices:a,blases:r,meshes:n,resized:s,relocated:o}}function ey(i,e,t){const a=i.indexArray;a[e]=t}function Eh(i){const e=new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);if(i)for(let t=0;t<3;t++){const a=t*4,r=Math.hypot(i[a],i[a+1],i[a+2]);if(r>0)for(let n=0;n<3;n++)e[a+n]=i[a+n]/r}return e}function ty(i){const e=i.find(t=>t.type==="EnvironmentLight");return Eh(e?.type==="EnvironmentLight"?e.transform:void 0)}function iy(i){return Eh(i&&!Array.isArray(i)&&"type"in i&&i.type==="Equirect"?i.transform:void 0)}function ay(i){const e=i&&!Array.isArray(i)&&"type"in i?i:void 0,t=e?.type==="GroundedSkybox"?e.rotation??0:0;return new Float32Array([Math.cos(t),Math.sin(t),Math.max(0,e?.intensity??1),0])}const Rc=new WeakMap,Ic={width:8,height:4};function ry(i){let e;if(Array.isArray(i))e=Ch(1,1,i);else{const t="map"in i?i.map:i,a=Rc.get(t);if(a?.image===t.image&&a.version===t.version)return a.result;if(Na(t.image))e=Th(t.image,1);else if(Vt(t.image))e={width:t.image.width,height:t.image.height,data:t.image.data};else return;Rc.set(t,{image:t.image,version:t.version,result:e})}return e}function ny(i,e){let t=sy(e);if("sky"in t){for(const a of i)for(let r=0;r<3;r++)t.ambient[r]+=a.color[r]*a.intensity;return t}return i.length>0&&e.length>0&&(t={width:t.width,height:t.height,data:t.data.slice()}),i.forEach(a=>{ly(a,t)}),t}const Bc=new WeakMap;function sy(i){let e;if(i.length>0){const t=i[0];if(Na(t.map.image)){const r=Number.isFinite(t.intensity)?Math.max(0,t.intensity):1;return Th(t.map.image,r)}e={width:t.map.image.width,height:t.map.image.height,data:t.map.image.data,distributionCacheKey:t.map.source??t.map.image.data,distributionCacheVersion:t.map.version};const a=Number.isFinite(t.intensity)?Math.max(0,t.intensity):1;if(a!==1||!(e.data instanceof Float32Array)){const r=Bc.get(t);if(r&&r.data===e.data&&r.width===e.width&&r.height===e.height&&r.version===t.map.version&&r.intensity===a)return r.image;const n=e.data instanceof Uint8Array||e.data instanceof Uint8ClampedArray?1/255:1,s=Float32Array.from(e.data,(l,c)=>l*n*(c%4===3?1:a)),o={width:e.width,height:e.height,data:s};Bc.set(t,{data:e.data,width:e.width,height:e.height,version:t.map.version,intensity:a,image:o}),e=o}}else e=Ch(Ic.width,Ic.height,[0,0,0,1]);return e}function Ch(i,e,t,a){const r=i*e,n=new Float32Array(r*4);return t&&Array.isArray(t)&&oy(n,t,a),{width:i,height:e,data:n}}function oy(i,e,t=1){for(let a=0;a<i.length;)i[a++]=e[0]*t,i[a++]=e[1]*t,i[a++]=e[2]*t,i[a++]=e[3];return i}function ly(i,e){const t=i.color,a=i.intensity,r=e.data;for(let n=0;n<r.length;)r[n++]+=t[0]*a,r[n++]+=t[1]*a,r[n++]+=t[2]*a,n++}function Th(i,e){return{sky:i,width:i.width,height:i.height,intensity:e,ambient:[0,0,0]}}class cy{_snapshot=[];_image;update(e){const t=e.filter(n=>n.type==="AmbientLight"),a=e.filter(n=>n.type==="EnvironmentLight"),r=[...t.map(Ai),...a.map(n=>[n,n.map,n.map.image,n.map.version,n.map.source,n.intensity])];return(r.length!==this._snapshot.length||r.some((n,s)=>!pt(n,this._snapshot[s])))&&(this._image=r.length?ny(t,a):void 0,this._snapshot=r),this._image}}class uy{_snapshot=[];_hadTexture=!1;update(e){const t=e.map(s=>s.type==="RectLight"?s.texture:void 0),a=t.flatMap(s=>s?[s,s.version,s.image,s.flipY,...s.uvScale,...s.uvOffset,s.uvChannel,s.wrapS,s.wrapT,s.colorSpace]:[void 0]),r=t.some(s=>!!s),n=(this._hadTexture||r)&&!pt(a,this._snapshot);return this._snapshot=a,this._hadTexture=r,n}}const Li=new WeakMap;let Lc=1;function fa(i){return i?(Li.has(i)||Li.set(i,Lc++),Li.has(i.image)||Li.set(i.image,Lc++),[Li.get(i),Li.get(i.image),i.version,i.uvScale.join(","),i.uvOffset.join(","),i.uvChannel,i.flipY,i.wrapS,i.wrapT,i.colorSpace,i.normalMapFrame].join(":")):"-"}function Qn(i,e){return JSON.stringify(e.map(t=>i[t]))}function Oc(i){const e=i.graph&&Object.keys(i.graph.terminal).some(t=>t==="emissionColor"||t==="emissionLuminance"||i.emissionLuminance>0&&(t==="coatWeight"||t==="coatColor"))?i.graph:void 0;return{graph:e,graphRevision:e?.revision,slots:i.graph?JSON.stringify(pp(i)?.plan.maps):void 0,paramKey:Qn(i,Ad),textureKey:(i.graph?.nodes.flatMap(t=>Object.values(t.inputs??{}).map(a=>a.value instanceof dt?fa(a.value):"")).join("|")??"")+"|"+xu.map(t=>{const a=i[t];return typeof a=="number"?String(a):fa(a)}).join("|"),geometryKey:Qn(i,wd)+"|"+fa(i.displacementMap),emissive:Qn(i,["emissionColor","emissionLuminance","coatWeight","coatColor","unlit","shadowCatcher"])+"|"+fa(i.coatWeightMap),emissiveMap:fa(i.emissiveMap)}}function Dx(i){return!i.unlit&&!i.shadowCatcher&&ut(ri(i))>1e-8}class fy{_snapshots=new WeakMap;capture(e){for(const t of e)this._snapshots.set(t,Oc(t))}classify(e){let t="params",a=!1,r=!1;const n={params:0,emission:1,textures:2,geometry:3};for(const s of e){const o=this._snapshots.get(s),l=Oc(s),c=!o||o.emissive!==l.emissive||o.graph!==l.graph||o.graphRevision!==l.graphRevision;a||=c,r||=!o||o.emissiveMap!==l.emissiveMap;const u=!o||l.geometryKey!==o.geometryKey?"geometry":l.textureKey!==o.textureKey||l.slots!==o.slots?"textures":c?"emission":"params";n[u]>n[t]&&(t=u)}return{level:t,emission:a,emissiveMap:r}}}const hy=`
@group(0)@binding(0)var radiance:texture_2d<f32>;

@group(0)@binding(1)var<storage,read_write>pixels:array<vec2f>;
@group(0)@binding(2)var<storage,read_write>rows:array<vec2f>;
@group(0)@binding(3)var output:texture_storage_2d<rg32float,write>;
var<workgroup>scan:array<f32,256>;
var<workgroup>zZ:f32;

fn kA(lane:u32){
workgroupBarrier();
for(var offset=1u;offset<256u;offset*=2u){
var previous=0.0;
if(lane>=offset){previous=scan[lane-offset];}
workgroupBarrier();
scan[lane]+=previous;
workgroupBarrier();
}
}

@compute@workgroup_size(256)
fn scanRows(@builtin(workgroup_id)group:vec3u,@builtin(local_invocation_index)lane:u32){
let size=textureDimensions(radiance);
let y=group.x;
if(lane==0u){zZ=0.0;}
workgroupBarrier();
for(var start=0u;start<size.x;start+=256u){
let x=start+lane;
var weight=0.0;
if(x<size.x){

var maximum=0.0;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let p=clamp(vec2i(i32(x)+dx,i32(y)+dy),vec2i(0),vec2i(size)-1);
maximum=max(maximum,dot(textureLoad(radiance,p,0).rgb,vec3f(0.2126,0.7152,0.0722)));
}
}
weight=max(maximum,1e-12)*sin(3.141592653589793*(f32(y)+0.5)/f32(size.y));
}
scan[lane]=weight/f32(size.x);
kA(lane);
if(x<size.x){pixels[y*size.x+x]=vec2f(zZ+scan[lane],weight);}
workgroupBarrier();
if(lane==0u){zZ+=scan[255];}
workgroupBarrier();
}
if(lane==0u){rows[y]=vec2f(0.0,zZ);}
}

@compute@workgroup_size(256)
fn scanMarginal(@builtin(local_invocation_index)lane:u32){
let height=textureDimensions(radiance).y;
if(lane==0u){zZ=0.0;}
workgroupBarrier();
for(var start=0u;start<height;start+=256u){
let y=start+lane;
var integral=0.0;
if(y<height){integral=rows[y].y;}
scan[lane]=integral/f32(height);
kA(lane);
if(y<height){rows[y].x=zZ+scan[lane];}
workgroupBarrier();
if(lane==0u){zZ+=scan[255];}
workgroupBarrier();
}
}

@compute@workgroup_size(16,16)
fn normalize(@builtin(global_invocation_id)id:vec3u){
let size=textureDimensions(radiance);
let x=id.x;
let y=id.y;
if(x>=size.x+2u||y>=size.y+1u){return;}
var value=vec2f(0.0);
if(x==0u){
let total=rows[size.y-1u].x;
if(y>0u){value.x=rows[y-1u].x/total;}
if(y<size.y){value.y=rows[y].y/total;}
}else if(y<size.y){
let integral=rows[y].y;
if(x>1u){value.x=pixels[y*size.x+x-2u].x/integral;}
if(x<=size.x){value.y=pixels[y*size.x+x-1u].y/integral;}
}
textureStore(output,vec2i(id.xy),vec4f(value,0.0,0.0));
}
`;class es{device;layout;pipelines;pixels;rows;static supported(e,t,a){return t*a*8<=Math.min(e.limits.maxStorageBufferBindingSize,e.limits.maxBufferSize)}constructor(e){this.device=e,this.layout=e.createBindGroupLayout({label:"Environment distribution",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,texture:{sampleType:"unfilterable-float"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,storageTexture:{access:"write-only",format:"rg32float"}}]});const t=e.createShaderModule({label:"Environment distribution",code:hy}),a=e.createPipelineLayout({bindGroupLayouts:[this.layout]});this.pipelines=["scanRows","scanMarginal","normalize"].map(r=>e.createComputePipeline({label:`Environment distribution ${r}`,layout:a,compute:{module:t,entryPoint:r}}))}build(e,t){const{width:a,height:r}=e;(this.pixels?.size!==a*r*8||this.rows?.size!==r*8)&&(this.dispose(),this.pixels=this.device.createBuffer({label:"Environment row scans",size:a*r*8,usage:GPUBufferUsage.STORAGE}),this.rows=this.device.createBuffer({label:"Environment marginal scan",size:r*8,usage:GPUBufferUsage.STORAGE}));const n=this.device.createBindGroup({layout:this.layout,entries:[{binding:0,resource:e.createView()},{binding:1,resource:{buffer:this.pixels}},{binding:2,resource:{buffer:this.rows}},{binding:3,resource:t.createView()}]}),s=this.device.createCommandEncoder({label:"Environment distribution"}),o=[[r,1],[1,1],[Math.ceil((a+2)/16),Math.ceil((r+1)/16)]];this.pipelines.forEach((l,c)=>{const u=s.beginComputePass();u.setPipeline(l),u.setBindGroup(0,n),u.dispatchWorkgroups(...o[c]),u.end()}),this.device.queue.submit([s.finish()])}dispose(){this.pixels?.destroy(),this.rows?.destroy(),this.pixels=void 0,this.rows=void 0}}function Dc(i){return`${i.SCENE_CAPABILITIES},${i.MATERIAL_CAPABILITIES},${i.LIGHT_CAPABILITIES}`}function dy(i){let e=0;for(let t of[i.SCENE_CAPABILITIES,i.MATERIAL_CAPABILITIES,i.LIGHT_CAPABILITIES])for(;t;)t&=t-1,e++;return e}class py{capacity;variants=new Map;constructor(e=128){this.capacity=e}find(e,t){let r=e+":"+Dc(t),n=this.variants.get(r);if(!n){let s=1/0;for(const[o,l]of this.variants){if(l.structure!==e||!f0(l.capabilities,t))continue;const c=dy(l.capabilities);c<=s&&(r=o,n=l,s=c)}}if(n)return this.variants.delete(r),this.variants.set(r,n),n.capabilities}remember(e,t){const a=e+":"+Dc(t);this.variants.delete(a),this.variants.set(a,{structure:e,capabilities:t}),this.variants.size>this.capacity&&this.variants.delete(this.variants.keys().next().value)}clear(){this.variants.clear()}}function Uo(i,e,t){return Math.min(Math.max(i,e),t)}function my(i,e,t=1e-4){for(let a=0;a<i.length;a++)if(Math.abs(i[a]-e[a])>t)return!1;return!0}const gy=typeof navigator<"u"&&navigator.userAgent.match("Macintosh");let ha;function Ux(){if(ha!==void 0)return ha;if(ha=!1,gy)try{const i=li().getContext("webgl"),e=i&&i.getExtension("WEBGL_debug_renderer_info"),t=e&&i.getParameter(e.UNMASKED_RENDERER_WEBGL)||"";t.match(/Apple M/)||t.match(/Apple GPU/)||(ha=!0)}catch{}return ha}const vy=.125;function _y(i,e,t,a,r=i,n=vy){const s=i*Math.sqrt(t/Math.max(e,.1)),o=s<.25?128:16,l=Uo(Math.round(s*o)/o,n,Math.max(n,a));return Math.abs(Math.log(l/r))>=Math.log(1.15)?l:r}const Uc=new WeakMap;function ks(i){return"sky"in i?i:i.distributionCacheKey??i.data}function yy(i,e){return i===e?!0:!i||!e?!1:ks(i)===ks(e)&&i.width===e.width&&i.height===e.height&&("sky"in i?0:i.distributionCacheVersion??0)===("sky"in e?0:e.distributionCacheVersion??0)}function by(i){const e=ks(i),t=i.distributionCacheVersion??0,a=Uc.get(e);if(a&&a.width===i.width&&a.height===i.height&&a.version===t)return a.distribution;const r=i.data,n=i.width+2,s=i.height+1,o=xy(n,s,2),l={width:n,height:s,data:o.array},c=Sy(r,i.width,i.height),u=new Float32Array(i.width*i.height);for(let d=0;d<i.height;d++){const h=d*i.width;for(let p=0;p<i.width;p++)u[h+p]=Math.max(0,c[h+Math.max(0,p-1)],c[h+p],c[h+Math.min(i.width-1,p+1)])}for(let d=0;d<i.height;d++){const h=Math.sin(Math.PI*(d+.5)/i.height),p=Math.max(0,d-1)*i.width,v=d*i.width,m=Math.min(i.height-1,d+1)*i.width;for(let g=0;g<i.width;g++){const _=Math.max(u[p+g],u[v+g],u[m+g],1e-12)*h;o.set(g+2,d,0,o.get(g+1,d,0)+_/i.width),o.set(g+1,d,1,_)}const y=o.get(l.width-1,d,0);for(let g=1;g<o.width;g++)o.set(g,d,0,o.get(g,d,0)/y),o.set(g,d,1,o.get(g,d,1)/y);o.set(0,d+1,0,o.get(0,d,0)+y/i.height),o.set(0,d,1,y)}const f=o.get(0,o.height-1,0);for(let d=0;d<o.height;d++)o.set(0,d,0,o.get(0,d,0)/f),o.set(0,d,1,o.get(0,d,1)/f);return l.data=o.array,Uc.set(e,{width:i.width,height:i.height,version:t,distribution:l}),l}function xy(i,e,t){const a=new Float32Array(t*i*e);return{set(r,n,s,o){a[t*(n*i+r)+s]=o},get(r,n,s){return a[t*(n*i+r)+s]},width:i,height:e,channels:t,array:a}}function Sy(i,e,t){return i instanceof Uint8Array||i instanceof Uint8ClampedArray?ir(i,e,t,1/255):(i instanceof Float32Array,ir(i,e,t,1))}function ir(i,e,t,a){const r=Math.max(Math.floor(qr(i)/(e*t)),1),n=new Float32Array(e*t);for(let s=0;s<t;s++)for(let o=0;o<e;o++){const l=r*(s*e+o);n[s*e+o]=a*(.2126*Mi(i,l)+.7152*Mi(i,l+Math.min(1,r-1))+.0722*Mi(i,l+Math.min(2,r-1)))}return n}function My(i,e,t,a){const{tileSize:r,targets:n}=i,s=Math.ceil(e/r),o=Math.ceil(t/r);if(i.width!==e||i.height!==t||!Number.isSafeInteger(r)||r<1||n.length!==s*o)throw new Error("Offline sample tiles must match the render extent.");const l=new Float32Array(e*t);let c=1,u=0;for(let f=0;f<o;f++){const d=f*r,h=Math.min(d+r,t);for(let p=0;p<s;p++){const v=p*r,m=Math.min(v+r,e),y=n[f*s+p];if(y<1||y>a)throw new Error("Offline sample tile is outside the sample budget.");c=Math.max(c,y),u+=y*(m-v)*(h-d);for(let g=d;g<h;g++){const _=(t-1-g)*e;l.fill(y,_+v,_+m)}}}return{width:e,height:t,data:l,maximum:c,average:u/(e*t)}}function ts(i,e){return Number.isFinite(i)?Math.max(1,Math.round(i)):e}function wy(i,e,t,a,r,n){return!!i&&i.width===e&&i.height===t&&i.tileSize===a&&i.columns===r&&i.rows===n&&i.variance.length===r*n}function Ay(i,e,t){const a=ts(i.maxSamples,1),r=Math.min(a,ts(i.minSamples,Math.min(a,16))),n=ts(i.tileSize,16),s=Math.ceil(e/n),o=Math.ceil(t/n);return{maxSamples:a,minSamples:r,tileSize:n,columns:s,rows:o,absoluteError:Math.max(i.absoluteError??.002,1e-8),relativeError:Math.max(i.relativeError??.03,0),confidence:Math.max(i.confidence??1.96,.01),previous:wy(i.previous,e,t,n,s,o)?i.previous:void 0}}const zc=Float32Array,kc=6;function zo(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;if(i&&typeof i=="object"&&"message"in i){const e=i.message;if(typeof e=="string"&&e.length>0)return e}return String(i)}function Ey(...i){return[...new Set(i.filter(e=>e!=null).map(zo).filter(Boolean))].join(`
`)}const Cy=32,Ty=2,Nc={HAS_MEDIUM:!0,USE_UV1:!0,USE_ANISOTROPY_DIRECTIONS:!0,USE_COAT_NORMAL_FRAMES:!0},Py=(i,e)=>i?{...Nc,HAS_ALPHA:!0,HAS_ALPHA_MASK:!0,HAS_ALPHA_BLEND:!0,USE_TANGENT:e?.tangent!=null}:Nc,Ry=ct.HAS_COAT|ct.HAS_FUZZ|ct.HAS_THIN_FILM|ct.HAS_SUBSURFACE,Iy=Object.values(Xs).reduce((i,e)=>i|e,0),By=(i,e)=>({SCENE_CAPABILITIES:i.SCENE_CAPABILITIES|Ry|(e?Iy:0),MATERIAL_CAPABILITIES:i.MATERIAL_CAPABILITIES|Co,LIGHT_CAPABILITIES:i.LIGHT_CAPABILITIES|(e?lt.emissive:0)}),Ly=2e3,Oy=1,Dy=4,$c=new WeakMap;function Fc(i){let e=$c.get(i);return e||$c.set(i,e={calibration:new ku(Ma()),clock:new up}),e}function ai(){return typeof performance>"u"?Date.now():performance.now()}function Gc(...i){return i.some(e=>/(?:compute )?library failed creation/i.test(zo(e)))}function Uy(i,e,t,a=[]){return Q0(i,e,t,r=>a[r])}class ko{_textureSelection;_continuation;_acceptedEditingFamily;_aovPrimitiveCache=new O0;_device;_rayTracePipeline;_targetAspect=1;_raster;_width=0;_height=0;_meshes=[];_causticKey="";_photonMapping=!1;_photonMap;_causticLoading;_causticError;_causticLight;_causticSettings;_causticPerspective=!0;_causticCameraScale=1;_causticBounds=[0,0,0,0];_transport;_lightTracing=!1;_causticGraphFlags=!1;_sceneEnvironment=new cy;_rectLightTextures=new uy;_analyticLights=[];_iesProfileTexelOffsets=new Int32Array(0);_graphs;shaderPrefetch="off";_editingRequest;_editingFallbackRequest;_hasUniversalVariant=!1;_leanRequest;_failedPrefetch=new Set;get graphs(){return this._graphs||(this._graphs=Nu(()=>{this._disposed||(this._needsUpdateMeshData=!0,this.startEditingPrefetch())}),this._graphs.interpreterAvailable=!0,this._graphs.usage=()=>dp(this._meshes),this._device&&(this._graphs.calibration=Fc(this._device).calibration)),this._graphs}_canTraceOldGraph=!1;_materialChanges=new fy;_pendingMaterialUpdate;_materialData;_bindless;_retiredBindless=new Set;_disposed=!1;_maxTextureArrayBytes=Yi;_pendingGeometryUpdates=new Set;_needsUpdateMeshData=!0;_appendOnly=!1;_needsUpdateMeshMembership=!1;_needsRefitTLAS=!1;_preparedMeshData;_membershipCache=new j_;_pendingMembershipData;_residentPreparedMeshData;_tlas;_meshSnapshot=[];_snapshotByMesh=new WeakMap;_residentSnapshotByMesh=new WeakMap;_dirtyTransformMeshes=new Set;_dirtyColorMeshes=new Set;_geometriesNeedRefit=new Set;_needsUpdateAnalyticLightsBuffer=!0;_activeTarget={};_radianceCaches;_radianceCache;_radianceCacheOption=!1;_radianceCacheLimit;_radianceCacheLimitData;_targetOutputs=new Map;releaseTarget(e){this._radianceCaches?.release(e),this._activeTarget===e&&(this._radianceCache=void 0);const t=this._targetOutputs.get(e);if(t){this._targetOutputs.delete(e),this._targetOutputs.size||this._queues?.dispose(),this._causticLight?.release(e),this._photonMap?.release(e);for(const a of t.buffers)a.destroy();this._activeTarget===e&&(this._rayTraceBindGroups=void 0,this._needsUpdateBindGroups=!0)}}getTargetMemoryBytes(e){return(this._targetOutputs.get(e)?.buffers.reduce((t,a)=>t+a.size,0)??0)+(e===this._activeTarget?this._queues?.current?.bytes??0:0)+(this._causticLight?.bytes(e)??0)+(this._photonMap?.bytes(e)??0)}useTarget(e,t=!1){this._captureReflections=t,this._photonMapping&&this._activeTarget!==e&&(this._needsPhotonTargetBindGroups=!0),this._activeTarget=e;const a=this._targetOutputs.get(e);[this._outColorBuffer,this._outNormalBuffer,this._outAlbedoBuffer,this._outShadowCatcherBuffer,this._outReflectedRadianceBuffer]=a?.buffers??[],a?.bindGroup&&a.pipeline===this._rayTracePipeline&&a.queue===this._queues?.current?.buffer&&this._rayTraceBindGroups?(this._rayTraceBindGroups[this._bindless?2:3]=a.bindGroup,this._needsUpdateOutputBindGroup=!1):this._needsUpdateOutputBindGroup=!0}_outColorBuffer;_outNormalBuffer;_outAlbedoBuffer;_outShadowCatcherBuffer;_outReflectedRadianceBuffer;_captureReflections=!1;_uniforms;_runtimeVertexLayout=["d3d12","metal"].includes(Ma());_rtUniform=jf(this._runtimeVertexLayout);_lobeVariantFirst=Ma()==="d3d12";_mapInfoUniform;_attributeData;_attributeStride=0;_attributeOffsets=[];_attrBuffers;_materialsBuffer;_lightSamplingTexture;_lightSamplingTextureSize=[0,0];_lightDomainDiagnostics={environment:{count:0,weight:0,pmf:0},infinite:{count:0,weight:0,pmf:0},localAndEmissive:{count:0,weight:0,pmf:0}};_openPbrEnergyLut;_bvhBuffer;_instancesBuffer;_emissiveCache=new Fl(e=>ut(this.graphs.emissionProposal(e)??ri(e)));_lightChoices=new Ia;_shadowCatcherLightChoices=new Ia;_lightSamplingData;_lightSamplingScratch;_lightSamplingTriangleCount=-1;_emissiveTriangles=[];_analyticLightSelectionPmfs=[];_needsUpdateLightSamplingData=!0;_adaptiveSamplingTexture;_adaptiveSamplingTextureSize=[1,1];_offlineAdaptivePipeline;_offlineAdaptiveHistory;_mapsSampler;_maps;_envImageSource;_envTex;_envDistributionTex;_envDistribution;_skyBaker;_skyLoading;_skyError;_skyTasks=new Map;_bakeSky(e,t,a){if(this._skyBaker){this._skyBaker.bake(t,a);return}this._skyTasks.set(e,{source:t,output:a}),this._skyLoading??=Bt(async()=>{const{WGPUSkyBaker:r}=await import("./WGPUSkyBaker-Fh2VCPad.js");return{WGPUSkyBaker:r}},__vite__mapDeps([6,7,1]),import.meta.url).then(({WGPUSkyBaker:r})=>{if(!this._disposed){this._skyBaker=new r(this._device);for(const[n,{source:s,output:o}]of this._skyTasks)(n==="env"?s!==this._envImageSource||o!==this._envTex:s!==this._backgroundImageSource||o!==this._backgroundTex)||(this._skyBaker.bake(s,o),n==="env"&&(this._envDistribution??=new es(this._device),this._envDistribution.build(o,this._envDistributionTex)));this._skyTasks.clear()}}).catch(r=>{this._disposed||(this._skyError=new Error("Failed to load or prepare the WebGPU procedural sky.",{cause:r}))})}_backgroundImageSource;_backgroundTex;_rayTraceBindGroups;_photonEmissionGroups;_blasLayoutMask=1;_alphaBlendStrategy="stochastic";_constants=H0();_retainedShaderCapabilities;_retainedShaderStructure;_shaderCapabilities=new py;_targetTransport=new WeakMap;_traceVariants=new Map;_queuedCompiles=[];_activeCompiles=0;_traceModules=new Map;_requestedVariant;_activeVariant;_activeInputs;_awaitingRetirement;_resourceError;_aovPipelinesFailed=!1;_hasTransmission=!1;_hasShadowCatcher=!1;_hasDisplacement=!1;_bounces=-1;_bevelSamples=Mo;_directLightCandidates=Da;_autoDirectLightCandidates=Da;_clamping;_transmissiveAlphaMin=1;_viewProjInv=St();_projectionInv=St();_cameraWorld=St();_apertureRadius=0;_metersPerUnit=1;_focusDistance=10;_needsUpdateBindGroups=!0;_needsPhotonTargetBindGroups=!1;_needsUpdateOutputBindGroup=!1;_aovPipelines=new WeakMap;_depthCompute;_depthTracePipeline;_depthPipeline;_shaderCache;_bvhCPU;_bvhDataBytes=0;_blasBase=0;_uploadedBlases=[];_blasCapacity=0;_bakePipelineConstants=!0;_queues;get _localContinuation(){return this._raster?void 0:this._continuation}constructor(e,t={requested:"atlas"},a){this._textureSelection=t,this._continuation=a,a&&(this._queues=new hv),this._device=e,this._shaderCache=new wf(e),t.support&&(this._bindless=new _v(e)),this._uniforms={cameraUniform:this._uniformBuffer(224),rtUniform:this._uniformBuffer(this._rtUniform.buffer.byteLength),analyticLights:this._storageBuffer(kc*4*4)},this._mapInfoUniform=this._uniformBuffer(16),this._openPbrEnergyLut=e.createTexture({format:"r32float",label:"OpenPBR opaque dielectric energy compensation",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST,size:{width:Ft,height:vr}}),e.queue.writeTexture({texture:this._openPbrEnergyLut},Wd(),{bytesPerRow:Ft*Float32Array.BYTES_PER_ELEMENT},{width:Ft,height:vr}),this._mapsSampler=e.createSampler({minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}),this._setBackgroundMap(void 0),this._adaptiveSamplingTexture=e.createTexture({format:"r32float",label:"Adaptive sample targets placeholder",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING,size:[1,1]}),e.queue.writeTexture({texture:this._adaptiveSamplingTexture},new Float32Array([Number.MAX_SAFE_INTEGER]),{bytesPerRow:4},[1,1])}getOutputBuffer(){const e=this._targetTransport.get(this._activeTarget)??0;return{color:this._outColorBuffer,...e&2||(this._transport?.debugGroup??-1)>=0||at.debugGroup>=0?{wideHdr:!0}:{},...e&1&&this._causticLight?.get(this._activeTarget)?{caustic:this._causticLight.get(this._activeTarget)}:{},normal:this._outNormalBuffer,albedo:this._outAlbedoBuffer,shadowCatcher:this._outShadowCatcherBuffer,...this._outReflectedRadianceBuffer?{reflectedRadiance:this._outReflectedRadianceBuffer}:{}}}_ensureAdaptiveSamplingTexture(e,t){this._adaptiveSamplingTextureSize[0]===e&&this._adaptiveSamplingTextureSize[1]===t||(this._adaptiveSamplingTexture.destroy(),this._adaptiveSamplingTexture=this._device.createTexture({format:"r32float",label:"Adaptive sample targets",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.STORAGE_BINDING,size:[e,t]}),this._adaptiveSamplingTextureSize=[e,t],this._needsUpdateBindGroups=!0)}async prepareOfflineAdaptiveSampling(e){const t=this._width,a=this._height;if(!t||!a||!this._outColorBuffer||!this._outNormalBuffer)return;const{offlineAdaptiveCompute:r}=await Bt(async()=>{const{offlineAdaptiveCompute:U}=await import("./offlineAdaptive.compute-CsafNy1z.js");return{offlineAdaptiveCompute:U}},[],import.meta.url).catch(U=>{throw new Error("Failed to load offline adaptive sampling.",{cause:U})});if(this._disposed)return;const n=Ay(e,t,a),{maxSamples:s,minSamples:o,tileSize:l,columns:c,rows:u,absoluteError:f,relativeError:d,confidence:h,previous:p}=n,v=c*u,m=v*Float32Array.BYTES_PER_ELEMENT,y=this._offlineAdaptiveHistory;let g=!1,_;p&&y?.history===p?_=y.varianceBuffer:(_=this._device.createBuffer({label:p?"Offline previous tile variance upload":"Offline empty tile variance",size:p?m:Float32Array.BYTES_PER_ELEMENT,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this._device.queue.writeBuffer(_,0,p?.variance??new Float32Array(1)),g=!0);const b=this._device.createBuffer({label:"Offline adaptive sampling parameters",size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),x=new ArrayBuffer(48);new Uint32Array(x,0,8).set([t,a,l,c,u,s,o,p?1:0]),new Float32Array(x,32,4).set([f,d,h,0]),this._device.queue.writeBuffer(b,0,x);const w=this._device.createBuffer({label:"Offline tile mean luminance",size:m,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),S=this._device.createBuffer({label:"Offline current tile variance",size:m,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),M=this._device.createBuffer({label:"Offline tile sample targets",size:m,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),E=this._device.createBuffer({label:"Offline compact tile history readback",size:m*3,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});this._ensureAdaptiveSamplingTexture(t,a),this._offlineAdaptivePipeline??=await this._device.createComputePipelineAsync({label:"Offline adaptive sampling planner",layout:"auto",compute:{module:this._device.createShaderModule({label:"Offline adaptive sampling planner",code:r}),entryPoint:"main"}});const P=this._device.createBindGroup({label:"Offline adaptive sampling planner",layout:this._offlineAdaptivePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:b}},{binding:1,resource:{buffer:this._outColorBuffer}},{binding:2,resource:{buffer:this._outNormalBuffer}},{binding:3,resource:{buffer:_}},{binding:4,resource:{buffer:w}},{binding:5,resource:{buffer:S}},{binding:6,resource:{buffer:M}},{binding:7,resource:this._adaptiveSamplingTexture.createView()}]}),T=this._device.createCommandEncoder({label:"Offline adaptive sampling planner"}),R=T.beginComputePass({label:"Offline adaptive sampling planner"});R.setPipeline(this._offlineAdaptivePipeline),R.setBindGroup(0,P),R.dispatchWorkgroups(Math.ceil(v/64)),R.end(),T.copyBufferToBuffer(w,0,E,0,m),T.copyBufferToBuffer(S,0,E,m,m),T.copyBufferToBuffer(M,0,E,m*2,m),this._device.queue.submit([T.finish()]);let B=!1;try{await E.mapAsync(GPUMapMode.READ);const U=E.getMappedRange(),D=new Float32Array(U,0,v).slice(),I=new Float32Array(U,m,v).slice(),z=new Uint32Array(U,m*2,v).slice(),C={width:t,height:a,tileSize:l,columns:c,rows:u,meanLuminance:D,variance:I,sampleTargets:z};let $=o,G=0;for(let F=0;F<v;F++){const X=z[F];$=Math.max($,X);const j=F%c,Z=Math.floor(F/c),ce=Math.min(l,t-j*l),we=Math.min(l,a-Z*l);G+=X*ce*we}return this._offlineAdaptiveHistory={history:C,varianceBuffer:S},this._rtUniform.views.adaptiveSampling[0]=1,B=!0,y?.varianceBuffer!==S&&y?.varianceBuffer.destroy(),{maximumTarget:$,averageTarget:G/(t*a),history:C}}finally{E.mapState==="mapped"&&E.unmap(),E.destroy(),w.destroy(),M.destroy(),b.destroy(),g&&_.destroy(),B||S.destroy()}}_updateGPUBuffer(e,t,a,r=Xn){const n=this._device,s=Math.max(a.byteLength,r),o=Math.min(n.limits?.maxBufferSize??1/0,n.limits?.maxStorageBufferBindingSize??1/0);if(s>o)throw new RangeError(`${e} buffer requires ${s} bytes; device storage buffer limit is ${o} bytes.`);if((t==null||t.size<s)&&(this._needsUpdateBindGroups=!0,t&&t.destroy(),t=n.createBuffer({label:e,size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,mappedAtCreation:s<2147483648}),s<2147483648))return new Uint8Array(t.getMappedRange()).set(new Uint8Array(a.buffer,a.byteOffset,a.byteLength)),t.unmap(),t;const l=64*1024*1024;for(let c=0;c<a.byteLength;c+=l)this._device.queue.writeBuffer(t,c,a.buffer,a.byteOffset+c,Math.min(l,a.byteLength-c));return t}_uniformBuffer(e){return this._needsUpdateBindGroups=!0,this._device.createBuffer({size:e,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}_storageBuffer(e){return this._needsUpdateBindGroups=!0,this._device.createBuffer({size:Math.max(16,e),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})}_preparePhotonTarget(){if(!this._photonMapping)return;const{WGPUPhotonMap:e,defaultPhotonMapPhotons:t}=Bi();this._photonMap??=new e(this._device);const a=this._photonMap.get(this._activeTarget)?.data,r=this._causticSettings?.photonMapping,n=typeof r=="object"?r.photonsPerSample:void 0,s=this._photonMap.ensure(this._activeTarget,Number.isFinite(n)&&n>0?n:t(this._width,this._height,at.photonCountDivisor));a!==s.data&&(this._needsUpdateBindGroups=!0)}updatePipeline(){if(!(this._disposed||this._skyError||(this._lightTracing||this._photonMapping)&&this._causticError)){if((this._lightTracing||this._photonMapping)&&!Bi())return this._causticLoading??=M0().then(()=>{},e=>{this._causticError=e instanceof Error?e:new Error(String(e))});if(!this._skyBaker&&this._skyLoading)return this._skyLoading;if(this._needsUpdateMeshData||this._needsUpdateMeshMembership||this._pendingGeometryUpdates.size||this._needsRefitTLAS||this._dirtyColorMeshes.size||this._pendingMaterialUpdate||this._needsUpdateLightSamplingData){this._resourceError=void 0;for(const[e,t]of this._traceVariants)t.status==="failed"&&this._traceVariants.delete(e);this._aovPipelinesFailed&&(this._aovPipelines=new WeakMap,this._aovPipelinesFailed=!1)}if(this._awaitingRetirement=this._bindless?.retirement,this._awaitingRetirement)return this._awaitingRetirement;if(!this._resourceError)try{this._needsUpdateMeshData?this._updateMeshData():this._needsUpdateMeshMembership&&this._updateMeshMembership(),this._pendingGeometryUpdates.size&&this._updateGeometryData(),this._needsRefitTLAS&&this._refitMeshInstances(),this._dirtyColorMeshes.size&&this._updateMeshColors(),this._pendingMaterialUpdate&&this._updateMaterialData(),this._setCaustics(this._causticSettings),this._needsUpdateLightSamplingData&&this._updateLightSamplingData(),this._setCaustics(this._causticSettings),(this._lightTracing||this._photonMapping)&&(this._causticBounds=B0(this._visibleMeshes(),this._isCausticCaster)),this._targetTransport.set(this._activeTarget,+this._lightTracing|+this._photonMapping<<1),this._preparePhotonTarget(),(this._radianceCacheOption||this._radianceCaches)&&this._selectRadianceCache(),this.graphs.tick(this._activeCompiles+this._queuedCompiles.length);const e=this._preparedMeshData?.geometry;this._rtUniform.vertexLayout&&L_(this._constants,this._rtUniform.vertexLayout);const t=JSON.stringify([this._constants,this._hasDisplacement,this._alphaBlendStrategy,this._blasLayoutMask,this._causticKey,!!this._bindless,...this._captureReflections?["reflections"]:[],...this._radianceCache?["radiance-cache"]:[]])+(this._localContinuation??""),a=(M,E)=>this._traceRequest(M,E,t);let r;const n=()=>{if(!r){const M=this.shaderPrefetch==="editing"?this.graphs.editingPlan(this._hasUniversalVariant?E=>{const P=a(!0,E),T=B=>{const U=this._traceVariants.get(B.signature)?.status;return U==="pending"||U==="ready"},R=this._editingRequest;return T(P)?(this._acceptedEditingFamily=P.editingFamily,!0):(R?.editingFamily&&T(R)&&(this._acceptedEditingFamily=R.editingFamily),!!P.editingFamily&&P.editingFamily===this._acceptedEditingFamily)}:void 0):void 0;r={plan:M,request:M&&a(!0,M)}}return r.request},s=()=>this._traceVariants.get(n()?.signature??"")?.status==="ready",o=this.graphs.candidate(!!this._rayTracePipeline,s),l=Ln(this._constants,o,e),c=JSON.stringify([o.key,gt(o),l,!!this._constants.SPECTRAL&&this._shareSpectralPrefix,this._hasDisplacement,this._alphaBlendStrategy,this._blasLayoutMask,this._bakePipelineConstants,this._causticKey,!!this._bindless,...this._captureReflections?["reflections"]:[],...this._radianceCache?["radiance-cache"]:[]])+(this._localContinuation??"");if(c===this._activeInputs&&this._rayTracePipeline&&this._rayTraceBindGroups&&!this._needsUpdateBindGroups){(this._needsPhotonTargetBindGroups||this._needsUpdateOutputBindGroup)&&(this._needsPhotonTargetBindGroups=!1,this._needsUpdateOutputBindGroup=!1,this._updateBindGroups()),this._requestedVariant=this._activeVariant,this._maintainShaderPrefetch();return}this._rtUniform.views.sceneFeatureFlags[0]=Of(l);const u=a(!1,o);let f=u;if(this.shaderPrefetch==="editing"){const M=n()??a(!0,this.graphs.prefetchedEditingPlan()??o);this._editingRequest=M.signature===u.signature?void 0:M;const E=r?.plan&&this._lobeVariantFirst&&!o.key?a(!0,o):void 0;this._editingFallbackRequest=E?.signature!==M.signature?E:void 0,this._leanRequest=void 0;const P=U=>this._traceVariants.get(U.signature)?.status==="ready",T=this.graphs.upgrading&&!!this._activeVariant&&this._activeVariant!==this._traceVariants.get(M.signature)&&this._activeVariant.baseSignature===t,R=!!r?.plan||gt(M.graphPlan)===gt(o),B=P(M)&&R?M:E&&P(E)&&gt(E.graphPlan)===gt(o)?E:void 0;this._editingRequest&&!P(u)&&B&&!T&&(f=B,this._leanRequest={...u,since:performance.now()})}const{constants:d,hasAlpha:h,hasSceneAlpha:p,defineCode:v,pipelineConstantsKeys:m,structureKey:y,capabilities:g,baseSignature:_,signature:b}=f,x=this._traceVariants.get(b);x?.status==="failed"&&x.graphKey&&x.graphRevision<this.graphs.revision&&this._traceVariants.delete(b);const w=this._traceVariants.get(b)??this._startTraceVariant(b,d,{hasAlpha:h,hasSceneAlpha:p,defineCode:v,pipelineConstantsKeys:m,structureKey:y,capabilities:g,graphPlan:f.graphPlan,baseSignature:t,blasLayoutMask:f.blasLayoutMask,editingFamily:f.editingFamily,continuation:f.continuation,captureReflections:f.captureReflections,radianceCache:f.radianceCache},this.graphs.compileRole(f.graphPlan));if(this._requestedVariant=w,this._canTraceOldGraph=!!this._activeVariant&&this._activeVariant.baseSignature===t&&this._activeVariant.graphKey!==w.graphKey,w.status==="pending"){if(this._requestQueuedCompile(w,this.graphs.compileRole(f.graphPlan)),this._canTraceOldGraph){this._needsUpdateBindGroups&&(this._updateBindGroups(),this._needsUpdateBindGroups=!1);return}return w.settled}if(w.status==="failed"){if(this.graphs.abandonUpgrade(w.graphKey)){console.warn("Specialized material graph variant failed; keeping the installed variant.",w.error);return}o.key&&this.graphs.fail(this.graphs.revision,w.error);return}this._installTraceVariant(w,c);const S=this.shaderPrefetch==="editing"&&n()?void 0:this.graphs.prefetch(this._activeCompiles+this._queuedCompiles.length);if(S&&JSON.stringify(Ln(this._constants,S,e))===JSON.stringify(l))if(this.shaderPrefetch==="editing")this._editingRequest=a(!0,S);else{const M=_+`
`+gt(S);this._traceVariants.has(M)||this._startTraceVariant(M,d,{hasAlpha:h,hasSceneAlpha:p,defineCode:v,pipelineConstantsKeys:m,capabilities:g,graphPlan:S,baseSignature:t,continuation:f.continuation,captureReflections:f.captureReflections,structureKey:JSON.stringify({...JSON.parse(y),graph:gt(S)})},"prefetch")}this._maintainShaderPrefetch()}catch(e){this._resourceError=e,this._needsUpdateBindGroups=!0,console.error("Failed to update WebGPU ray tracing resources.",e)}}}_traceRequest(e,t,a){const r=this._preparedMeshData?.geometry,n=Ln(this._constants,t,r),s=!!t.shape?.universal,o=s&&!!this._rtUniform.vertexLayout,l=e&&s&&o&&!this._causticKey&&!this._transport,c=l?h0(n):e?{...n,...Py(s,r)}:n,u=cc(c),f={...c,...u},d=!!f.HAS_ALPHA_BLEND&&this._alphaBlendStrategy==="deterministic-source-over",h=!!f.HAS_ALPHA,p=wh(f,o),v=Do.map(S=>`const ${S} = ${f[S]};`).join(`
`),m={shareSpectralPrefix:!!f.SPECTRAL&&this._shareSpectralPrefix,hasDisplacement:o||this._hasDisplacement,...o?{runtimeVertexLayout:!0}:{},continuation:this._localContinuation,caustics:this._causticKey,bindless:!!this._bindless,hasAlpha:d,hasSceneAlpha:h,hasAnisotropyDirections:!!f.USE_ANISOTROPY_DIRECTIONS,hasCoatNormals:!!f.USE_COAT_NORMAL_FRAMES,blasLayoutMask:l?this._blasLayoutMask|1:this._blasLayoutMask,bakePipelineConstants:this._bakePipelineConstants,...this._captureReflections?{captureReflections:!0}:{},...this._radianceCache?{radianceCache:!0}:{}},y=JSON.stringify({graph:gt(t),...m,defineCode:v,constants:p.filter(S=>!(S in u)).map(S=>[S,f[S]])}),g=l?u:e?By(u,s):this._shaderCapabilities.find(y,u)??cc(n,y===this._retainedShaderStructure?this._retainedShaderCapabilities:void 0);Object.assign(f,g);const _=p.map(S=>[S,f[S]]),b=JSON.stringify({...m,defineCode:v,constants:_}),x=l?JSON.stringify({...m,defineCode:v,constants:_.filter(([S])=>S!=="HAS_BEVEL"),graph:gt(t)}):void 0,w=gt(t)?b+`
`+gt(t):b;return{constants:f,hasAlpha:d,hasSceneAlpha:h,defineCode:v,pipelineConstantsKeys:p,structureKey:y,capabilities:g,baseSignature:b,signature:w,editingFamily:x,graphPlan:t,fallbackSignature:a,continuation:m.continuation,blasLayoutMask:m.blasLayoutMask,captureReflections:this._captureReflections,radianceCache:!!this._radianceCache}}startEditingPrefetch(){if(this.shaderPrefetch!=="editing"||!this._rtUniform.vertexLayout)return;const e=this.graphs.editingPlan();if(!e)return;const t=this._traceRequest(!0,e,"");this._editingRequest=t,this._traceVariants.has(t.signature)||this._startTraceVariant(t.signature,t.constants,{...t,baseSignature:""},"prefetch")}_maintainShaderPrefetch(){if(this.shaderPrefetch!=="editing"||!this._activeVariant)return;const e=this._activeCompiles+this._queuedCompiles.length===0,t=s=>this._startTraceVariant(s.signature,s.constants,{...s,baseSignature:s.fallbackSignature},"prefetch"),a=this._leanRequest;if(a){const s=this._traceVariants.get(a.signature);s?.status==="ready"?(this._leanRequest=void 0,this._activeInputs=void 0):s?.status==="failed"||this._failedPrefetch.has(a.signature)?this._leanRequest=void 0:!s&&e&&performance.now()-a.since>=Ly&&t(a);return}const r=this._editingRequest,n=this._editingFallbackRequest;if(n&&e&&!this._traceVariants.has(n.signature)&&!this._failedPrefetch.has(n.signature)&&this._traceVariants.get(r?.signature??"")?.status!=="ready"){t(n);return}r&&e&&!this._traceVariants.has(r.signature)&&!this._failedPrefetch.has(r.signature)&&t(r)}_installTraceVariant(e,t){const a=this.graphs.generation;this.graphs.installShader(e.graphKey)&&(this.graphs.generation!==a&&this.invalidateRadianceCache(),this.graphs.compilation={sourceBytes:e.diagnostics.sourceBytes,sourceGenerationTimeMs:e.diagnostics.sourceGenerationTimeMs,moduleCreationTimeMs:e.diagnostics.moduleCreationTimeMs,totalTimeMs:e.diagnostics.totalTimeMs},this._emissiveTriangles=this._collectEmissiveTriangles(),this._updateLightSamplingData(),this._materialsBuffer=this._updateGPUBuffer("Materials",this._materialsBuffer,this._materialBufferArray(),It*4),this._needsUpdateBindGroups=!0),this._canTraceOldGraph=!1,this._queues?.use(this._device,$i,e.continuation),this._activeVariant!==e&&(this._activeVariant=e,this._rayTracePipeline=e.pipeline,this._depthCompute=e.depthCompute,this._needsUpdateBindGroups=!0);const r=()=>E0(this._analyticLights,this._emissiveTriangles,this._causticBounds[3],this._envImageSource&&"sky"in this._envImageSource?mc(this._envImageSource):Nl(this._envImageSource)),n=()=>at.aggregateCasters?[this._causticBounds]:Is(this._visibleMeshes(),this._isCausticCaster);this._lightTracing&&this._causticLight&&(this._causticLight.setDistribution(n(),r()),this._causticLight.use(e.lightEmitter)),this._photonMapping&&this._photonMap&&(this._photonMap.emission.setDistribution(n(),r()),this._photonMap.emission.use(e.photonEmitter)),(this._needsUpdateBindGroups||this._needsPhotonTargetBindGroups||this._needsUpdateOutputBindGroup)&&(this._needsUpdateBindGroups=!1,this._needsPhotonTargetBindGroups=!1,this._needsUpdateOutputBindGroup=!1,this._updateBindGroups()),this._retainedShaderCapabilities=e.capabilities,this._retainedShaderStructure=e.structureKey,this._shaderCapabilities.remember(e.structureKey,e.capabilities),this._activeInputs=t}_startTraceVariant(e,t,a,r="edit"){this._hasUniversalVariant||=!!a.graphPlan.shape?.universal,a.editingFamily&&(this._acceptedEditingFamily=a.editingFamily);const n=!!t.SPECTRAL&&this._shareSpectralPrefix,s=this._bakePipelineConstants,o=this._bindless,l=!!a.graphPlan.shape?.universal&&!!this._rtUniform.vertexLayout,c=l||this._hasDisplacement,u=a.blasLayoutMask??this._blasLayoutMask,f=this._lightTracing,d=this._photonMapping,h=l&&s&&Ma()==="d3d12"&&!t.SPECTRAL&&!a.hasAlpha&&u===1&&!this._transport&&!this._causticKey&&!f&&!d,p=this._causticKey,v=this._transport,{hasAlpha:m,hasSceneAlpha:y,defineCode:g,pipelineConstantsKeys:_,captureReflections:b,radianceCache:x}=a,w=this._causticGraphFlags,S=f?this._causticLight??=new(Bi()).WGPUCausticLightPass(this._device):void 0,M=d?this._photonMap?.emission:void 0,E={label:"Ray Trace",entryPoint:"main",firstFrameRequired:!0,status:"compiling",startedAtMs:0,concurrentCompilationCount:1},P=a.continuation&&cv(a.continuation,this._device.limits,t,$i,!!(o||b||x||v||p||f||d||at.debugGroup>=0)),T={continuation:P,graphKey:gt(a.graphPlan),graphRevision:this.graphs.revision,baseSignature:a.baseSignature,status:"pending",capabilities:a.capabilities,structureKey:a.structureKey,settled:void 0,diagnostics:{status:"compiling",sourceBytes:0,sourceLines:0,pipelineCount:1,completedPipelineCount:0,sourceGenerationTimeMs:0,moduleCreationTimeMs:0,modules:[],pipelines:[{...E}],maximumConcurrentPipelineCount:1,peakConcurrentPipelineCount:1}},R=this._device,B=o?[0,1]:[0,1,2];let U=0;const D=async()=>{U=ai();const C={...hp(a.graphPlan,!!t.USE_ANISOTROPY_DIRECTIONS||!!t.USE_COAT_NORMAL_FRAMES,!f&&!d),materialXNormals:!!t.USE_MATERIALX_NORMAL_MAPS,causticGraphFlags:w},$=de=>{let W=Bi().causticLightCompute(t,u,c,de,"",at.fullEmissionRandom!==!1,!0,!0,!1,!0,C,!0);return o?vc(W,this._textureSelection.support.enable):W},G=JSON.stringify([gt(a.graphPlan),p,!!o,n,!!t.SPECTRAL,m,y,c,h,t.USE_ANISOTROPY_DIRECTIONS,t.USE_COAT_NORMAL_FRAMES,u,g,_,s&&_.map(de=>t[de]),...b?["reflections"]:[],...x?["radiance-cache"]:[]])+(P??"");let F=this._traceModules.get(G);if(!F){let de=k_(t,{materialHooks:C,continuation:P,maxPathEvents:Kn,emissiveInstanceIndices:!0,hasDisplacement:c,channelIndependentRis:!!t.SPECTRAL,shareSpectralPrefix:n,hasAlpha:m,hasSceneAlpha:y,...v?.features,lightTracing:f,photonMapping:d,photonMaxDepth:at.photonMaxDepth??20,photonDirectSubset:at.photonDirectSubset,debugGroup:at.debugGroup,workgroupSize:v?.workgroupSize??$i,hasAnisotropyDirections:!!t.USE_ANISOTROPY_DIRECTIONS,hasCoatNormals:!!t.USE_COAT_NORMAL_FRAMES,blasLayoutMask:u,cameraProjectionInverse:!0,previewJitter:!0,perInstanceBounds:!0,compactVertices:!0,runtimeVertexLayout:l,unifiedEditingQueries:h,dynamicEnvironment:!0,displayAovStorage:!0,analyticLightStorage:!0,...b?{radianceOutputs:!0}:{},radianceCache:x,transmissionDenoisingGuides:!0},s);o&&(de=vc(de,this._textureSelection.support.enable)),T.diagnostics.sourceGenerationTimeMs=ai()-U;const W=ai();F={module:this._shaderCache.createShaderModule({label:"Ray Trace",code:de}),bytes:de.length,lines:N_(de),fingerprint:$_(de)},T.diagnostics.moduleCreationTimeMs=ai()-W,this._traceModules.set(G,F),this._traceModules.size>8&&this._traceModules.delete(this._traceModules.keys().next().value)}Object.assign(T.diagnostics,{sourceBytes:F.bytes,sourceLines:F.lines,modules:[{label:"Ray Trace",sourceBytes:F.bytes,sourceLines:F.lines,sourceFingerprint:F.fingerprint}]});const{module:X}=F;if(b&&R.limits.maxStorageBuffersPerShaderStage<(o?11:10))throw new RangeError("Reflection motion exceeds the device storage-buffer binding limit.");const j=pv(this._shaderCache,!!P,!!o,d,b,!!x),Z=s?void 0:_.reduce((de,W)=>(de[W]=+t[W],de),{}),ce=S&&$("lightTracing"),we=M&&$("photonMapping");R.pushErrorScope("validation");const{clock:ie}=Fc(R),fe=ie.start(ai()),oe=this._shaderCache.createComputePipelineAsync({label:"Ray Trace",layout:j,compute:{module:X,entryPoint:"main",constants:Z}}),_e=R.popErrorScope().catch(()=>null);let ue;try{ue=await oe;const{ms:de,overlapMs:W}=ie.end(fe,ai());this.graphs.observeCompile(a.graphPlan,F.bytes,de,W);const he=await _e;if(he)throw he}catch(de){ie.end(fe,ai());const W=await _e,xe=((await X.getCompilationInfo().catch(()=>{}))?.messages??[]).filter(H=>H.type==="error");throw xe.length?new Error(xe.map(H=>`Ray Trace WGSL ${H.lineNum}:${H.linePos} ${H.message}`).join(`
`)):Gc(de,W)?de:new Error(Ey(de,W))}const Re=S||M?B.map(de=>ue.getBindGroupLayout(de)):[],[Ue,He]=await Promise.all([S?.prepare(ce,Re,!!o),M?.prepare(we,Re,!!o)]);Object.assign(T,{pipeline:ue,lightEmitter:Ue,photonEmitter:He,depthCompute:{module:X,constants:Z}})},I=(C,$)=>{const G=ai()-U;Object.assign(T.diagnostics,{status:C,completedPipelineCount:C==="ready"?1:0,error:$,pipelines:[{...E,status:C,error:$,endedAtMs:G,durationMs:G}],pipelineCompilationTimeMs:G,totalTimeMs:G})},z=()=>D().then(()=>{T.status="ready",this.graphs.compiled(T.graphKey),I("ready")},C=>{if(I("failed",zo(C)),!this._disposed){if(r==="prefetch"&&this._failedPrefetch.add(e),!s&&Gc(C)){this._bakePipelineConstants=!0,this._traceVariants.delete(e),console.warn("WebGPU pipeline specialization failed; retrying with constants baked into WGSL.");return}if(this._requestedVariant!==T){this._traceVariants.delete(e),T.status="failed";return}T.status="failed",T.error=C,console.error("Failed to update WebGPU ray tracing pipeline.",C)}});if(T.settled=new Promise(C=>{this._queuedCompiles.push({variant:T,signature:e,role:r,run:z,release:C})}),this._traceVariants.set(e,T),this._queuedCompiles.length>Dy){const C=this._queuedCompiles.findIndex(G=>G.role!=="edit"),$=this._queuedCompiles.splice(C>=0?C:0,1)[0];this._traceVariants.get($.signature)===$.variant&&this._traceVariants.delete($.signature),$.release()}for(const[C,$]of this._traceVariants){if(this._traceVariants.size<=Cy)break;$.status!=="pending"&&$!==this._activeVariant&&C!==this._editingRequest?.signature&&this._traceVariants.delete(C)}return this._pumpCompiles(),T}_pumpCompiles(){for(let e;(e=cp(this._queuedCompiles,this._activeCompiles,Ty,Oy))>=0;){const t=this._queuedCompiles.splice(e,1)[0];this._activeCompiles++,t.run().finally(()=>{this._activeCompiles--,t.release(),this._disposed||this._pumpCompiles()})}}_requestQueuedCompile(e,t){const a=this._queuedCompiles.findIndex(n=>n.variant===e);if(a<0)return;const[r]=this._queuedCompiles.splice(a,1);t==="edit"&&(r.role="edit"),this._queuedCompiles.push(r),this._pumpCompiles()}_prepareAovPipelines(e,t=!1){const a=this._rayTracePipeline;if(!a||!this._depthCompute)return;const r=(_t(e)&Rp)!==0;let n=this._aovPipelines.get(a);n||(n=new Map,this._aovPipelines.set(a,n));const s=(_t(e)&Rl)!==0,o=Number(r)+Number(t)*2+Number(s)*4;let l=n.get(o);if(!l){l={},n.set(o,l);const c=l,u=this._bindless,f=u?2:3,d=this._device.createBindGroupLayout({entries:[{binding:5,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:6,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:7,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:8,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:9,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}]}),h={bindGroupLayouts:Array.from({length:f},(m,y)=>a.getBindGroupLayout(y)).concat(d)},p=this._device.createPipelineLayout(u?ms(h):h),v={...this._depthCompute,constants:{...this._depthCompute.constants,DEPTH_QUERY_MODE:1,AOV_REFLECTANCE:r?1:0,AOV_COMPACT:t?1:0,AOV_PRIMARY:s?1:0}};Promise.all([this._shaderCache.createComputePipelineAsync({label:"AOV accumulation",layout:p,compute:{...v,entryPoint:"aovTrace"}}),this._shaderCache.createComputePipelineAsync({label:"AOV center",layout:p,compute:{...v,entryPoint:"aovTraceCenter"}})]).then(([m,y])=>{c.accumulation=m,c.center=y},m=>{c.error=m,this._aovPipelinesFailed=!0})}if(l.error)throw l.error;return l}prepareAovs(e,t=!1){const a=this._prepareAovPipelines(e,t);return!!a?.accumulation&&!!a.center}renderAovs(e,t,a,r,n,s,o){const l=this._rayTraceBindGroups;if(!l||!this._tlas||!this._preparedMeshData||!n.length)return!1;e.history.captureDeformation=n.includes("motion");const c=!!s&&n.every(m=>Vu.includes(m)),u=this._prepareAovPipelines(n,c);if(!u?.accumulation||!u.center)return!1;e.resize(s?.width??this._width,s?.height??this._height,c,(_t(n)&Rl)!==0,this._captureReflections);const f=this._bindless,d=f?2:3,h=Math.min(a,r);if(e.centerReady&&e.samples>=h)return!0;if(!e.frame){const m=c?void 0:this._aovPrimitiveCache.get(this._preparedMeshData,this._tlas,this._blasBase/16),y=this._raster&&vf(t,this._raster),g=o&&Kg(y??t.getProjectionMatrix(this._targetAspect),o,e.width,e.height),_=g0(this._preparedMeshData,this._tlas,t,e.width,e.height,e.history,m,!1,g??y);e.frame=_.frame,e.setScene(_.words,m)}this._device.queue.writeBuffer(this._uniforms.rtUniform,0,this._rtUniform.buffer),this._device.queue.writeBuffer(this._uniforms.cameraUniform,0,this._cameraUniformData());const p=this._device,v=(m,y)=>{const g=p.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM,mappedAtCreation:!0});new Uint32Array(g.getMappedRange()).set([e.width,e.height,y,_t(n)]),g.unmap();const _=p.createBindGroup({layout:m.getBindGroupLayout(d),entries:[{binding:5,resource:{buffer:e.accumulation}},{binding:6,resource:{buffer:e.center}},{binding:7,resource:{buffer:e.scene}},{binding:8,resource:{buffer:g}},{binding:9,resource:{buffer:e.previousCenter}}]}),b=p.createCommandEncoder({label:"AOV"}),x=b.beginComputePass();f?.table&&nr(x,f.table),x.setPipeline(m);for(let w=0;w<d;w++)x.setBindGroup(w,l[w]);x.setBindGroup(d,_),x.dispatchWorkgroups(Math.ceil(e.width/8),Math.ceil(e.height/8)),x.end(),p.queue.submit([b.finish()]),g.destroy()};for(e.centerReady||(c||v(u.center,0),e.centerReady=!0,e.history.accept(e.frame)),(_t(n)&Bp)===0&&(e.samples=h);e.samples<h;)v(u.accumulation,e.samples),e.samples++;return!0}async pickSurface(e,t,a){const r=this._preparedMeshData,n=this._tlas;if(!r||!n)return;const s=await this._readDepthSamples({x:e,y:t,size:0},a,!0);if(!(!s||r!==this._preparedMeshData||n!==this._tlas))return v0(r,n,s)}readDepthSamples(e,t){return this._readDepthSamples(e,t)}async _readDepthSamples(e,t,a=!1){const r=this._rayTracePipeline,n=this._rayTraceBindGroups,s=this._bindless,o=s?.revision;if(!r||!n||!this._depthCompute||this.isCompilingShader())return;const l=As(e,t??this._width/this._height);if(a&&l.set([-1,-1],2),this._depthTracePipeline!==r||!this._depthPipeline){const v=this._shaderCache.createBindGroupLayout({label:"Depth query output",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}]}),m={label:"Depth query layout",bindGroupLayouts:(s?[0,1]:[0,1,2]).map(g=>r.getBindGroupLayout(g)).concat(v)},y=this._shaderCache.createPipelineLayout(s?ms(m):m);this._depthTracePipeline=r,this._depthPipeline=this._shaderCache.createComputePipelineAsync({label:"Depth query",layout:y,compute:{...this._depthCompute,entryPoint:"depthQuery",constants:{...this._depthCompute.constants,DEPTH_QUERY_MODE:1}}})}const c=await this._depthPipeline;if(r!==this._rayTracePipeline||n!==this._rayTraceBindGroups||s!==this._bindless||o!==s?.revision)return;const u=this._device,f=gf*16,d=u.createBuffer({label:"Depth samples",size:f,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC}),h=u.createBuffer({label:"Depth readback",size:f,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),p=u.createBuffer({label:"Depth area",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});try{u.queue.writeBuffer(p,0,l);const v=u.createBindGroup({layout:c.getBindGroupLayout(s?2:3),entries:[{binding:0,resource:{buffer:d}},{binding:4,resource:{buffer:p}}]}),m=u.createCommandEncoder({label:"Depth query"}),y=m.beginComputePass();s?.table&&nr(y,s.table),y.setPipeline(c);for(let _=0;_<(s?2:3);_++)y.setBindGroup(_,n[_]);y.setBindGroup(s?2:3,v),y.dispatchWorkgroups(1),y.end(),m.copyBufferToBuffer(d,0,h,0,f),u.queue.submit([m.finish()]),await h.mapAsync(GPUMapMode.READ);const g=new Float32Array(h.getMappedRange());return a?g.slice(0,4):ng(g)}finally{h.mapState==="mapped"&&h.unmap(),h.destroy(),d.destroy(),p.destroy()}}isCompilingShader(){return(this._lightTracing||this._photonMapping)&&!!this._causticLoading&&!Bi()&&!this._causticError||!!this._skyLoading&&!this._skyBaker&&!this._skyError||!!this._awaitingRetirement||!this._canTraceOldGraph&&this._requestedVariant?.status==="pending"}isPipelineReady(){return!!this._rayTracePipeline&&!!this._rayTraceBindGroups}getPipelineError(){return(this._lightTracing||this._photonMapping?this._causticError:void 0)??this._skyError??this._resourceError??(this._canTraceOldGraph?void 0:this._requestedVariant?.error)}_updateBindGroups(){const{_device:e}=this,t=this._rayTracePipeline;if(!t)throw new Error("WebGPU ray tracing bind-group pipeline is not ready.");if(!this._bvhBuffer||!this._instancesBuffer)throw new Error("WebGPU BVH buffers are not ready.");const a=[this._bvhBuffer,this._instancesBuffer,this._attrBuffers,this._materialsBuffer].map((d,h)=>({binding:h,resource:{buffer:d}})),r=[...this._bindless?[]:[{binding:0,resource:this._mapsSampler},{binding:1,resource:this._maps.createView()}],{binding:3,resource:{buffer:this._bindless?.metadata??this._mapInfoUniform}},{binding:4,resource:this._envTex.createView()},{binding:5,resource:this._envDistributionTex.createView()},{binding:6,resource:this._backgroundTex.createView()},...this._photonMapping?[{binding:11,resource:this._photonMap.get(this._activeTarget).data.createView()},{binding:12,resource:this._photonMap.get(this._activeTarget).headers.createView()}]:[],{binding:8,resource:this._lightSamplingTexture.createView()},{binding:9,resource:this._openPbrEnergyLut.createView()},{binding:10,resource:this._adaptiveSamplingTexture.createView()}],n=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:this._bindless?a.concat(r.map(d=>({...d,binding:d.binding+4}))):a}),s=this._bindless?void 0:e.createBindGroup({layout:t.getBindGroupLayout(1),entries:r}),o=e.createBindGroup({layout:t.getBindGroupLayout(this._bindless?1:2),entries:Object.keys(this._uniforms).map((d,h)=>({binding:h,resource:{buffer:this._uniforms[d]}}))});if(this._photonMapping){const d=r.map(p=>p.binding===11||p.binding===12?{...p,resource:this._photonMap.placeholder.createView()}:p),h=e.createBindGroup({layout:t.getBindGroupLayout(this._bindless?0:1),entries:this._bindless?a.concat(d.map(p=>({...p,binding:p.binding+4}))):d});this._photonEmissionGroups=this._bindless?[h,o]:[n,h,o]}const l=this._targetOutputs.get(this._activeTarget),c=this._radianceCache,u=this._queues?.current?.buffer,f=l.queue===u&&l.pipeline===t&&l.cache===c&&l.bindGroup||e.createBindGroup({layout:t.getBindGroupLayout(this._bindless?2:3),entries:[...u?[{binding:Dr,resource:{buffer:u}}]:[],...l.buffers.map((d,h)=>({binding:h===4?14:h,resource:{buffer:d}})),...c?[{binding:Ao,resource:{buffer:c.buffer}},{binding:Eo,resource:{buffer:this._radianceCacheLimit}}]:[]]});l.queue=u,l.bindGroup=f,l.pipeline=t,l.cache=c,this._rayTraceBindGroups=[n,...s?[s]:[],o,f]}createPass(e,t,a,r,n=0){if(this._needsUpdateAnalyticLightsBuffer){const y=Uy(this._analyticLights,this._materialData.getLightTexturesIndices(),this._analyticLightSelectionPmfs,this._iesProfileTexelOffsets);this._device.queue.writeBuffer(this._uniforms.analyticLights,0,y.buffer,0,y.buffer.byteLength),this._needsUpdateAnalyticLightsBuffer=!1}const s=Math.ceil(this._width/a[0]),o=Math.ceil(this._height/a[1]);this._device.queue.writeBuffer(this._uniforms.rtUniform,0,this._rtUniform.buffer),t&&(e.clearBuffer(this._outColorBuffer),e.clearBuffer(this._outNormalBuffer),e.clearBuffer(this._outAlbedoBuffer),e.clearBuffer(this._outShadowCatcherBuffer),this._outReflectedRadianceBuffer&&e.clearBuffer(this._outReflectedRadianceBuffer));const l=this._rtUniform.views.scaleOffset,c=l[2]===a[0]-1&&l[3]===a[1]-1,u=this._lightTracing&&c;let f=this._radianceCache;if(f){const y=this._radianceCacheOption,g=(typeof y=="object"?y.maxCachedSamples:void 0)??dr,_=this._radianceCacheLimitData;_[0]!==g&&(_[0]=g,this._device.queue.writeBuffer(this._radianceCacheLimit,0,_)),n<g?this._radianceCaches.prepare(e,f,this._metersPerUnit):f=void 0}const d=c?f:void 0,h=this._photonMapping&&l[2]===0&&l[3]===0;if(h&&this._photonMap){const y=this._causticSettings?.photonMapping,g=typeof y=="object"?y.initialRadius:void 0,_=Number.isFinite(g)&&g>0?g:Math.max((at.photonPerCasterRadius?Is(this._visibleMeshes(),this._isCausticCaster).reduce((w,S)=>Math.max(w,S[3]),0):this._causticBounds[3])*.03,1e-4),b=Math.max(1,this._rtUniform.views.sampleCount[0]-this._rtUniform.views.sampleSequenceOffset[0]+1),x=St();bi(x,this._viewProjInv),this._photonMap.encode(e,this._photonEmissionGroups,this._activeTarget,Bi().photonRadius(_,at.photonDebugBatch??b,at.photonAlpha??2/3,this._photonMap.get(this._activeTarget).count,at.photonRadiusScaling),{querySet:r?.querySet,resourceTable:this._bindless?.table,orthographic:!this._causticPerspective,progressiveBatch:b,width:this._width,height:this._height,clear:t,run:!0,photons:1,batch:Math.floor(this._rtUniform.views.sampleCount[0]),...this._transport?.uniform,viewProjection:x,casterSphere:this._causticBounds,cameraScale:this._causticCameraScale})}const p={label:"Path trace"},v=r?.querySet;v&&(p.timestampWrites={querySet:v,beginningOfPassWriteIndex:0,...d?{}:{endOfPassWriteIndex:1}});const m=e.beginComputePass(p);if(this._bindless?.table&&nr(m,this._bindless.table),!this._rayTracePipeline||!this._rayTraceBindGroups)throw new Error("WebGPU ray tracing pass was submitted before it was ready.");if(dv(m,this._rayTracePipeline,this._rayTraceBindGroups,s,o,this._transport?.workgroupSize??$i,this._queues?.current),m.end(),d&&this._radianceCaches.update(e,d,v),this._lightTracing&&this._causticLight){const y=St();bi(y,this._viewProjInv);const g=this._causticSettings?.lightTracing,_=typeof g=="object"?g.photonsPerSample:void 0,b=Math.min(this._device.limits.maxComputeWorkgroupsPerDimension*64,Math.max(1,Math.round(Number.isFinite(_)?_:this._width*this._height/4)));this._causticLight.encode(e,this._rayTraceBindGroups.slice(0,this._bindless?2:3),this._activeTarget,{querySet:u?v:void 0,width:this._width,height:this._height,clear:t,run:!!u,photons:b,batch:Math.floor(this._rtUniform.views.sampleCount[0]),...this._transport?.uniform,resourceTable:this._bindless?.table,orthographic:!this._causticPerspective,viewProjection:y,casterSphere:this._causticBounds,cameraScale:this._causticCameraScale})}return(u?1:0)|(h?2:0)}async getDebugBVHData(){if(!this._bvhCPU)throw new Error("software-bvh exposes no CPU-readable BVH debug buffer");const e=new ArrayBuffer(this._bvhDataBytes);return this._writeBVH(e,this._bvhCPU.tlas,this._bvhCPU.blases),{buffer:e}}getDiagnostics(){const e=this._materialData instanceof Al?this._materialData.textureAtlasStats:void 0,t=this.graphs.diagnosticsState;if(this._lightTracing||this._photonMapping){const a=this.graphs.requested;a.graphs.forEach((r,n)=>{const s=a.materials?.[n];if(!r||!s||s.unlit||s.shadowCatcher)return;const o=["emissionColor","emissionLuminance",...s.emissionLuminance>0?["coatColor","coatWeight"]:[]];for(const l of o)l in r.terminal&&(t.status!=="compiling"&&(t.status="failed"),t.diagnostics.push({code:"unsupported-transport",materialId:s.aovId,port:l,message:`Material ${s.aovId}: ${l} uses constant emission with light tracing or photon mapping because graph emission is not evaluated at light emission points.`}))})}return{textureAtlas:e,materialTextures:{requested:this._textureSelection.requested,active:this._bindless?"bindless":"atlas",fallbackReason:this._textureSelection.fallbackReason,...this._bindless?.diagnostics??{textureCount:e?.textureCount??0,estimatedBytes:e?.estimatedBytes??0,scale:e?.scale??1,metadataBytes:0,resourceTableCapacity:0,retiredBytes:0}},shaderCompilation:this._requestedVariant?.diagnostics,materialGraphs:t,lightSampling:{emissiveTriangles:this._emissiveTriangles.length,activeChoices:this._rtUniform.views.lightChoiceCount[0],totalWeight:this._rtUniform.views.lightWeightTotal[0],domains:this._lightDomainDiagnostics},bvh:{tlasTraversalStackSize:this._constants.TLAS_STACK_SIZE,blasTraversalStackSize:this._constants.BLAS_STACK_SIZE}}}setAlphaBlendStrategy(e){const t=e==="deterministic-source-over"?e:"stochastic";return t===this._alphaBlendStrategy?!1:(this._alphaBlendStrategy=t,!0)}hasDepthOfField(){return this._apertureRadius>0}setBounce(e){const t=Hf(e,Kn),a=this._bounces!==t;return this._bounces=t,this._rtUniform.views.bounces[0]=t,a}setDirectLightCandidates(e){const t=e==="auto"?e:wo(e),a=this._directLightCandidates!==t;return this._directLightCandidates=t,this._rtUniform.views.directLightCandidates[0]=t==="auto"?this._autoDirectLightCandidates:t,a}setClamping(e){const t=this._clamping!==e;return this._rtUniform.views.clamping[0]=e??0,this._clamping=e,t}setBevelSamples(e){const t=Rf(e),a=this._bevelSamples!==t;return a&&(this._bevelSamples=t,this._constants.BEVEL_SAMPLES=t),a}setSamplingPattern(e,t,a=0){const r=Y0(e,t,a),{code:n,logSPP:s}=r,o=this._rtUniform.views,l=this._constants.SAMPLING_PATTERN!==n||o.sequenceSeed[0]!==a>>>0||n===1&&o.zSobolLogSPP[0]!==s;return this._constants.SAMPLING_PATTERN=n,X0(o,r),l}setSampleSequenceOffset(e){this._rtUniform.views.sampleSequenceOffset[0]=e}setVarianceMoments(e){this._rtUniform.views.varianceMoments[0]=e?1:0}setAdaptiveSamplingTargets(e){if(this._rtUniform.views.adaptiveSampling[0]=e?1:0,!e)return;const{width:t,height:a,data:r}=e;if(t<=0||a<=0||r.length!==t*a)throw new Error("Adaptive sample targets do not match their dimensions.");this._ensureAdaptiveSamplingTexture(t,a),this._device.queue.writeTexture({texture:this._adaptiveSamplingTexture},r,{bytesPerRow:t*Float32Array.BYTES_PER_ELEMENT},[t,a])}_shareSpectralPrefix=!0;setQuality(e){this._shareSpectralPrefix=e.dispersionWavelengths!==1,this._radianceCacheOption=e.radianceCache??!1,ko.prototype._setCaustics.call(this,e.caustics),this._directLightCandidates=e.directLightCandidates;const t=e.directLightCandidates==="auto"?this._autoDirectLightCandidates:e.directLightCandidates;q0(this._rtUniform.views,{...e,directLightCandidates:t},Kn)}invalidateRadianceCache(){this._radianceCaches?.invalidate()}_selectRadianceCache(){const e=this._activeTarget,t=this._radianceCacheOption;let a;if(t&&!this._constants.HAS_VOLUMES&&l0(this._device.limits,!!this._bindless,this._captureReflections)){const r=this._rtUniform.views,n=this._causticSettings?.photonMapping,s=this._photonMapping&&typeof n=="object"?n.initialRadius:void 0,o=s!==void 0&&s>0&&Number.isFinite(s)?s:void 0,l=JSON.stringify([r.clamping[0],this._constants.HAS_BEVEL&&r.bevel[0]?this._bevelSamples:0,this._causticKey,o]);this._radianceCaches??=new c0(this._device),this._radianceCacheLimit||(this._radianceCacheLimitData=new Uint32Array(1),this._radianceCacheLimit=this._uniformBuffer(this._radianceCacheLimitData.byteLength)),a=this._radianceCaches.select(e,l,t===!0||t.shareAcrossRenders!==!1)}else this._radianceCaches?.release(e);this._radianceCache=a,this._targetOutputs.get(e)?.cache!==a&&(this._needsUpdateBindGroups=!0)}_setCaustics(e){this._causticSettings=e;const t=$f()?.configure(this,"webgpu",!!this._constants?.HAS_VOLUMES);this._transport?.enabled&&(this._needsUpdateLightSamplingData=!0),this._transport=t,this._causticGraphFlags=!!(e?.lightTracing||e?.photonMapping)&&this._visibleMeshes().some(o=>o.materials.some(l=>Br(l,this._graphTerminals)));const a=!!(e?.lightTracing||e?.photonMapping)&&this._visibleMeshes().some(o=>o.materials.some(this._isCausticCaster)),r=!(e?.lightTracing||e?.photonMapping)||!a||!L0(this._visibleMeshes(),this._isCausticCaster);this._lightTracing=!!e?.lightTracing&&a&&r;const n=!!e?.photonMapping&&a&&r;this._photonMapping=n;const s=!this._lightTracing&&!this._photonMapping;this.graphs.emissionSampling!==s&&(this.graphs.emissionSampling=s,this._preparedMeshData&&this._materialData&&(this._materialsBuffer=this._updateGPUBuffer("Materials",this._materialsBuffer,this._materialBufferArray(),It*4),this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0,this._needsUpdateBindGroups=!0)),this._causticKey=this._transport?.enabled||this._lightTracing||this._photonMapping?`${this._lightTracing}/${this._photonMapping}/${at.fullEmissionRandom!==!1}/${at.photonMaxDepth??20}/${at.debugGroup}/${at.photonDirectSubset!==!1}/${this._transport?.key??""}${this._causticGraphFlags?"/graph-casters":""}`:""}_setEnvMap(e){const t=this._device;if(!yy(e,this._envImageSource)||!this._envTex){this._envImageSource=e;const a=e&&"sky"in e?e:void 0;if(a&&(a.width+2>t.limits.maxTextureDimension2D||a.height+1>t.limits.maxTextureDimension2D))throw new RangeError("ProceduralSky resolution exceeds the device texture size limit.");const r=e&&(a||e.width*e.height>=65536)&&es.supported(t,e.width,e.height);if(a&&!r)throw new RangeError("ProceduralSky resolution exceeds the GPU sampling storage limit; reduce resolution.");const n=e&&!("sky"in e)&&!r?by(e):void 0,s=e?e.width+2:1,o=e?e.height+1:1,l=e?.width??1,c=e?.height??1,u=!this._envTex||this._envTex.width!==l||this._envTex.height!==c||!this._envDistributionTex||this._envDistributionTex.width!==s||this._envDistributionTex.height!==o;if(u){this._envTex?.destroy(),this._envDistributionTex?.destroy();const f=GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT;this._envTex=t.createTexture({format:"rgba32float",usage:f|GPUTextureUsage.STORAGE_BINDING,label:"Env",size:{width:l,height:c,depthOrArrayLayers:1}}),this._envDistributionTex=t.createTexture({format:"rg32float",usage:f|GPUTextureUsage.STORAGE_BINDING,label:"Env Distribution",size:{width:s,height:o,depthOrArrayLayers:1}})}e?("sky"in e?this._bakeSky("env",e,this._envTex):t.queue.writeTexture({texture:this._envTex},e.data.buffer,{bytesPerRow:e.width*4*4},{width:e.width,height:e.height,depthOrArrayLayers:1}),r&&(!("sky"in e)||this._skyBaker)?(this._envDistribution??=new es(t),this._envDistribution.build(this._envTex,this._envDistributionTex)):n&&(this._envDistribution?.dispose(),t.queue.writeTexture({texture:this._envDistributionTex},n.data.buffer,{bytesPerRow:n.width*4*2},{width:n.width,height:n.height,depthOrArrayLayers:1}))):this._envDistribution?.dispose(),this._needsUpdateBindGroups||=u}this._constants.USE_ENVMAP=!!e}_visibleMeshes(){return this._meshes.filter(e=>e.visible)}setMeshes(e,t){this._appendOnly=!!t?.added?.length;for(const p of t?.colors??[])this._dirtyColorMeshes.add(p);if(fm(e)&&(this._needsUpdateMeshData=!0),t&&this._preparedMeshData&&this._materialData&&!this._needsUpdateMeshData&&!this._needsUpdateMeshMembership&&e===this._meshes){const p=this._materialChanges.classify(t.materials??[]);if(p.level!=="geometry"&&Z_(this._preparedMeshData,t.geometries??[])){t.materials?.length&&(this._pendingMaterialUpdate=X_(this._pendingMaterialUpdate,p,t.materials),H_(this._meshSnapshot,t.materials));for(const v of t.geometries??[])this._pendingGeometryUpdates.add(v);for(const v of this._meshSnapshot)this._pendingGeometryUpdates.has(v.geometry)&&(v.geometryVersion=v.geometry.version);for(const v of t.transforms??[]){const m=this._snapshotByMesh.get(v);m&&(m.matrix=Array.from(v.transform),this._dirtyTransformMeshes.add(v),this._needsRefitTLAS=!0)}for(const v of t.visibility??[]){const m=this._snapshotByMesh.get(v);m&&(m.visible=v.visible),this._needsUpdateMeshMembership=!0}return!!t.materials?.length||!!t.transforms?.length||!!t.colors?.length||!!t.geometries?.length||!!t.visibility?.length}}const a=t?.materials?.length||t?.colors?.length?void 0:t?.transforms,r=!!t?.materials?.length;if(a&&!a.some(p=>p instanceof Mt)&&e===this._meshes&&this._meshSnapshot.length===e.length&&this._meshSnapshot.every(p=>p.geometryVersion===p.geometry.version&&p.bvh===je(p.geometry))){let p=!1;for(const v of a){const m=this._snapshotByMesh.get(v);if(!m)continue;const y=v.transform;m.matrix.length===y.length&&m.matrix.every((g,_)=>g===y[_])||(m.matrix=Array.from(y),this._dirtyTransformMeshes.add(v),p=!0)}return p&&(this._needsRefitTLAS=!0),p}const n=this._meshSnapshot,s=V_(e),o=q_(s,n),l=!this._needsUpdateMeshData&&o&&this._preparedMeshData?this._membershipCache.update(this._preparedMeshData,e):void 0;if(l){const p=Y_(n,l.materials,this._preparedMeshData.materials);return this._pendingMembershipData=l,this._meshes=e,this._meshSnapshot=s,this._snapshotByMesh=tr(s),this._needsUpdateMeshMembership=!0,this._needsRefitTLAS=!1,this._dirtyTransformMeshes.clear(),p&&(this._pendingMaterialUpdate={level:"textures",emission:!0,emissiveMap:!0,materials:new Set(l.materials)}),!0}if(!!this._residentPreparedMeshData&&(s.length!==n.length||s.some((p,v)=>p.mesh!==n[v]?.mesh||p.visible!==n[v]?.visible))&&s.every(p=>{const v=this._residentSnapshotByMesh.get(p.mesh);return!!v&&p.colorVersion===v.colorVersion&&p.instanceColors===v.instanceColors&&p.geometry===v.geometry&&p.bvh===v.bvh&&p.materials.length===v.materials.length&&p.materials.every((m,y)=>m===v.materials[y])&&p.materialKeys.every((m,y)=>m===v.materialKeys[y])&&p.geometryVersion===v.geometryVersion&&this._materialChanges.classify(p.materials).level==="params"&&p.positionArray===v.positionArray&&p.indexArray===v.indexArray&&p.materialIndexArray===v.materialIndexArray&&p.matrix.every((m,y)=>m===v.matrix[y])}))return this._meshes=e,this._meshSnapshot=s,this._snapshotByMesh=tr(s),this._needsUpdateMeshMembership=!0,this._needsRefitTLAS=!1,this._dirtyTransformMeshes.clear(),!0;const u=s.length!==n.length||s.some((p,v)=>{const m=n[v];return!m||p.mesh!==m.mesh||p.instanceCount!==m.instanceCount||p.geometry!==m.geometry||p.bvh!==m.bvh||p.colorVersion!==m.colorVersion||p.instanceColors!==m.instanceColors||p.materials.length!==m.materials.length||p.materials.some((y,g)=>y!==m.materials[g])||p.materialKeys.some((y,g)=>y!==m.materialKeys[g])||p.positionArray!==m.positionArray||p.positionArray.length!==m.positionArray.length||p.positionItemSize!==m.positionItemSize||p.indexArray!==m.indexArray||p.indexArray.length!==m.indexArray.length||p.indexItemSize!==m.indexItemSize||p.materialIndexArray!==m.materialIndexArray||p.materialIndexArray?.length!==m.materialIndexArray?.length||p.materialIndexItemSize!==m.materialIndexItemSize}),f=!u&&s.some((p,v)=>p.geometryVersion!==n[v].geometryVersion),d=u||f,h=!u&&s.some((p,v)=>p.instanceVersion!==n[v].instanceVersion||p.instanceTransforms!==n[v].instanceTransforms||p.matrix.some((m,y)=>m!==n[v].matrix[y]));return this._meshes=e,s.forEach((p,v)=>{const m=n[v];m?.geometry===p.geometry&&(m.positionArray!==p.positionArray||m.indexArray!==p.indexArray)&&(ei(p.geometry,void 0),this._geometriesNeedRefit.add(p.geometry)),p.geometryVersion>0&&(!m||p.geometry!==m.geometry||p.geometryVersion!==m.geometryVersion)&&this._geometriesNeedRefit.add(p.geometry)}),this._meshSnapshot=s,this._snapshotByMesh=tr(s),d?(this._needsUpdateMeshData=!0,this._needsUpdateMeshMembership=!1,this._needsRefitTLAS=!1,this._dirtyTransformMeshes.clear()):h&&(this._needsRefitTLAS=!0,s.forEach((p,v)=>{(p.instanceVersion!==n[v].instanceVersion||p.instanceTransforms!==n[v].instanceTransforms||p.matrix.some((m,y)=>m!==n[v]?.matrix[y]))&&this._dirtyTransformMeshes.add(p.mesh)})),(r||!t&&!d&&!h)&&(this._needsUpdateMeshData=!0),d||h||r||!t}setTextureAtlasBudget(e){const t=Number.isFinite(e)?Math.max(4,Math.floor(e)):Yi;return t===this._maxTextureArrayBytes?!1:(this._maxTextureArrayBytes=t,this._needsUpdateMeshData=!0,!0)}setAnalyticVolumes(e){const t=N0(this._rtUniform,e,this._constants,this._runtimeVertexLayout);t.buffer.byteLength!==this._rtUniform.buffer.byteLength&&(this._uniforms.rtUniform.destroy(),this._uniforms.rtUniform=this._uniformBuffer(t.buffer.byteLength)),this._rtUniform=t,this.invalidateRadianceCache()}setBackground(e){this._rtUniform.views.backgroundMapTransform.set(ay(e)),this._rtUniform.views.backgroundMapRotation.set(iy(e)),this._constants.USE_BACKGROUND=!!e;const t=e&&!Array.isArray(e)?ry(e):void 0;this._constants.USE_BACKGROUND_MAP=!!t,Array.isArray(e)&&this._rtUniform.views.backgroundColor.set(new zc(e));const a=e&&!Array.isArray(e)&&"type"in e&&e.type==="GroundedSkybox"?e:void 0;this._rtUniform.views.groundedBackgroundParams.set(a?[Math.max(a.height,1e-4),Math.max(a.radius,1e-4),a.groundHeight??0,1]:[0,0,0,0]),this._rtUniform.views.groundedBackgroundCenter.set(a?.center??[0,0]),this._constants.USE_GROUNDED_BACKGROUND=!!a,this._rtUniform.views.backgroundFlags[0]=(e?1:0)|(t?2:0)|(a?4:0)|this._rtUniform.views.backgroundFlags[0]&2147483648,this._setBackgroundMap(t)}_setBackgroundMap(e){if(e===this._backgroundImageSource&&this._backgroundTex)return;this._backgroundImageSource=e;const t=e?.width??1,a=e?.height??1;if(e&&"sky"in e&&(t>this._device.limits.maxTextureDimension2D||a>this._device.limits.maxTextureDimension2D))throw new RangeError("ProceduralSky resolution exceeds the device texture size limit.");const r=!this._backgroundTex||this._backgroundTex.width!==t||this._backgroundTex.height!==a;if(r&&(this._backgroundTex?.destroy(),this._backgroundTex=this._device.createTexture({format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.STORAGE_BINDING,label:"Background",size:{width:t,height:a,depthOrArrayLayers:1}})),e&&"sky"in e)this._bakeSky("background",e,this._backgroundTex);else if(e){const n=e.data,s=n instanceof Float32Array?n:n instanceof Uint8Array||n instanceof Uint8ClampedArray?Float32Array.from(n,o=>o/255):Float32Array.from(n);this._device.queue.writeTexture({texture:this._backgroundTex},s.buffer,{bytesPerRow:t*4*4},{width:t,height:a,depthOrArrayLayers:1})}this._needsUpdateBindGroups||=r}_collectEmissiveTriangles(){const e=this._preparedMeshData,t=Wm(this._tlas),a=e.instanceBindings.map((r,n)=>{const s=new Array(r.mesh.instanceData?.count??1).fill(-1);if(Array.isArray(e.instances))s[0]=t.get(n)??-1;else for(const o of e.instances.bindingSlots[n]??[])s[e.instances.localIndices[o]]=t.get(o)??-1;return{...r,instanceSlots:s}});return e.emissiveBindings=a.filter(r=>r.materialIndices.some(n=>{const s=e.materials[n];return!s.unlit&&!s.shadowCatcher&&ut(this.graphs.emissionProposal(s)??ri(s))>1e-8})),this._emissiveCache.collect(e.emissiveBindings,e.materials)}_updateLightSamplingData(){this._constants.LIGHT_CAPABILITIES=u0(this._analyticLights.map(f=>f.type),this._emissiveTriangles.length);const e=K0(this._analyticLights,this._emissiveTriangles,this._envImageSource&&"sky"in this._envImageSource?mc(this._envImageSource):Nl(this._envImageSource),this._device.limits.maxTextureDimension2D,this._lightChoices,this._lightSamplingScratch,this._shadowCatcherLightChoices,!0);this._autoDirectLightCandidates=Z0(this._analyticLights,this._lightChoices),this._directLightCandidates==="auto"&&(this._rtUniform.views.directLightCandidates[0]=this._autoDirectLightCandidates),this._analyticLightSelectionPmfs=e.analyticPmfs,this._iesProfileTexelOffsets=e.profiles.offsets,this._lightDomainDiagnostics=e.domains;const{lightWidth:t,lightHeight:a,lightData:r}=e;J0(this._rtUniform.views,e);const n=!this._lightSamplingTexture||t!==this._lightSamplingTextureSize[0]||a!==this._lightSamplingTextureSize[1];(!this._lightSamplingTexture||t!==this._lightSamplingTextureSize[0]||a!==this._lightSamplingTextureSize[1])&&(this._lightSamplingTexture?.destroy(),this._lightSamplingTexture=this._device.createTexture({label:"Light sampling data",size:[t,a],format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),this._lightSamplingTextureSize=[t,a],this._needsUpdateBindGroups=!0);const s=this._lightSamplingData,o=n||!s||this._lightSamplingTriangleCount!==this._emissiveTriangles.length,l=new Uint32Array(r.buffer),c=s&&new Uint32Array(s.buffer);let u=-1;for(let f=0;f<=a;f++){let d=f<a&&o;if(f<a&&!o){for(let h=f*t*4;h<(f+1)*t*4;h++)if(l[h]!==c[h]){d=!0;break}}d&&u<0&&(u=f),!d&&u>=0&&(this._device.queue.writeTexture({texture:this._lightSamplingTexture,origin:[0,u]},r.subarray(u*t*4,f*t*4),{bytesPerRow:t*16},{width:t,height:f-u}),u=-1)}this._lightSamplingScratch=s,this._lightSamplingData=r,this._lightSamplingTriangleCount=this._emissiveTriangles.length,this._needsUpdateAnalyticLightsBuffer=!0,this._needsUpdateLightSamplingData=!1}_uploadBVH(e,t){const a=Wn(e,t);this._constants.TLAS_STACK_SIZE=Ca(a.tlas,Number(this._constants.TLAS_STACK_SIZE??0)),this._constants.BLAS_STACK_SIZE=Ca(a.blas,Number(this._constants.BLAS_STACK_SIZE??0),32);const r=t.reduce((v,m)=>v+m.bvh.buffer.byteLength,0),n=Math.min(this._device.limits?.maxBufferSize??1/0,this._device.limits?.maxStorageBufferBindingSize??1/0),s=this._uploadedBlases;if(this._bvhBuffer&&this._bvhCPU&&e.buffer.byteLength<=this._blasBase&&s.length===t.length&&t.every((v,m)=>v.bvh.buffer===s[m])){this._device.queue.writeBuffer(this._bvhBuffer,0,e.buffer),this._bvhCPU={tlas:e,blases:t};const v=this._updateGPUBuffer("Instances",this._instancesBuffer,new Float32Array(e.instancesBuffer));return v!==this._instancesBuffer&&(this._needsUpdateBindGroups=!0),this._instancesBuffer=v,!1}if(this._bvhBuffer&&this._bvhCPU&&e.buffer.byteLength<=this._blasBase&&s.length<t.length&&s.every((v,m)=>v===t[m].bvh.buffer)&&r<=this._blasCapacity){this._device.queue.writeBuffer(this._bvhBuffer,0,e.buffer);let v=this._blasBase+s.reduce((y,g)=>y+g.byteLength,0);for(let y=s.length;y<t.length;y++){const g=t[y].bvh.buffer;this._device.queue.writeBuffer(this._bvhBuffer,v,g),v+=g.byteLength}this._uploadedBlases=t.map(y=>y.bvh.buffer),this._bvhCPU={tlas:e,blases:t},this._bvhDataBytes=this._blasBase+r;const m=this._updateGPUBuffer("Instances",this._instancesBuffer,new Float32Array(e.instancesBuffer));return m!==this._instancesBuffer&&(this._needsUpdateBindGroups=!0),this._instancesBuffer=m,!1}const l=e.buffer.byteLength;let c=Math.ceil((l+Math.min(l>>2,1<<20)+256)/256)*256;c+r>n&&(c=Math.ceil(l/16)*16);const u=c+r;if(u>n)throw new RangeError(`BVH buffer requires ${u} bytes; device storage buffer limit is ${n} bytes.`);const f=Math.min(n-c,Math.ceil((r+Math.min(r>>1,64*1024*1024)+256)/256)*256);this._blasCapacity=f,this._blasBase=c,this._uploadedBlases=t.map(v=>v.bvh.buffer);let d=this._bvhBuffer;if(!d||d.size<Math.max(c+f,Xn)){d?.destroy();const v=Math.max(c+f,Xn);d=this._device.createBuffer({label:"BVH",size:v,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,mappedAtCreation:v<2147483648}),v<2147483648?(this._writeBVH(d.getMappedRange(),e,t),d.unmap()):this._uploadBVHBlocks(d,e,t)}else this._uploadBVHBlocks(d,e,t);this._bvhCPU={tlas:e,blases:t},this._bvhDataBytes=u;const h=c/16,p=this._updateGPUBuffer("Instances",this._instancesBuffer,new Float32Array(e.instancesBuffer));return(d!==this._bvhBuffer||p!==this._instancesBuffer)&&(this._needsUpdateBindGroups=!0),this._bvhBuffer=d,this._instancesBuffer=p,this._rtUniform.views.blasOffset.set([h]),!0}_uploadBVHBlocks(e,t,a){this._device.queue.writeBuffer(e,0,t.buffer);let r=this._blasBase;for(const n of a){for(let o=0;o<n.bvh.buffer.byteLength;o+=67108864)this._device.queue.writeBuffer(e,r+o,n.bvh.buffer,o,Math.min(67108864,n.bvh.buffer.byteLength-o));r+=n.bvh.buffer.byteLength}}_writeBVH(e,t,a){const r=new Uint8Array(e);r.set(new Uint8Array(t.buffer));let n=this._blasBase;for(const s of a)r.set(new Uint8Array(s.bvh.buffer),n),n+=s.bvh.buffer.byteLength}_updateMeshData(){const e=this._preparedMeshData,t=this._materialData,a=this._attributeData,r=this._attributeStride,n=this._attributeOffsets;this._pendingGeometryUpdates.clear(),this._emissiveCache=new Fl(S=>ut(this.graphs.emissionProposal(S)??ri(S)));const s=this._meshes;for(const S of this._geometriesNeedRefit)(s.some(E=>E.geometry===S&&!!E.materials[0]?.displacementMap&&(E.materials[0].displacementScale!==0||E.materials[0].displacementBias!==0))||Ah(this._preparedMeshData,S)||!je(S)||!df(je(S),S))&&ei(S,void 0);this._geometriesNeedRefit.clear();const o=tg(s,{mergeAttributes:!1});this._preparedMeshData=o,this._membershipCache.capture(o),this._pendingMembershipData=void 0,this._needsUpdateMeshMembership=!1;const l=o.geometry,c=o.materials,u=s.length===0||o.instances.length===0,f=jn(o.instances,o.blases);this._tlas=f,this._uploadBVH(f,o.blases);const d=this._appendOnly&&e&&t&&c.length===e.materials.length&&c.every((S,M)=>S===e.materials[M]),h=d?t:this._materialData=this._createMaterialData(c,this._analyticLights,{maxTextureArrayBytes:this._maxTextureArrayBytes,maxTextureArrayLayers:this._device.limits.maxTextureArrayLayers,maxTextureDimension2D:this._device.limits.maxTextureDimension2D});this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0;const p=_0(o.geometries,c.some(S=>!!S.displacementMap)),{stride:v,offsets:m}=p,y=o.geometries.reduce((S,M)=>S+M.vertexCount,0)*v,g=p.constants.HAS_TRIANGLE_MATERIAL?this._bvhDataBytes/16:0,_=e&&a&&!p.constants.HAS_TRIANGLE_MATERIAL&&e.geometries.length<o.geometries.length&&e.geometries.every((S,M)=>S===o.geometries[M])&&r===v&&n.length===m.length&&n.every((S,M)=>S===m[M])?e.geometries.reduce((S,M)=>S+M.vertexCount,0):0,b=new Uint32Array(y+g);_&&b.set(a.subarray(0,_*v)),p.constants.MATERIALINDEX_OFF=y;for(let S=0;S<o.geometries.length;S++){const M=o.geometries[S];if(_&&S<e.geometries.length)continue;const E=o.geometryRegions.get(M);hc(M,b,v,m,0,M.vertexCount,E.vertexOffset,!1,!!p.constants.COLOR_FLOAT,!!p.constants.NORMAL_FLOAT)}if(this._attributeData=b,this._attributeStride=v,this._attributeOffsets=m,Object.assign(this._constants,p.constants),this._packTriangleMaterials(o,f),_&&this._attrBuffers&&this._attrBuffers.size>=b.byteLength){const S=_*v*4;this._device.queue.writeBuffer(this._attrBuffers,S,b.buffer,S,b.byteLength-S)}else this._attrBuffers=this._updateGPUBuffer("Attributes",this._attrBuffers,b,Math.ceil((b.byteLength+Math.min(b.byteLength>>1,64*1024*1024)+255)/256)*256);d||(this._materialsBuffer=this._updateGPUBuffer("Materials",this._materialsBuffer,this._materialBufferArray(),It*4));const x=Wn(f,o.blases),w={bvh2:1,bvh4:2,"bvh-gpu":4,cwbvh:8};this._blasLayoutMask=o.blases.reduce((S,M)=>S|w[M.bvh.layout??"bvh2"],0),Object.assign(this._constants,V0(x.tlas,x.blas,this._constants),p.constants),d||(this._updateMaterialConstants(c,h,l),this._updateTextures(h)),this._needsUpdateBindGroups=!0,this._rtUniform.views.isEmpty[0]=+u,this._meshSnapshot.forEach(S=>{S.bvh=je(S.geometry)}),this._residentPreparedMeshData=o,this._residentSnapshotByMesh=tr(this._meshSnapshot),this._materialChanges.capture(c),this._pendingMaterialUpdate=void 0,this._needsUpdateMeshData=!1,this._needsUpdateMeshMembership=!1,this._needsRefitTLAS=!1,this._appendOnly=!1}_updateMaterialConstants(e,t,a){e=t.capabilityMaterials??e;const r=e.some(s=>s.transmissionWeight>0);r!==this._hasTransmission&&(this._hasTransmission=r),this._hasShadowCatcher=e.some(s=>s.shadowCatcher);const n=t.getDisplacementMaps().length>0;this._hasDisplacement=n,delete this._constants.USE_MATERIALX_NORMAL_MAPS,Object.assign(this._constants,yv(e,t,a,this._bevelSamples,Number(this._constants.NUM_MAPS??0))),this._bindless?this._constants.NUM_MAPS=20:this.shaderPrefetch==="editing"&&this._rtUniform.vertexLayout&&(this._constants.NUM_MAPS=Math.max(Uf,Number(this._constants.NUM_MAPS)))}_packTriangleMaterials(e,t){if(!this._constants.HAS_TRIANGLE_MATERIAL)return;let a=Number(this._constants.MATERIALINDEX_OFF)+this._blasBase/16;e.geometries.forEach((r,n)=>{b0(r,e.geometryRegions.get(r).materialIndices,e.blases[n].bvh.buffer,this._attributeData,a),a+=e.blases[n].bvh.buffer.byteLength/16})}_refreshTriangleMaterials(e,t){if(!this._constants.HAS_TRIANGLE_MATERIAL)return;const a=Number(this._constants.MATERIALINDEX_OFF),r=a+this._bvhDataBytes/16;if(this._attributeData.length!==r){const n=new Uint32Array(r);n.set(this._attributeData.subarray(0,a)),this._attributeData=n}if(this._packTriangleMaterials(e,t),this._attrBuffers.size<this._attributeData.byteLength)this._attrBuffers=this._updateGPUBuffer("Attributes",this._attrBuffers,this._attributeData);else{const n=a*4,s=this._attributeData.byteLength,o=64*1024*1024;for(let l=n;l<s;l+=o)this._device.queue.writeBuffer(this._attrBuffers,l,this._attributeData.buffer,l,Math.min(o,s-l))}}_updateGeometryData(){const e=this._preparedMeshData,t=this._tlas;if(!this._constants.COLOR_FLOAT&&[...this._pendingGeometryUpdates].some(s=>s.color?.array.some(o=>!(o>=0&&o<=1)))){this._updateMeshData();return}rm(e.instances);const a=Q_(e,this._pendingGeometryUpdates);for(const{first:s,count:o,deformationOnly:l}of a.vertices){const c=e.geometries.find(d=>e.geometryRegions.get(d).vertexOffset===s);hc(c,this._attributeData,this._attributeStride,this._attributeOffsets,0,o,s,l,!!this._constants.COLOR_FLOAT,!!this._constants.NORMAL_FLOAT);const u=s*this._attributeStride*4,f=o*this._attributeStride*4;this._device.queue.writeBuffer(this._attrBuffers,u,this._attributeData.buffer,u,f)}for(const s of a.meshes)this._dirtyTransformMeshes.add(s);if(a.relocated)for(const s of e.instanceBindings)this._dirtyTransformMeshes.add(s.mesh);if(a.resized)e.instances=Zl(e.instanceBindings),Vl(t,e.instances,e.blases),this._uploadBVH(t,e.blases);else for(const{blas:s,offset:o}of a.blases)this._device.queue.writeBuffer(this._bvhBuffer,this._blasBase+o,s.buffer);this._constants.HAS_TRIANGLE_MATERIAL&&(a.relocated||a.vertices.some(s=>s.topologyChanged))&&this._refreshTriangleMaterials(e,t);const r={bvh2:1,bvh4:2,"bvh-gpu":4,cwbvh:8};this._blasLayoutMask=e.blases.reduce((s,o)=>s|r[o.bvh.layout??"bvh2"],0);const n=Wn(t,e.blases);this._constants.BLAS_STACK_SIZE=Ca(n.blas,Number(this._constants.BLAS_STACK_SIZE??0),32),this._meshSnapshot.forEach(s=>{s.bvh=je(s.geometry)}),this._needsRefitTLAS=!0,this._pendingGeometryUpdates.clear()}get _graphTerminals(){const e=this.graphs;return t=>e.evaluatedTerminals(t)}get _isCausticCaster(){const e=this.graphs,t=this._graphTerminals;return a=>{const r=a;return!Br(r,t)&&Gf(e.renderMaterials([r])[0])}}_materialBufferArray(){return P0(this._materialData.getBufferArray(),this._preparedMeshData.materials,this._graphTerminals)}_updateMaterialData(){const e=this._pendingMaterialUpdate,t=this._preparedMeshData;let a=this._materialData;e.level==="textures"?(a=this._materialData=this._createMaterialData(t.materials,this._analyticLights,{maxTextureArrayBytes:this._maxTextureArrayBytes,maxTextureArrayLayers:this._device.limits.maxTextureArrayLayers,maxTextureDimension2D:this._device.limits.maxTextureDimension2D}),this._updateTextures(a)):a.repackParams(t.materials),this._materialsBuffer=this._updateGPUBuffer("Materials",this._materialsBuffer,this._materialBufferArray(),It*4),this._updateMaterialConstants(t.materials,a,t.geometry),(e.emission||e.emissiveMap)&&(this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0),this._needsUpdateBindGroups=!0,this._materialChanges.capture([...e.materials]),this._pendingMaterialUpdate=void 0}_updateMeshMembership(){const e=this._pendingMembershipData??this._residentPreparedMeshData,t=this._pendingMembershipData;if(!e){this._needsUpdateMeshData=!0,this._needsUpdateMeshMembership=!1;return}const a=af(e,this._meshes),{instances:r}=a;this._preparedMeshData=a,t&&(this._residentPreparedMeshData=a),this._pendingMembershipData=void 0;const n=jn(r,a.blases);this._tlas=n,this._uploadBVH(n,a.blases)&&this._refreshTriangleMaterials(a,n),this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0,this._rtUniform.views.isEmpty[0]=+(r.length===0),this._meshSnapshot.forEach(s=>{s.bvh=je(s.geometry)}),this._needsUpdateMeshMembership=!1}_updateMeshColors(){const e=this._preparedMeshData,t=this._tlas;if(e&&t){const a=ag(e.instanceBindings,e.instances,this._dirtyColorMeshes),r=Vm(t,e.instances,a);if(this._instancesBuffer)for(const{offset:n,size:s}of r)this._device.queue.writeBuffer(this._instancesBuffer,n,t.instancesBuffer,n,s)}this._dirtyColorMeshes.clear()}_refitMeshInstances(){const e=this._preparedMeshData,t=this._tlas;if(!e||!t||!this._bvhBuffer||!this._instancesBuffer){this._needsUpdateMeshData=!0,this._needsRefitTLAS=!1;return}const a=ig(e.instanceBindings,this._dirtyTransformMeshes,e.instances);if(!a.size&&this._dirtyTransformMeshes.size&&nm(e.instances,e.instanceBindings)){this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1;return}const r=a.size>0,n=e.instances;if(e.instances=Zl(e.instanceBindings,r?e.instances:void 0,r?a:void 0),!hm(n,e.instances)){this._tlas=jn(e.instances,e.blases),this._uploadBVH(this._tlas,e.blases)&&this._refreshTriangleMaterials(e,this._tlas),this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0,this._rtUniform.views.isEmpty[0]=+(e.instances.length===0),this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1;return}const s=Vl(t,e.instances,e.blases,r?a:void 0,!0);for(const{offset:o,size:l}of s.tlasRanges)this._device.queue.writeBuffer(this._bvhBuffer,o,t.buffer,o,l);for(const{offset:o,size:l}of s.instanceRanges)this._device.queue.writeBuffer(this._instancesBuffer,o,t.instancesBuffer,o,l);(!r||e.emissiveBindings.some(({mesh:o})=>this._dirtyTransformMeshes.has(o)))&&(this._emissiveTriangles=this._collectEmissiveTriangles(),this._needsUpdateLightSamplingData=!0),this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1}_createMaterialData(...e){if(this.graphs.capabilities=this._bindless?"bindless":"atlas",this._bindless){const t=new bc(e[0],e[1],this.graphs),a=to(this._device,t.textures.length);if(!a)return t;this._textureSelection.fallbackReason=a;const r=this._bindless;this._retiredBindless.add(r),this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{r.dispose(),this._retiredBindless.delete(r)}),this._bindless=void 0}return new Al(e[0],e[1],e[2],this.graphs)}_updateTextures(e){if(e instanceof bc){this._bindless.update(e.textures,this._maxTextureArrayBytes),this._needsUpdateBindGroups=!0;return}const t=e.bufferData.mapInfo??[0,0,0,0],a=e.bufferData.mapTransform??[1,1,0,0],r=e.bufferData.mapUvChannel??[0],n=e.bufferData.mapColorLinear,s=+this._constants.NUM_MAPS,o=new zc(s*12);for(let y=0;y<t.length;y++)o[y]=t[y];for(let y=0;y<a.length;y++)o[s*4+y]=a[y];for(let y=0;y<r.length;y++)o[s*8+y*4]=r[y],o[s*8+y*4+1]=n[y],o[s*8+y*4+2]=e.bufferData.mapWrap[y*2],o[s*8+y*4+3]=e.bufferData.mapWrap[y*2+1];let l=this._mapInfoUniform;(!l||l.size!==o.byteLength)&&(l?.destroy(),l=this._uniformBuffer(o.byteLength),this._mapInfoUniform=l),this._device.queue.writeBuffer(l,0,o);const c=e.texture,u=this._maps,f=c?.storageType===Ae.HALF_FLOAT?"rgba16float":"rgba8unorm",d=f==="rgba16float"?8:4,h=Math.max(c?.width??1,1),p=Math.max(c?.height??1,1),v=Math.max(c?.source.length??1,2),m=this._device.limits.maxTextureArrayLayers;if(v>m)throw new Error(`The scene needs ${v} texture-array layers, but this GPU device supports ${m}.`);(!u||f!==u.format||h!==u.width||p!==u.height||v!==u.depthOrArrayLayers)&&(u&&u.destroy(),this._maps=this._device.createTexture({format:f,label:"Maps",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.RENDER_ATTACHMENT,size:{width:h,height:p,depthOrArrayLayers:v}}),this._needsUpdateBindGroups=!0),c?.source.forEach((y,g)=>{if(Vt(y)){if(!(y.data instanceof Uint8Array)&&!(y.data instanceof Uint16Array))throw new Error("Material texture atlas GPU upload requires RGBA8 or RGBA16F data.");this._device.queue.writeTexture({texture:this._maps,origin:[0,0,g]},y.data,{bytesPerRow:y.width*d,rowsPerImage:y.height},{width:y.width,height:y.height,depthOrArrayLayers:1});return}this._device.queue.copyExternalImageToTexture({source:y,flipY:c.flipYArray[g]},{texture:this._maps,origin:[0,0,g]},[y.width,y.height])})}setLights(e){const t=e.filter(o=>o.type==="DirectionalLight"||o.type==="SphereLight"||o.type==="SpotLight"||o.type==="RectLight"||o.type==="DiskLight"||o.type==="CylinderLight");if(t.length>Ll)throw new RangeError(`At most ${Ll} analytic lights are supported.`);const a=Math.max(16,t.length*kc*16);this._uniforms.analyticLights.size<a&&(this._uniforms.analyticLights.destroy(),this._uniforms.analyticLights=this._storageBuffer(a));const r=t.length,n=this._sceneEnvironment.update(e);this._rtUniform.views.environmentRotation.set(ty(e)),this._rtUniform.views.lightsCount[0]=r,this._setEnvMap(n);const s=this._rectLightTextures.update(t);this._analyticLights=t,s&&(this._needsUpdateMeshData=!0),this._needsUpdateAnalyticLightsBuffer=!0,this._needsUpdateLightSamplingData=!0}_updateViewProjInv(e,t){bi(t,e.getProjectionMatrix(this._targetAspect)),mr(t,e.transform,t)}setCamera(e){this._causticPerspective=e.projection==="perspective";const t=e.getProjectionMatrix(this._targetAspect);this._causticCameraScale=Math.abs(t[0]*t[5])/4,this._setCaustics(this._causticSettings);const a=this._viewProjInv;this._apertureRadius=Us(e),this._focusDistance=e.focusDistance,this._metersPerUnit=Cc(e),bi(this._projectionInv,t),mr(a,e.transform,this._projectionInv),Wr(this._cameraWorld,e.transform)}_cameraUniformData(){return G_(this._viewProjInv,this._cameraWorld,this._apertureRadius,this._focusDistance,this._metersPerUnit,this._projectionInv,this._raster)}cameraChanged(e){const t=St();return this._updateViewProjInv(e,t),!my(this._viewProjInv,t)||Us(e)!==this._apertureRadius||e.focusDistance!==this._focusDistance||Cc(e)!==this._metersPerUnit}setSize(e,t,a=e/t,r){this._raster=r,this._targetAspect=r?r.fullWidth/r.fullHeight:a,this._width=e,this._height=t;const n=this._rtUniform.views.outputSize;n[0]=e,n[1]=t;const s=this._outColorBuffer,o=e*t*4*4;if(s&&s.size===o&&this._captureReflections===!!this._outReflectedRadianceBuffer)return;this._needsUpdateBindGroups=!0;const l=[];for(let u of["Color","Normal","Albedo","ShadowCatcher"]){const f=this[`_out${u}Buffer`];f&&l.push(f),this[`_out${u}Buffer`]=this._device.createBuffer({label:"Ray Trace "+u,size:u==="ShadowCatcher"?e*t*Gv:o,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})}const c=[this._outColorBuffer,this._outNormalBuffer,this._outAlbedoBuffer,this._outShadowCatcherBuffer];this._outReflectedRadianceBuffer&&l.push(this._outReflectedRadianceBuffer),this._outReflectedRadianceBuffer=this._captureReflections?this._device.createBuffer({label:"Reflected radiance accumulation",size:o,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}):void 0,this._outReflectedRadianceBuffer&&c.push(this._outReflectedRadianceBuffer),this._targetOutputs.set(this._activeTarget,{buffers:c}),this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>l.forEach(u=>u.destroy()))}setJitter(e,t,a=!1){const r=this._rtUniform.views.sceneFeatureFlags;r[0]=r[0]&~Ps|(a?Ps:0);const n=this._rtUniform.views.jitter;n[0]=e,n[1]=t,this._device.queue.writeBuffer(this._uniforms.cameraUniform,0,this._cameraUniformData())}setSampleTiles(e,t,a,r){const n=this._rtUniform.views.scaleOffset;n[0]=e,n[1]=t,n[2]=a,n[3]=r}setSampleCount(e){this._rtUniform.views.sampleCount[0]=e}setReflectedMetalGuides(e){this._rtUniform.views.reflectedMetalGuides[0]=e?1:0}setTransmissiveOutputAlphaMin(e){this._rtUniform.views.transmissiveOutputAlphaMin[0]=e;const t=this._transmissiveAlphaMin!==e;return this._transmissiveAlphaMin=e,t}needsDenoiseAlpha(){return this._hasShadowCatcher||this._transmissiveAlphaMin<1&&this._hasTransmission}hasShadowCatcher(){return this._hasShadowCatcher}dispose(){this._disposed=!0,this._envDistribution?.dispose(),this._skyBaker?.dispose(),this._skyTasks.clear(),this._bindless?.dispose(),this._retiredBindless.forEach(a=>a.dispose()),this._retiredBindless.clear(),this._causticLight?.dispose(),this._photonMap?.dispose(),this._queues?.dispose(),this._radianceCaches?.dispose(),this._shaderCache.clear(),this._shaderCapabilities.clear(),new Set([...Array.from(this._targetOutputs.values()).flatMap(a=>a.buffers),this._mapInfoUniform,this._radianceCacheLimit,this._attrBuffers,this._materialsBuffer,this._bvhBuffer,this._instancesBuffer,this._offlineAdaptiveHistory?.varianceBuffer,...Object.values(this._uniforms)]).forEach(a=>a?.destroy()),new Set([this._maps,this._lightSamplingTexture,this._openPbrEnergyLut,this._envTex,this._envDistributionTex,this._backgroundTex,this._adaptiveSamplingTexture]).forEach(a=>a?.destroy());for(const a of this._queuedCompiles.splice(0))a.release();this._traceVariants.clear(),this._rayTracePipeline=void 0,this._rayTraceBindGroups=void 0}}function zy(i){let e=21,t=1/0,a=-1,r=1,n=1,s,o,l,c,u=0,f=0,d=0,h=0,p=i?Hy(i):6e5;function v(){a=-1,d=0,h=0}function m(b,x){u=b,f=x,v(),y()}function y(){const x=u/f;s=Math.ceil(3e3/Math.max(Math.round(3e3/Math.sqrt(p*x)),1)),o=Math.ceil(s/x),s>u&&o>f?(l=1,c=1,r=1,n=Math.round(s/u)*Math.round(o/f)):(n=1,l=Math.ceil(u/s),c=Math.ceil(f/o),r=l*c),r>t&&(r=t,l=Math.ceil(Math.sqrt(r)),c=Math.ceil(r/l),r=l*c,s=Math.ceil(u/l),o=Math.ceil(f/c))}function g(){const b=d/h,x=e-b;p+=5e3*Math.sign(x)*Math.sqrt(Math.abs(x)),p=Math.max(p,8192)}function _(b){a>=0&&b!=null&&Number.isFinite(b)&&b>0&&(d+=b,h++),a++,a%r===0&&(h&&(g(),y()),d=0,h=0,a=0);const x=a===r-1,w=a%l,S=Math.floor(a/l)%c;return{xIndex:w,yIndex:S,columns:l,rows:c,x:w*s,y:S*o,tileWidth:s,tileHeight:o,isFirstTile:a===0,isLastTile:x,samplesPerFrame:n}}return{nextTile:_,reset:v,setSize:m,setMaxTiles(b){t=b},setDesiredMsPerTile(b){e=b},getDesiredMsPerTile(){return e}}}function ky(i,e,t,a,r,n,s,o){const l=[i,e],c=t>0?a/t:1,u=Uo(c,.25,4),f=Math.sqrt(u),d=u/f;let h=Math.ceil(f*r[0]),p=Math.ceil(d*r[1]),v=1;h>l[0]*2&&(v*=Math.floor(h/l[0])),h=Math.min(h,l[0]),p>l[1]*2&&(v*=Math.floor(p/l[1])),p=Math.min(p,l[1]),h=Math.max(h,Math.min(i,Math.max(s,o[0]))),p=Math.max(p,Math.min(e,Math.max(s,o[1])));let m=Math.round(i/h),y=Math.round(e/p);h=Math.ceil(i/m),p=Math.ceil(e/y);let g=y*m;return g>n&&(g=n,m=Math.ceil(Math.sqrt(g)),y=Math.ceil(g/m),g=m*y,h=Math.ceil(i/m),p=Math.ceil(e/y)),{tileWidth:h,tileHeight:p,columns:m,rows:y,numTiles:g,samplesPerFrame:v}}const Wc=262144;function Ny(i,e){const t=i>0&&e>0?i/e:1;return[Math.min(i,Math.max(1,Math.round(Math.sqrt(Wc*t)))),Math.min(e,Math.max(1,Math.round(Math.sqrt(Wc/t))))]}const $y=.2,is=350,Fy=1.1,Gy=.2;function Wy(i,e,t,a,r,n,s){const o=a*i*e,l=Math.max(1,Math.floor(i/r)),c=Math.max(1,Math.floor(e/r)),u=t<is?Math.ceil(o/(is-t)):1,f=Uo(u,1,l*c);let d,h;const p=(g,_)=>!_||g.count<_.count||g.count===_.count&&Math.abs(g.columns-g.rows)<Math.abs(_.columns-_.rows);for(let g=1;g<=Math.min(l,f);g++){const _=Math.ceil(f/g);if(_>c)continue;const b=g*_,x={columns:g,rows:_,count:b};p(x,d)&&(d=x);const w=t+o/b,S=b*t/(b*t+o);w<=is&&S<=$y&&p(x,h)&&(h=x)}let{columns:v,rows:m,count:y}=h??d;return y>n&&(y=n,v=Math.ceil(Math.sqrt(y)),m=Math.ceil(y/v),y=v*m),{columns:v,rows:m,numTiles:y,tileWidth:Math.ceil(i/v),tileHeight:Math.ceil(e/m),samplesPerFrame:s}}function jy(i=1){let e=1,t=-1,a=-1,r=0,n=-1,s=0,o=0,l=[64,64],c=0,u=0,f=0,d=0,h=0,p=1,v=0,m=0,y=1/0,g,_=[0,0],b,x;function w(){g=void 0,_=[0,0],b=void 0,x=void 0}function S(){t++;const M=o>0?s/o:a;if(t%e===0&&(t=0),t===0&&r!==n){n=r;const R=o>0;let B;if(R&&g){const D=g.grid.numTiles/e;M>f*1.1&&M>g.time*(1-(1-D)*.5)&&(B=g,_=[B.grid.tileWidth,B.grid.tileHeight]),g=void 0}let U=B?.grid??ky(c,u,M,f,a>=0?l:Ny(c,u),y,i,_);if(R&&v>0&&m>0&&!x){const D={area:c*u/e,time:M};if(b&&Math.abs(D.area-b.area)>=Gy*Math.max(D.area,b.area)){const I=(D.time-b.time)/(D.area-b.area),z=D.time-I*D.area;Number.isFinite(I)&&I>0&&Number.isFinite(z)&&z>=f*Fy&&(x=Wy(c,u,z,I,i,y,U.samplesPerFrame))}b=D}x&&(U={...x,samplesPerFrame:U.samplesPerFrame},g=void 0),!x&&!B&&R&&U.numTiles>e&&(g={grid:{tileWidth:d,tileHeight:h,columns:v,rows:m,numTiles:e,samplesPerFrame:p},time:M}),s=0,o=0,d=U.tileWidth,h=U.tileHeight,v=U.columns,m=U.rows,e=U.numTiles,p=U.samplesPerFrame}const E=t%v,P=Math.floor(t/v)%m,T=t===e-1;return l=[d,h],{xIndex:E,yIndex:P,columns:v,rows:m,x:E*d,y:P*h,tileWidth:d,tileHeight:h,isFirstTile:t===0,isLastTile:T,samplesPerFrame:p}}return{nextTile:S,reset(){t=-1},setSize(M,E){(c!==M||u!==E)&&(r++,w(),a=-1,s=0,o=0),c=M,u=E},setMaxTiles(M){y!==M&&(r++,w()),y=M},setDesiredMsPerTile(M){f!==M&&(r++,w()),f=M},needsUpdatePredicting(){w(),r++,a=-1,s=0,o=0},setLastTraceTime(M,E=v,P=m){E!==v||P!==m||!Number.isFinite(M)||M<=0||(r++,a=M,o++,s+=M)},getLastTraceTime(){return a},getDesiredMsPerTile(){return f}}}function Hy(i){return i.getParameter(i.MAX_RENDERBUFFER_SIZE)<=8192?2e5:1e6}function jc(i=!1,e=!0,t=!1){return`
${Cs}
@group(0)@binding(0)var<storage,read>colorBuffer:array<vec4f>;
@group(0)@binding(1)var<storage,read>normalBuffer:array<vec4f>;
@group(0)@binding(2)var<storage,read>albedoBuffer:array<vec4f>;
${Io}
@group(0)@binding(3)var<storage,read>shadowCatcherBuffer:array<ShadowCatcherAccumulation>;

${t?`@group(0)@binding(4)var<storage,read>causticBuffer:array<vec4f>;
`:""}@group(1)@binding(0)var<uniform>sampleCount:f32;
@group(1)@binding(1)var<uniform>sampleTileGrid:vec2u;

override outputWidth:f32;
override outputHeight:f32;

struct tZ{
${i?`@location(0)foreground:vec4f,
@location(1)catcherBackground:vec4f`:`@location(0)color:vec4f,
@location(1)normal:vec4f,
@location(2)albedo:vec4f${e?`,
  @location(3) shadowCatcher: vec4f`:""}`}
}
@fragment
fn main(@builtin(position)coord:vec4f)->tZ{
let size=vec2u(u32(outputWidth),u32(outputHeight));
let pixel=vec2u(u32(coord.x),size.y-u32(coord.y)-1u);
var idx=pixel.x+pixel.y*size.x;

if(sampleCount<1.0&&normalBuffer[idx].a<=0.0){
let grid=max(sampleTileGrid,vec2u(1u));
let nearest=min(
((pixel+grid/2u)/grid)*grid,
((size-vec2u(1u))/grid)*grid
);
let AI=nearest.x+nearest.y*size.x;
if(normalBuffer[AI].a>0.0){
idx=AI;
}
}
var output:tZ;
if(normalBuffer[idx].a<=0.0){
${i?`output.foreground=vec4f(0.0);
output.catcherBackground=vec4f(0.0);`:`output.color=vec4f(0.0);
output.normal=vec4f(0.0);
output.albedo=vec4f(0.0);
${e?"output.shadowCatcher = vec4f(0.0);":""}`}
return output;
}
let color=colorBuffer[idx];
let normal=normalBuffer[idx];
let albedo=albedoBuffer[idx];
let hit=albedo.a;

let total=max(normal.a,1.0);
${i?`
let shadow=shadowCatcherBuffer[idx];
let kz=max(hit-shadow.mask.b,0.0);

output.foreground=vec4f(
(color.rgb-shadow.background.rgb)
/select(total,kz,kz>0.0),
clamp((color.a-shadow.mask.g)/total,0.0,1.0)
);
output.catcherBackground=shadow.background/total;
`:`output.color=vec4f(

vec3f(hdr_resolve_component(color.r,normal.a,hit,1.0,true),
hdr_resolve_component(color.g,normal.a,hit,1.0,true),
hdr_resolve_component(color.b,normal.a,hit,1.0,true)),
hdr_resolve_component(color.a,normal.a,hit,1.0,false)
);

output.normal=vec4f(0.0);

if(dot(normal.rgb,normal.rgb)>0.1){
output.normal=vec4f(normal.rgb/total*0.5+0.5,1.0);
}
output.albedo=vec4f(albedo.rgb/total,clamp(hit/total,0.0,1.0));
${e?`let shadow=shadowCatcherBuffer[idx];

output.shadowCatcher=vec4f(shadow.mask.rgb/total,
shadow.mask.r/total*select(0.0,shadow.moments.z/shadow.moments.w,shadow.moments.w>0.0));`:""}
`}
${t?`  let causticColor=causticBuffer[idx].rgb/max(causticBuffer[idx].a,1.0);
${i?"output.foreground = vec4f(output.foreground.rgb+causticColor,output.foreground.a);":"output.color = vec4f(output.color.rgb+causticColor,output.color.a);"}
`:""}  return output;
}
`}class Vy{zeroTexture;_device;_pipeline;_layersPipeline;_foregroundTexture;_catcherBackgroundTexture;_colorTexture;_normalTexture;_albedoTexture;_shadowCatcherTexture;_uniformBindGroup;_uniformsBuffers;_width=1;_height=1;_hasCatcher=!1;_hasCaustics=!1;_hasWideHdr=!1;_maskPipeline;_wideColor;_wideForeground;_causticPipeline;_needsUpdatePipeline=!0;constructor(e,t){this.zeroTexture=t,this._device=e,this._uniformsBuffers={sampleCount:e.createBuffer({size:4,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),sampleTileGrid:e.createBuffer({size:8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}}_retainedOutputs=new Set;retainOutput(e){["color","normal","albedo","shadowCatcher","foreground","catcherBackground"].some(a=>this.getOutput(a)===e)&&this._retainedOutputs.add(e)}releaseOutput(e){if(!this._retainedOutputs.delete(e))return;["color","normal","albedo","shadowCatcher","foreground","catcherBackground"].some(a=>this.getOutput(a)===e)||this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>e.destroy())}getOutput(e){return this._hasCaustics&&e==="color"&&this._wideColor?this._wideColor:this._hasCaustics&&e==="foreground"&&this._wideForeground?this._wideForeground:this[`_${e}Texture`]??this.zeroTexture}_createTextures(){const{_device:e,_width:t,_height:a}=this,r={size:{width:t,height:a,depthOrArrayLayers:1},format:"rgba8unorm",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC};this._destroyTextures(),this._colorTexture=e.createTexture({...r,label:"Ray Trace Color",format:this._hasWideHdr?"rgba32float":"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),this._normalTexture=e.createTexture({...r,label:"Ray Trace Normal",usage:r.usage|GPUTextureUsage.COPY_SRC}),this._albedoTexture=e.createTexture({...r,label:"Ray Trace Albedo",format:"rgba16float"}),this._wideColor=this._wideForeground=void 0,this._hasCaustics&&(this._wideColor=e.createTexture({...r,label:"Caustic HDR color",format:"rgba32float"}),this._hasCatcher&&(this._wideForeground=e.createTexture({...r,label:"Caustic HDR foreground",format:"rgba32float"}))),this._hasCatcher?(this._foregroundTexture=e.createTexture({...r,label:"Ray Trace Foreground",format:this._hasWideHdr?"rgba32float":"rgba16float"}),this._catcherBackgroundTexture=e.createTexture({...r,label:"Ray Trace Catcher Background",format:"rgba16float"}),this._shadowCatcherTexture=e.createTexture({...r,label:"Ray Trace Shadow Catcher",format:"rgba16float"})):this._foregroundTexture=this._catcherBackgroundTexture=this._shadowCatcherTexture=void 0}_updateBindGroups(){const e=this._device;this._uniformBindGroup=e.createBindGroup({layout:this._pipeline.getBindGroupLayout(1),entries:[{binding:0,resource:{buffer:this._uniformsBuffers.sampleCount}},{binding:1,resource:{buffer:this._uniformsBuffers.sampleTileGrid}}]})}_updatePipeline(){if(!this._needsUpdatePipeline)return;this._needsUpdatePipeline=!1;const e=this._device;this._pipeline=Rt(e).createRenderPipeline({label:"rayTraceOutput",layout:"auto",vertex:{module:Rt(e).createShaderModule({code:_a}),entryPoint:"main"},fragment:{module:Rt(e).createShaderModule({code:jc(!1,this._hasCatcher&&!this._hasWideHdr,!1)}),entryPoint:"main",targets:[{format:this._hasWideHdr?"rgba32float":"rgba16float"},{format:"rgba8unorm"},{format:"rgba16float"},...this._hasCatcher&&!this._hasWideHdr?[{format:"rgba16float"}]:[]],constants:{outputWidth:this._width,outputHeight:this._height}}}),this._hasCatcher&&(this._layersPipeline=Rt(e).createRenderPipeline({label:"rayTraceLayers",layout:"auto",vertex:{module:Rt(e).createShaderModule({code:_a}),entryPoint:"main"},fragment:{module:Rt(e).createShaderModule({code:jc(!0,!0,!1)}),entryPoint:"main",targets:[{format:this._hasWideHdr?"rgba32float":"rgba16float"},{format:"rgba16float"}],constants:{outputWidth:this._width,outputHeight:this._height}}})),this._updateBindGroups()}setSize(e,t){(this._width!==e||this._height!==t||!this._colorTexture)&&(this._width=e,this._height=t,this._maskPipeline=void 0,this._createTextures(),this._needsUpdatePipeline=!0)}setSampleCount(e){this._device.queue.writeBuffer(this._uniformsBuffers.sampleCount,0,new Float32Array([e]))}setSampleTileGrid(e,t){this._device.queue.writeBuffer(this._uniformsBuffers.sampleTileGrid,0,new Uint32Array([e,t]))}createPass(e,t,a=!1){this._hasWideHdr!==!!t.wideHdr&&(this._hasWideHdr=!!t.wideHdr,this._createTextures(),this._needsUpdatePipeline=!0),this._hasCaustics!==!!t.caustic&&(this._hasCaustics=!!t.caustic,this._createTextures(),this._needsUpdatePipeline=!0),this._hasCatcher!==a&&(this._hasCatcher=a,this._createTextures(),this._needsUpdatePipeline=!0),this._updatePipeline(),this._createOutputPass(e,t,!1),a&&this._createOutputPass(e,t,!0),this._hasWideHdr&&a&&this._resolveMask(e,t),t.caustic&&(this._addCaustics(e,this._colorTexture,this._wideColor,t.caustic),a&&this._addCaustics(e,this._foregroundTexture,this._wideForeground,t.caustic))}_createOutputPass(e,t,a){const r=a?this._layersPipeline:this._pipeline,n=a?[this._foregroundTexture,this._catcherBackgroundTexture]:[this._colorTexture,this._normalTexture,this._albedoTexture,...this._hasCatcher&&!this._hasWideHdr?[this._shadowCatcherTexture]:[]],s=e.beginRenderPass({colorAttachments:n.map(o=>({view:o.createView(),loadValue:{r:0,g:0,b:0,a:0},storeOp:"store",loadOp:"clear"}))});s.setPipeline(r),s.setBindGroup(0,this._device.createBindGroup({label:"rayTraceOutput",layout:r.getBindGroupLayout(0),entries:[t.color,t.normal,t.albedo,t.shadowCatcher].map((o,l)=>({binding:l,resource:{buffer:o,...l===3?{offset:t.shadowCatcherOffset??0}:{}}})).filter(o=>o.binding<3||this._hasCatcher&&!this._hasWideHdr||a).concat([])})),s.setBindGroup(1,a?this._device.createBindGroup({layout:r.getBindGroupLayout(1),entries:Object.values(this._uniformsBuffers).map((o,l)=>({binding:l,resource:{buffer:o}}))}):this._uniformBindGroup),s.draw(6,1,0,0),s.end()}_resolveMask(e,t){const a=this._device;this._maskPipeline??=a.createRenderPipeline({label:"Wide HDR catcher mask",layout:"auto",vertex:{module:a.createShaderModule({code:_a}),entryPoint:"main"},fragment:{module:a.createShaderModule({code:Yy}),entryPoint:"main",constants:{IMAGE_WIDTH:this._width,IMAGE_HEIGHT:this._height},targets:[{format:"rgba16float"}]}});const r=e.beginRenderPass({label:"Wide HDR catcher mask",colorAttachments:[{view:this._shadowCatcherTexture.createView(),loadOp:"clear",storeOp:"store"}]});r.setPipeline(this._maskPipeline),r.setBindGroup(0,a.createBindGroup({layout:this._maskPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t.normal}},{binding:1,resource:{buffer:t.shadowCatcher}},{binding:2,resource:{buffer:this._uniformsBuffers.sampleTileGrid}},{binding:3,resource:{buffer:this._uniformsBuffers.sampleCount}}]})),r.draw(6),r.end()}_addCaustics(e,t,a,r){const n=this._device;this._causticPipeline??=n.createRenderPipeline({label:"Caustic HDR resolve",layout:"auto",vertex:{module:n.createShaderModule({code:_a}),entryPoint:"main"},fragment:{module:n.createShaderModule({code:qy}),entryPoint:"main",targets:[{format:"rgba32float"}]}});const s=e.beginRenderPass({label:"Caustic HDR resolve",colorAttachments:[{view:a.createView(),loadOp:"clear",storeOp:"store"}]});s.setPipeline(this._causticPipeline),s.setBindGroup(0,n.createBindGroup({layout:this._causticPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:t.createView()},{binding:1,resource:{buffer:r}}]})),s.draw(6),s.end()}_destroyTextures(){if(!this._colorTexture)return;const e=[this._wideColor,this._wideForeground,this._colorTexture,this._normalTexture,this._albedoTexture,this._shadowCatcherTexture,this._foregroundTexture,this._catcherBackgroundTexture].filter(t=>!!t&&!this._retainedOutputs.has(t));this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>e.forEach(t=>t.destroy()))}getMemoryBytes(){const e=["color","normal","albedo","shadowCatcher","foreground","catcherBackground"];return Object.values(this._uniformsBuffers).reduce((t,a)=>t+a.size,0)+Array.from(new Set([...e.map(t=>this[`_${t}Texture`]),...this._retainedOutputs])).reduce((t,a)=>t+ta(a),0)}dispose(){const e=Array.from(this._retainedOutputs);this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>e.forEach(t=>t.destroy())),this._destroyTextures(),this._retainedOutputs.clear(),Object.keys(this._uniformsBuffers).forEach(t=>{this._uniformsBuffers[t].destroy()})}}const qy=`
@group(0)@binding(0)var base:texture_2d<f32>;
@group(0)@binding(1)var<storage,read>caustics:array<vec4f>;
@fragment fn main(@builtin(position)position:vec4f)->@location(0)vec4f{
let pixel=vec2u(position.xy);let size=textureDimensions(base);
let c=textureLoad(base,vec2i(pixel),0);let photon=caustics[pixel.x+(size.y-pixel.y-1u)*size.x];
return vec4f(c.rgb+photon.rgb/max(photon.a,1.0),c.a);
}
`,Yy=`
${Io}
override IMAGE_WIDTH:u32;override IMAGE_HEIGHT:u32;
@group(0)@binding(0)var<storage,read>normal:array<vec4f>;
@group(0)@binding(1)var<storage,read>shadow:array<ShadowCatcherAccumulation>;
@group(0)@binding(2)var<uniform>grid:vec2u;
@group(0)@binding(3)var<uniform>samples:f32;
@fragment fn main(@builtin(position)position:vec4f)->@location(0)vec4f{

let size=vec2u(IMAGE_WIDTH,IMAGE_HEIGHT);
let pixel=vec2u(u32(position.x),size.y-u32(position.y)-1u);var index=pixel.x+pixel.y*size.x;
if(samples<1.0&&normal[index].a<=0.0){
let tile=max(grid,vec2u(1u));let nearest=min(((pixel+tile/2u)/tile)*tile,((size-vec2u(1u))/tile)*tile);
let candidate=nearest.x+nearest.y*size.x;if(normal[candidate].a>0.0){index=candidate;}
}
if(normal[index].a<=0.0){return vec4f(0.0);}
let s=shadow[index];let total=max(normal[index].a,1.0);
return vec4f(s.mask.rgb/total,s.mask.r/total*select(0.0,s.moments.z/s.moments.w,s.moments.w>0.0));
}
`,Xy=`
fn median(a:vec4f,b:vec4f,c:vec4f)->vec4f{
return a+b+c-min(min(a,b),c)-max(max(a,b),c);
}
`,Ky=`
let d=vec3i(1,1,0);

var texel=load_colorTex(uv,0);
let s1=load_colorTex(uv-d.xz,0);
let s2=load_colorTex(uv+d.xz,0);
let s3=load_colorTex(uv-d.zy,0);
let s4=load_colorTex(uv+d.zy,0);
texel=median(median(texel,s1,s2),s3,s4);

let lum=dot(texel.rgb,vec3f(0.2125,0.7154,0.0721));
var color:vec4f;
if(lum>threshold&&texel.a>0.0){
color=vec4f(texel.rgb*scale,texel.a);
}else{

color=vec4f(vec3(0.0),texel.a);
}
output.color=color;
`,Zy=`
fn GN(c:vec3f)->f32{
return max(max(c.r,c.g),c.b);
}
`,Jy=`
let size=vec2f(colorTexRegion());
let d=vec4f(-1.0,-1.0,1.0,1.0)/size.xyxy;

output.color=sample_colorTex_linearSampler(uv2+d.xy)*0.25
+sample_colorTex_linearSampler(uv2+d.zy)*0.25
+sample_colorTex_linearSampler(uv2+d.xw)*0.25
+sample_colorTex_linearSampler(uv2+d.zw)*0.25;
`,Qy=`
const yD=array<f32,9>(0.07,0.09,0.12,0.14,0.16,0.14,0.12,0.09,0.07);
`,eb=`
let Gv=vec2f(colorTexRegion());
let off=direction/Gv*size;

var sum=vec4f(0.0);
var weightAll=0.0;
for(var i=0;i<9;i++){
let w=yD[i];
sum+=sample_colorTex_linearSampler(uv2+off*f32(i-4))*w;
weightAll+=w;
}
output.color=sum/max(weightAll,0.01);
`,tb=`
let color1=sample_colorTex1_linearSampler(uv2);
let GO=sample_colorTex2_linearSampler(uv2);
output.color=mix(color1,GO,weight);
`,Ph=6;function ib(i){return Math.max(Math.min(i*2,1),.2)}function ab(i){return 1-Math.max(Math.min(i**.3*.8,.8),0)}function rb(i){const t=1+i,a=t+i,r=a+i,n=r+i-1,s=[[0,n,n,0,0,0]];for(let o=0;o<i;o++){const l=o===0?0:1+o-1;s.push([1,l,l,1+o,0,0])}for(let o=i-1;o>=0;o--)s.push([2,1+o,1+o,t+o,1,0]),s.push([2,t+o,t+o,a+o,0,1]);for(let o=i-2;o>=0;o--)s.push([3,o===i-2?a+i-1:r+o+1,a+o,r+o,0,0]);return s}const nb=rb(Ph),Hc=Ph-1,No={magFilter:"linear",minFilter:"linear"};function sb(i){return new Pt("bright",i,{inputs:["colorTex"],outputs:["color"],uniforms:[{label:"threshold",type:"f32",data:1},{label:"scale",type:"f32",data:1}],fsDefine:Xy,fsMain:Ky})}function ob(i){return new Pt("downsample",i,{inputs:["colorTex"],outputs:["color"],uniforms:[],samplers:{linearSampler:i.createSampler(No)},fsDefine:Zy,fsMain:Jy})}function Vc(i){return new Pt("gaussian",i,{inputs:["colorTex"],outputs:["color"],uniforms:[{label:"direction",type:"vec2f",data:[1,0]},{label:"size",type:"f32",data:1}],samplers:{linearSampler:i.createSampler(No)},fsDefine:Qy,fsMain:eb})}function lb(i){return new Pt("blend",i,{inputs:["colorTex1","colorTex2"],outputs:["color"],uniforms:[{label:"weight",type:"f32",data:.3}],samplers:{linearSampler:i.createSampler(No)},fsMain:tb})}class cb{_brightPass;_downsamplePasses=[];_blurHPasses=[];_blurVPasses=[];_blendPasses=[];constructor(e){this._brightPass=sb(e);const t={color:{format:"rgba16float"}};this._brightPass.setOutputParams(t);for(let a=0;a<=Hc;a++){const r=ob(e),n=Vc(e),s=Vc(e);if(r.setOutputParams(t),n.setOutputParams(t),s.setOutputParams(t),n.setUniform("direction",[1,0]),s.setUniform("direction",[0,1]),this._downsamplePasses.push(r),this._blurHPasses.push(n),this._blurVPasses.push(s),a>0){const o=lb(e);o.setOutputParams(t),this._blendPasses.push(o)}}}reserveCapacity(){[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].forEach(e=>e.reserveCapacity())}setSize(e,t){this._brightPass.setSize(e,t);for(let a=0;a<=Hc;a++)this._downsamplePasses[a].setSize(e>>a+1,t>>a+1),this._blurHPasses[a].setSize(e>>a+1,t>>a+1),this._blurVPasses[a].setSize(e>>a,t>>a),a>0&&this._blendPasses[a-1].setSize(e>>a-1,t>>a-1)}setBrightThreshold(e){this._brightPass.setUniform("threshold",e)}setRadius(e){this._blendPasses.forEach(t=>{t.setUniform("weight",ab(e))}),[...this._blurHPasses,...this._blurVPasses].forEach(t=>{t.setUniform("size",ib(e))})}createPass(e,t){const a=[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses],r=n=>n===a.length?t:a[n].getOutput("color");for(const[,n,s,o]of nb)a[o].createPass(e,{colorTex:r(n),colorTex1:r(n),colorTex2:r(s)});return this._blendPasses[0].getOutput("color")}getMemoryBytes(){return[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].reduce((e,t)=>e+t.getMemoryBytes(),0)}dispose(){this._brightPass.dispose(),[...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].forEach(e=>e.dispose())}getOutput(){return this._blendPasses[0].getOutput("color")}}const ub=`
@group(0)@binding(0)var inputTexture:texture_2d<f32>;
@group(0)@binding(1)var<storage,read_write>peakBits:atomic<u32>;

@compute@workgroup_size(16,16)
fn main(@builtin(global_invocation_id)id:vec3u){
let size=textureDimensions(inputTexture);
if(id.x>=size.x||id.y>=size.y){return;}
let color=max(textureLoad(inputTexture,vec2i(id.xy),0).rgb,vec3f(0.0));
let peak=max(color.r,max(color.g,color.b));
if(peak<65504.0){
atomicMax(&peakBits,bitcast<u32>(peak));
}
}
`;class fb{device;peakBuffer;readbackBuffer;pipeline;pending=!1;disposed=!1;lastSubmissionTime=-1/0;peakDisplayValue=0;constructor(e){this.device=e,this.peakBuffer=e.createBuffer({label:"HDR display peak",size:Uint32Array.BYTES_PER_ELEMENT,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),this.readbackBuffer=e.createBuffer({label:"HDR display peak readback",size:Uint32Array.BYTES_PER_ELEMENT,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),this.pipeline=e.createComputePipeline({label:"HDR display peak",layout:"auto",compute:{module:e.createShaderModule({label:"HDR display peak",code:ub}),entryPoint:"main"}})}encode(e,t,a,r,n=performance.now()){if(this.pending||n-this.lastSubmissionTime<500)return!1;this.pending=!0,this.lastSubmissionTime=n,e.clearBuffer(this.peakBuffer);const s=this.device.createBindGroup({label:"HDR display peak",layout:this.pipeline.getBindGroupLayout(0),entries:[{binding:0,resource:t.createView()},{binding:1,resource:{buffer:this.peakBuffer}}]}),o=e.beginComputePass({label:"HDR display peak"});return o.setPipeline(this.pipeline),o.setBindGroup(0,s),o.dispatchWorkgroups(Math.ceil(a/16),Math.ceil(r/16)),o.end(),e.copyBufferToBuffer(this.peakBuffer,0,this.readbackBuffer,0,Uint32Array.BYTES_PER_ELEMENT),!0}async resolve(){if(!(!this.pending||this.disposed))try{await this.readbackBuffer.mapAsync(GPUMapMode.READ);const e=this.readbackBuffer.getMappedRange(),t=new Uint32Array(e)[0],a=new ArrayBuffer(Float32Array.BYTES_PER_ELEMENT);new Uint32Array(a)[0]=t,this.peakDisplayValue=new Float32Array(a)[0],this.readbackBuffer.unmap()}catch{this.readbackBuffer.mapState==="mapped"&&this.readbackBuffer.unmap()}finally{this.pending=!1}}getPeakDisplayValue(){return this.peakDisplayValue}reset(){this.peakDisplayValue=0,this.lastSubmissionTime=-1/0}getMemoryBytes(){return this.peakBuffer.size+this.readbackBuffer.size}dispose(){this.disposed=!0,this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this.peakBuffer.destroy(),this.readbackBuffer.destroy()})}}function Rh(i,e){return{priority:e??(i==="every-sample"?"throughput":"responsive")}}function hb(i){try{const e=i.createQuerySet({type:"timestamp",count:16}),t=i.createBuffer({size:e.count*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),a=i.createBuffer({size:t.size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});return{querySet:e,resolveBuffer:t,resultBuffer:a}}catch(e){console.error(e);return}}function db(i,e,t,a,r,n,s){let o=()=>{},l=!1,c=1/0,u=!1,f=!1,d,h=0,p=!1,v=0;const m=new kg(e);let y,g=0,_=32,b,x=0,w=0,S=0,M,E,P=Promise.resolve(),T=!0,R=0,B=!1,U=!0,D=!1,I=0,z=0,C=0,$=0;const G={};let F,X=!1,j=0,Z=!1,ce=[0,0,0,0],we=!1,ie=[0,0,0,0],fe,oe=!1;const _e=new Ng(e);let ue=!1,Re=21,Ue=0,He=0,de=1,W=.6,he=Jl(),xe=!1,H=!1,be="final",et=Op,Ie=Ce(),pe=1,Te=performance.now(),Y=0,le,Le,ze=!1,Fe=!1,Se=!1,Ge,yt,We=0,rt=!1,bt;function mt(){Ge?.abort(),Ge=void 0,We++,bt?.abort(),bt=void 0}const Wa=a.context,ci=e.features.has("timestamp-query")?r.get("trace timing",()=>{const A=hb(e);return{query:A,getMemoryBytes:()=>A?A.resolveBuffer.size+A.resultBuffer.size:0,dispose(){A?.querySet.destroy(),A?.resolveBuffer.destroy(),A?.resultBuffer.destroy()}}}).query:void 0,ia=ci?r.get("graph verification timing",()=>{const A=[],O=[];return{acquire(){if(!A.length&&O.length<8){const k=e.createBuffer({size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});O.push(k),A.push(k)}return A.pop()},release(k){A.push(k)},getMemoryBytes:()=>O.length*16,dispose(){for(const k of O)k.destroy()}}}):void 0,nt=zy(),tt=ci?jy($i):void 0;nt.setDesiredMsPerTile(Re),tt?.setDesiredMsPerTile(Re);function aa(){x++,tt?.needsUpdatePredicting(),M=void 0,w=0,S=0,U=h===0,D=!1}const Nh=r.get("empty texture",()=>{const A=e.createTexture({label:"Shared empty image",size:{width:1,height:1},format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING});return{texture:A,getMemoryBytes:()=>4,dispose:()=>A.destroy()}}).texture,Lt=new Vy(e,Nh),Me=A=>Lt.getOutput(A);let Ot;const ja=r.get("rawOutputPass",()=>new Pt("raw output",e,{textureWillBeRead:!0,inputs:["colorTex","coverageTex"],outputs:["color"],uniforms:[{label:"flatBackgroundColor",type:"vec4f",data:[0,0,0,0]}],fsDefine:Cs,fsMain:`
var color=load_colorTex(uv,0);
let coverage=clamp(load_coverageTex(uv,0).a,0.0,1.0);
color=vec4f(
kY(color.r,coverage,flatBackgroundColor.a>0.5,true),
kY(color.g,coverage,flatBackgroundColor.a>0.5,true),
kY(color.b,coverage,flatBackgroundColor.a>0.5,true),color.a);
output.color=color;
`})),wt=r.get("readbackPass",()=>new Pt("output readback",e,{textureWillBeRead:!0,inputs:["inputTex"],outputs:["color"],fsMain:"output.color = load_inputTex(uv, 0);"}));wt.setOutputParams({color:{format:"rgba32float"}});let sn;const Fo=A=>r.get(A?"composePassRegion":"composePass",()=>new Pt("compose",e,{textureWillBeRead:!0,fsMain:Mf("srgb",A,{temporalCoverage:!0,toneLayout:"packed"})+yg,fsDefine:gg,uniforms:[...A?[{label:"rasterWindow",type:"vec4f",data:[0,0,0,0]}]:[],{label:"toneMappingParams",type:"vec4f",data:gn()},{label:"colorGradingParams",type:"vec4f",data:[he.contrast,he.saturation,he.temperature,he.tint]},{label:"agxParams",type:"vec2f",data:he.agxParams},{label:"flatBackgroundColor",type:"vec4f",data:[0,0,0,0]},{label:"useTemporalCoverage",type:"f32",data:0},{label:"shadowCatcherColor",type:"vec3f",data:Ie},{label:"shadowCatcherAlpha",type:"f32",data:pe},{label:"shadowCatcherEnabled",type:"f32",data:0},{label:"bloomIntensity",type:"f32",data:.25}],outputs:["color","denoiseColor","denoiseAlbedo"],inputs:["colorTex","foregroundTex","catcherBackgroundTex","flatBackgroundMaskTex","shadowCatcherTex","bloomTex"]}));let me=Fo(!1),ui="rgba8unorm";me.setOutputParams({color:{format:ui},denoiseColor:{format:"rgba32float"},denoiseAlbedo:{format:"rgba8unorm"}});const At=r.get("compositeDenoiseDisplayPass",()=>new Pt("OIDN composed display",e,{textureWillBeRead:!0,fsMain:xg,fsDefine:Sf,uniforms:[{label:"denoisedAlpha",type:"f32",data:0}],outputs:["color"],inputs:["colorTex","composedTex"]}));At.setOutputParams({color:{format:"rgba8unorm"}});const on=[{label:"imageSize",type:"vec2i",data:new Int32Array([1,1])}],{albedoEncode:ln,albedoDecode:Ha,normalSanitize:cn}=Cf(r,e),ra=r.get("outputPass",()=>new Pt("output",e,{fsMain:`
let Gh=min(
vec2i(uv2*vec2f(colorTexRegion())),
vec2i(colorTexRegion())-vec2i(1)
);
var color=load_colorTex(Gh,0);
color=vec4(color.rgb*color.a,color.a);
output.color=color;
`,outputs:["color"],inputs:["colorTex"]}));ra.setOutputParams({color:{format:"rgba8unorm"}});function $h(A,O){ra.setRenderToScreen(Wa.getCurrentTexture(),a.format),ra.createPass(A,{colorTex:O})}let na,un=!1;function Fh(A,O){const k=g+v,N=na?.[0]??Ir(k,2)-.5,V=na?.[1]??Ir(k,3)-.5;t.setJitter(N/A,V/O,!!na)}function Go(A,O){const k=e.createCommandEncoder();t.setSampleCount(g+v),t.setSampleSequenceOffset(v),Fh(Dt?.fullWidth??I,Dt?.fullHeight??z);const N=ci,V=N?.resultBuffer.mapState==="unmapped",K=t.graphs?.verifying?t.graphs.activeShaderKey:"",J=K&&N?ia?.acquire():void 0,ee=t.createPass(k,A,O,N?{querySet:N.querySet}:void 0,g);if(d=t.getOutputBuffer(),N&&(k.resolveQuerySet(N.querySet,0,N.querySet.count,N.resolveBuffer,0),V&&k.copyBufferToBuffer(N.resolveBuffer,0,N.resultBuffer,0,N.resultBuffer.size),J&&k.copyBufferToBuffer(N.resolveBuffer,0,J,0,16)),e.queue.submit([k.finish()]),J){const ge=x,Pe=O[0]*O[1];J.mapAsync(GPUMapMode.READ).then(()=>{const ne=new BigInt64Array(J.getMappedRange(),0,2),Ve=Number(ne[1]-ne[0])/1e6;J.unmap(),!B&&Ve>0&&t.graphs?.recordGpuSample(K,ge,Ve*Pe)}).catch(()=>{J.mapState==="mapped"&&J.unmap()}).finally(()=>ia.release(J))}const te=tt,Ee=x;if(N&&V&&te){const ge=O[0]*O[1];P=N.resultBuffer.mapAsync(GPUMapMode.READ).then(()=>{const Pe=N.resultBuffer.getMappedRange(),ne=new BigInt64Array(Pe,0,16),Ve=ee&1?Math.max(Number(ne[3]-ne[2]+ne[5]-ne[4])/1e6,0):0,st=ee&2?Math.max(Number(ne[7]-ne[6]+ne[9]-ne[8]+ne[11]-ne[10]+ne[13]-ne[12]+ne[15]-ne[14])/1e6,0):0,ft=Math.max(Number(ne[1]-ne[0])/1e6,0);if(!B&&Ee===x&&!T){ee&1&&(w=Ve),ee&2&&(S=st);const ke=Math.max(ft+(w+S)/ge,.1);M={causticTimeMs:w,photonMappingTimeMs:S,photonStagesMs:ee&2?[6,8,10,12,14].map(Ze=>Math.max(Number(ne[Ze+1]-ne[Ze])/1e6,0)):void 0,pathTracingTimeMs:ft,tileTimeMs:ke,tileTimePerSampleMs:ke,estimatedFullFrameTimeMs:ke*ge,tileCount:ge},te.setLastTraceTime(ke,O[0],O[1])}N.resultBuffer.unmap()}).catch(()=>{N.resultBuffer.mapState==="mapped"&&N.resultBuffer.unmap()})}}function fn(){ue=!1}function hn(){ze&&(mt(),ue=!1)}function Gh(A,O,k){if(!O)return;const N=r.get("denoised conversion",()=>new Wg(e));return k=N.get(I,z),N.setRegion(I,z),A.copyBufferToTexture({buffer:O,bytesPerRow:16*I},{texture:k},{width:I,height:z,depthOrArrayLayers:1}),k}function Pi(A,O,k){const N=O.width*O.height*16;return(!k||k.size!==N)&&(k?.destroy(),k=e.createBuffer({label:"Persistent denoised output",size:N,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})),A.copyBufferToBuffer(O.data,0,k,0,N),k}function Wh(){me.setSize(I,z),me.setOutputParams({color:{format:ui},denoiseColor:{format:"rgba32float"},denoiseAlbedo:{format:"rgba8unorm"}});const A=Dt;A&&me.setUniform("rasterWindow",[A.x,A.fullHeight-A.y-A.height,A.fullWidth,A.fullHeight]),qo(),me.setUniform("shadowCatcherColor",Ie),me.setUniform("shadowCatcherAlpha",pe),At.setSize(I,z),At.setOutputParams({color:{format:ui}}),At.setUniform("denoisedAlpha",ue&&ze?+t.needsDenoiseAlpha():0)}function dn(A,O,k,N=!1){const V=r.get(O,()=>new ca(e)).get(I*z*16,N);return A.copyTextureToBuffer({texture:k},{buffer:V,bytesPerRow:I*16},{width:I,height:z}),V}function it(A,O,k=!1){const N=r.get(A,()=>new Wi(`${A} copy`,e,{inputs:["guide"],outputs:["color"],uniforms:on,csMain:"if (globalId.x >= u32(imageSize.x) || globalId.y >= u32(imageSize.y)) {return;} out_color[globalId.x + globalId.y * u32(imageSize.x)] = textureLoad(in_guide, vec2i(globalId.xy), 0);"}));N.setOutputParams({color:{channels:4}}),N.setSize(I,z),N.setUniform("imageSize",[I,z]);const V=k?r.get(`${A} buffer`,()=>new ca(e)).get(I*z*16,!0):void 0,K=e.createCommandEncoder();return N.createPass(K,{guide:{texture:O,channels:4}},V?{color:V}:void 0),e.queue.submit([K.finish()]),V??N.getOutput("color")}function pn(A=!1){const O=d??t.getOutputBuffer(),k=A?void 0:O.caustic,N=r.get("OIDN HDR color",()=>new Wi("OIDN HDR color",e,{inputs:["resolved","raw","albedo","normal","caustic"],outputs:["color"],uniforms:[...on,{label:"useCaustic",type:"f32",data:0}],csDefine:Cs+cg+`
fn resolveOIDNColor(at: vec2i) -> vec4f {
  let resolved = textureLoad(in_resolved, at, 0);
  if (oidnRadiancePeak(resolved.rgb) < 65504.0) { return resolved; }
  // Recover extreme samples from the full-precision accumulator before
  // limiting them. Half-float resolve can overflow before OIDN sees them.
  let index = u32(at.x + (imageSize.y - 1 - at.y) * imageSize.x);
  let color = in_raw[index];
  let total = in_normal[index].a;
  let hit = in_albedo[index].a;
  if (total <= 0.0) { return vec4f(0.0); }
  var rgb = vec3f(hdr_resolve_component(color.r,total,hit,1.0,true),
    hdr_resolve_component(color.g,total,hit,1.0,true), hdr_resolve_component(color.b,total,hit,1.0,true));
  if (useCaustic > 0.0) {
    let photons = in_caustic[index];
    rgb += photons.rgb / max(photons.a, 1.0);
  }
  return vec4f(rgb, hdr_resolve_component(color.a,total,hit,1.0,false));
}`,csMain:`
if (any(globalId.xy >= vec2u(imageSize))) { return; }
let at = vec2i(globalId.xy);
var rgba = resolveOIDNColor(at);
if (oidnRadiancePeak(rgba.rgb) > 8.0) {
  var peak = 0.0;
  for (var y = -1; y <= 1; y++) {
    for (var x = -1; x <= 1; x++) {
      let neighbour = at + vec2i(x, y);
      if ((x == 0 && y == 0) || any(neighbour < vec2i(0)) || any(neighbour >= imageSize)) { continue; }
      peak = max(peak, oidnRadiancePeak(resolveOIDNColor(neighbour).rgb));
    }
  }
  rgba = vec4f(oidnHighlightLimit(rgba.rgb, peak), rgba.a);
}
out_color[globalId.x + globalId.y * u32(imageSize.x)] = rgba;
`}));N.setOutputParams({color:{channels:4}}),N.setSize(I,z),N.setUniform("imageSize",[I,z]),N.setUniform("useCaustic",+!!k);const V=r.get(A?"Temporal OIDN HDR color buffer":"OIDN HDR color buffer",()=>new ca(e)).get(I*z*16,!0),K=e.createCommandEncoder({label:"Guard OIDN HDR highlights"});return N.createPass(K,{resolved:{texture:Me("color"),channels:4},raw:{buffer:O.color,channels:4},albedo:{buffer:O.albedo,channels:4},normal:{buffer:O.normal,channels:4},caustic:{buffer:k??O.color,channels:4}},{color:V}),e.queue.submit([K.finish()]),V}function mn(A,O,k){const N=r.get("custom coverage",()=>new Wi("Denoised coverage",e,{inputs:["filtered","original"],outputs:["color"],uniforms:on,csMain:Fg}));N.setOutputParams({color:{channels:4}}),N.setSize(I,z),N.setUniform("imageSize",[I,z]),N.createPass(A,{filtered:{buffer:O,channels:4},original:{buffer:k,channels:4}}),le=Pi(A,{data:N.getOutput("color"),width:I,height:z},le),Fe=!0,we=!1,Se=!1,ze=!1,ue=!0}function Et(A,O,k=!1){_e.reset(),k&&(j=g,Z=t.hasShadowCatcher(),ie=ce.slice()),me.setUniform("useTemporalCoverage",Number(ue&&Fe&&we)),me.setUniform("flatBackgroundColor",ie),ja.setUniform("flatBackgroundColor",ie);const N=Kt(be);if(N&&g===0){if(!F?.aovs?.includes(N))throw new Error(`AOV ${N} is not enabled`);if(!m.samples)return;Wo(A,m.visualize(N,et,H));return}if(j<1)return;Wh(),ue&&(Le=Gh(A,le,Le)),k&&(Lt.setSampleCount(g),Lt.createPass(A,d??t.getOutputBuffer(),Z)),me.setUniform("shadowCatcherEnabled",+Z);let V=Me(Z?"foreground":"color");const K=ue&&Fe&&Le?Le:Me("color");let J=Me("catcherBackground");if(ue&&Fe&&Le&&Z){const Ve=r.get("custom HDR layers",()=>new Pt("Custom HDR layers",e,{textureWillBeRead:!0,inputs:["originalTex","filteredTex","foregroundTex","backgroundTex"],outputs:["foreground","background"],fsMain:$g}));Ve.setOutputParams({foreground:{format:"rgba32float"},background:{format:"rgba32float"}}),Ve.setSize(I,z),E?.push("CorrectLayers:SceneLinear"),Ve.createPass(A,{originalTex:Me("color"),filteredTex:Le,foregroundTex:V,backgroundTex:J}),V=Ve.getOutput("foreground"),J=Ve.getOutput("background")}const ee=Ue>0,te=r.get("bloom state",()=>({owner:void 0,settings:"",dispose(){}})),Ee=`${de}/${W}/${+(ue&&Fe)}`,ge=ee&&g>=10&&(g-He>=10||te.owner!==G||te.settings!==Ee);let Pe=Ue;ge?(Ot||(Ot=r.get("bloom",()=>new cb(e)),Ot.setSize(I,z)),Ot.setSize(I,z),te.owner=G,te.settings=Ee,He=g,Ot.setBrightThreshold(de),Ot.setRadius(W),E?.push("Bloom:SceneLinear"),Ot.createPass(A,K)):ee&&g<10&&(Pe=0),me.setUniform("bloomIntensity",Pe),E?.push("Compose:DisplayLinear+DisplayEncoded"),me.createPass(A,{colorTex:K,foregroundTex:V,catcherBackgroundTex:J,flatBackgroundMaskTex:Me("albedo"),shadowCatcherTex:Me("shadowCatcher"),bloomTex:ee&&Ot?Ot.getOutput():K}),ue&&!Fe&&ze&&Le&&(E?.push("Encode:DisplayEncoded"),At.createPass(A,{colorTex:Le,composedTex:me.getOutput("denoiseColor")}));let ne=(ue&&le?Fe?me.getOutput("color"):ze?At.getOutput("color"):Le:void 0)||me.getOutput("color");if(N){if(!F?.aovs?.includes(N))throw new Error(`AOV ${N} is not enabled`);ne=m.visualize(N,et,H)}Wo(A,ne)}function Wo(A,O){const k=Kt(be)?O.width:I,N=Kt(be)?O.height:z,V=H?sn??=r.get("hdrPeak",()=>new fb(e)):void 0,K=V?.encode(A,O,k,N)??!1;if(be==="normal"||be==="albedo"?(E?.push("AOV:Raw"),O=Me(be)):be==="shadowCatcher"&&(E?.push("AOV:Raw"),O=Me("shadowCatcher")),(O.width<k||O.height<N)&&(wt.setSize(k,N),wt.createPass(A,{inputTex:O}),O=wt.getOutput("color")),!(rt&&be==="final"&&!ue&&oe)){const ee=k,te=N;if(!fe||fe.width!==ee||fe.height!==te||fe.format!==O.format){const Ee=fe;fe=e.createTexture({label:"Render complete image",size:{width:ee,height:te},format:O.format,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC}),Ee&&e.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>Ee.destroy())}A.copyTextureToTexture({texture:O},{texture:fe},{width:ee,height:te}),oe=be==="final"&&ue}const J=A.finish();e.queue.submit([J]),K&&V?.resolve()}function Va(){f&&(f=!1,Et(e.createCommandEncoder(),!1,!0))}const Ri=()=>F?.aovResolution==="display"?{width:i.width,height:i.height}:void 0,jh=()=>!!Ri()&&!!F?.aovs?.every(A=>Vu.includes(A));function jo(A,O){t.setCamera(A),y=A,t.updatePipeline(),R!==(t.graphs?.generation??0)&&(R=t.graphs?.generation??0,T=!0);const k=t.getPipelineError();if(k)throw k;if(O){const N=t.graphs;if(N.status==="compiling")return!0;if(N.status==="failed"){const V=N.diagnostics.find(K=>K.code==="shader-compilation");if(V)throw new Error(`Material graph preparation failed: ${V.message}`)}}return t.isCompilingShader()||!t.isPipelineReady()?!0:!un&&!!F?.aovs?.length&&!t.prepareAovs(F.aovs,jh())}function Hh(A,O){if(qa(),mt(),jo(A,h>0))return!0;const k=T;k&&m.reset(),k&&(f=!1,He=0,ue=!1,x++,b=void 0,(tt||nt).reset(),T=!1,g=0),(!rt||T)&&fn(),D&&((tt||nt).reset(),D=!1),h===0&&k&&tt&&U&&ci?.resultBuffer.mapState==="unmapped"&&((tt||nt).reset(),D=!0,tt.needsUpdatePredicting(),U=!1);const N=g,V=M?.estimatedFullFrameTimeMs,K=h===0&&l,J=Math.min(Re,c);if(K&&!k&&!D&&V!==void 0&&s.available(J)<Math.min(V,J))return!1;const ee=K&&g>0&&!k&&!D&&M?.tileCount===1&&V!==void 0&&V<=J/2,te=ee?Math.min(64,Math.floor(s.available(J)/V)):1;if(ee&&te===0)return!1;const Ee=performance.now();Kh(!k);const ge=O,Pe=Math.min(ge,g+(h>0?h:te));do{let{xIndex:ne,yIndex:Ve,columns:st,rows:ft,isFirstTile:Ya,isLastTile:ke,samplesPerFrame:Ze}=(tt||nt).nextTile(b);if(Lt.setSampleTileGrid(st,ft),(h>0||ee)&&st*ft===1?Ze=Pe-g:l||(Ze=1),st*ft===1){t.setSampleTiles(1,1,0,0);let Ut=0;for(;Ut<Ze&&g<ge&&g<Pe&&(Go(g===0,[1,1]),g++,Ut++,K&&!D&&V!==void 0&&s.track(V),!(ee&&performance.now()-Ee>=4)););}else t.setSampleTiles(st,ft,ne,Ve),Go(g===0&&Ya,[st,ft]),K&&!D&&V!==void 0&&s.track(V/(st*ft)),ke&&g++}while(h>0&&g<Pe&&g<ge);if(D)return g=0,!1;if(t.graphs?.recordFrame(g-N,g,ge,x),!un&&g!==N&&F?.aovs?.length){const ne=Ri(),Ve=ne&&g<O?Math.min(g-1,m.samples+1):g;Ve>0&&t.renderAovs(m,A,Ve,Math.min(F.aovSamples??16,ne?or:1/0),F.aovs,ne,na)}if(g!==N&&K&&u&&g<ge)f=!0;else if(g!==N&&(!p||g>=ge)){f=!1;const ne=e.createCommandEncoder();Et(ne,g>=ge,!0)}return g!==N&&o(g,N===0,_),!1}function Ho(A,O){return Math.ceil(A/O)*O}let Dt;function Vh(){if(!C||!$)return;t.useTarget(G,X);const A=1,O=Ho(Math.max(1,Math.round(C*A)),Oa),k=Ho(Math.max(1,Math.round($*A)),Oa);if(O===I&&k===z){t.setSize(O,k,C/$,Dt);return}mt(),fn(),x++,d=void 0,I=O,z=k,(tt||nt).setSize(I,z),t.setSize(I,z,C/$,Dt),Lt.setSize(I,z),me.setSize(I,z),At.setSize(I,z),Ot?.setSize(I,z),j=0,g=0,j=0,T=!0}function Vo(A,O,k){A===C&&O===$&&k===Dt||(!!k!=!!Dt&&(me=Fo(!!k)),Dt=k,C=A,$=O,aa(),Vh(),ra.setSize(C,$),T=!0)}function qh(A){const O=Array.isArray(A)&&A[3]>=.99999?A:void 0;ce=O?[O[0],O[1],O[2],1]:[0,0,0,0]}function gn(){return[he.toneMappingMode,he.vignette,he.exposure,+H]}function qo(){me.setUniform("toneMappingParams",gn()),me.setUniform("colorGradingParams",[he.contrast,he.saturation,he.temperature,he.tint]),me.setUniform("agxParams",he.agxParams)}function Yh(A){const O=Jl(A);return hg(O,he)?!1:(hn(),he=O,qo(),!0)}function Xh(A){if(A===xe)return!1;hn(),xe=A;const O=H;H=A&&a.supportsHDR;const k=H?"rgba16float":"rgba8unorm";return k!==ui&&(ui=k,me.setOutputParams({color:{format:ui},denoiseColor:{format:"rgba32float"},denoiseAlbedo:{format:"rgba8unorm"}})),O!==H&&sn?.reset(),At.setOutputParams({color:{format:ui}}),me.setUniform("toneMappingParams",gn()),O!==H}function Kh(A){const O=performance.now(),k=x,N=nt;(typeof requestAnimationFrame=="function"?requestAnimationFrame:K=>setTimeout(()=>K(performance.now()),0))(()=>{_=Math.max(performance.now()-O-Y,Y>0?16:8),Y=0,k===x&&N===nt&&!T&&(b=A?_:void 0)})}function Yo(){typeof document<"u"&&document.hidden?Te=performance.now():Y=performance.now()-Te}async function Zh(A){const O=We,{WGPUJNLMDenoisePass:k}=await Bt(async()=>{const{WGPUJNLMDenoisePass:J}=await import("./WGPUJNLMDenoiser-BnNA4rb5.js");return{WGPUJNLMDenoisePass:J}},__vite__mapDeps([8,1]),import.meta.url).catch(J=>{throw new Error("Failed to load the WebGPU JNLM denoiser.",{cause:J})});if(B||O!==We)return!1;yt??=r.get("jnlm",()=>new k(e));const N=t.getOutputBuffer(),V=e.createCommandEncoder({label:"JNLM denoise"});E?.push("Denoise:DisplayLinear");const K=yt.encode(V,{width:I,height:z,accumulation:N.shadowCatcher,normalAccumulation:N.normal,color:me.getOutput("denoiseColor"),albedo:Me("albedo"),normal:Me("normal"),shadowCatcher:Me("shadowCatcher"),strength:A.strength,shape:A.shape});return le=Pi(V,{data:K,width:I,height:z},le),ze=!0,ue=!0,At.setUniform("denoisedAlpha",+t.needsDenoiseAlpha()),Et(V),e.queue.onSubmittedWorkDone().then(()=>O===We)}function Jh(A,O,k,N=[]){const V=We,K=Ge=new AbortController,J=()=>K.abort();k?.addEventListener("abort",J,{once:!0}),k?.aborted&&J();const ee=(async()=>{if(K.signal.aborted)return!1;const te=it("Custom HDR input",Me("color"),!0),Ee=I,ge=z,Pe=it("Custom albedo",Me("albedo"),!0),ne=it("Custom normal",Me("normal"),!0),Ve=r.get("Custom output",()=>new ca(e)).get(Ee*ge*16,!0),st=N.length?m.snapshot(N):void 0;E?.push("Denoise:SceneLinear");try{await A.denoise({device:e,width:Ee,height:ge,color:te,albedo:Pe,normal:ne,output:Ve,aovs:st},{signal:K.signal,schedule:O})}finally{st&&e.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>m.releaseSnapshot(st))}if(K.signal.aborted||B||V!==We)return!1;const ft=e.createCommandEncoder({label:"Custom HDR result"});return mn(ft,Ve,te),Et(ft),await e.queue.onSubmittedWorkDone(),!K.signal.aborted&&!B&&V===We})();return n.add(ee),ee.finally(()=>{n.delete(ee),k?.removeEventListener("abort",J),Ge===K&&(Ge=void 0)}).catch(()=>{}),ee}async function Qh(A,O,k){if(B||!fe)throw new Error("Temporal capture requires a complete render.");if(A.length&&(m.width!==I||m.height!==z))throw new Error("Temporal capture requires AOVs at the render resolution.");if(k){if(!m.center||!m.accumulation||!m.primary||m.compact||!m.samples)throw new Error("Direct temporal capture requires full-resolution primary and accumulated AOV records.");const te=X?t.getOutputBuffer():void 0;if(te&&(!te.reflectedRadiance||!m.reflections))throw new Error("Temporal capture requires converged reflected radiance and center-ray records.");await O({width:I,height:z,color:Me("color"),albedo:Me("albedo"),normal:Me("normal"),records:{center:m.center,accumulation:m.accumulation,samples:m.samples},...te?{specular:{radiance:te.reflectedRadiance,albedo:te.albedo,samples:g}}:{}});return}const N=it("Temporal HDR input",Me("color"),!0),V=it("Temporal albedo input",Me("albedo"),!0),K=it("Temporal normal input",Me("normal"),!0),J=r.get("Temporal capture output",()=>new ca(e)).get(I*z*16,!0),ee=A.length?m.snapshot(A):void 0;try{const te=t.getOutputBuffer();if(X&&(!te.reflectedRadiance||!m.center||!m.reflections))throw new Error("Temporal capture requires converged reflected radiance and center-ray records.");const Ee=X?{radiance:te.reflectedRadiance,albedo:te.albedo,records:m.center,samples:g}:void 0;await O({device:e,width:I,height:z,color:N,albedo:V,normal:K,output:J,aovs:ee,centerRecords:m.primary?m.center:void 0,reflection:Ee})}finally{ee&&e.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>m.releaseSnapshot(ee))}}function ed(A,O=!1){if(B)throw new Error("Render target is disposed.");const k=yn(A.width,A.height),N=e.createCommandEncoder({label:"External HDR composition input"}),V=A.width*A.height*16;for(const ee of["color","albedo","normal"])N.copyBufferToBuffer(A[ee],0,k[ee],0,V);if(N.clearBuffer(k.shadowCatcher),bn(N,k,A.samples,!1),Et(e.createCommandEncoder(),!1,!0),O)return{color:pn(!0),albedo:it("Temporal composed albedo",me.getOutput("denoiseAlbedo"),!0),normal:it("Temporal composed normal",Me("normal"),!0)};const K=e.createCommandEncoder({label:"External HDR denoise input"}),J=dn(K,"Temporal composed color",me.getOutput("denoiseColor"),!0);return e.queue.submit([K.finish()]),{color:J,albedo:it("Temporal composed albedo",me.getOutput("denoiseAlbedo"),!0),normal:it("Temporal composed normal",Me("normal"),!0)}}function td(A,O,k,N=!1){const V=e.createCommandEncoder({label:"Temporal HDR denoise composition"});N?(le=Pi(V,{data:A,width:I,height:z},le),Fe=ue=we=!0,Se=ze=!1):mn(V,A,O),Et(V);const K=e.createCommandEncoder({label:"Temporal display-linear output"});K.copyTextureToBuffer({texture:me.getOutput("denoiseColor")},{buffer:k,bytesPerRow:I*16},{width:I,height:z}),e.queue.submit([K.finish()])}let vn,_n,fi;function id(A,O,k,N,V=!1,K=!1){if(B)throw new Error("Render target is disposed.");let J;O&&N&&(E?.push("CapturedCompose:DisplayLinear"),ue=!1,Et(e.createCommandEncoder()),J=it("Temporal current presentation baseline",me.getOutput("denoiseColor"),!0));const ee=e.createCommandEncoder({label:"Temporal denoiser-slot output"});let te=le;if(J&&((!fi||fi.size!==I*z*16)&&(fi?.destroy(),fi=e.createBuffer({label:"Temporal filtered presentation input",size:I*z*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})),te=fi),!k)te=Pi(ee,{data:A,width:I,height:z},te),J||(le=te);else{(!te||te.size!==I*z*16)&&(te?.destroy(),te=e.createBuffer({label:"Persistent temporal output",size:I*z*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),J?fi=te:le=te),vn??=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({label:"Temporal display-code decode",code:`
        @group(0) @binding(0) var<storage,read> source:array<vec4f>;
        @group(0) @binding(1) var<storage,read_write> destination:array<vec4f>;
        @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id:vec3u) {
          if (id.x >= ${I*z}u) { return; }
          let encoded=clamp(source[id.x].rgb/255.0,vec3f(0),vec3f(1));
          let linear=select(pow((encoded+0.055)/1.055,vec3f(2.4)),encoded/12.92,encoded<=vec3f(0.04045));
          destination[id.x]=vec4f(linear,1);
        }`}),entryPoint:"main"}});const Ee=e.createBindGroup({layout:vn.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:A}},{binding:1,resource:{buffer:te}}]}),ge=ee.beginComputePass();ge.setPipeline(vn),ge.setBindGroup(0,Ee),ge.dispatchWorkgroups(Math.ceil(I*z/64)),ge.end()}if(J&&N){(!le||le.size!==I*z*16)&&(le?.destroy(),le=e.createBuffer({label:"Temporal adjusted display-linear output",size:I*z*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})),_n??=e.createComputePipeline({layout:"auto",compute:{module:e.createShaderModule({label:"Temporal presentation effects",code:`
        @group(0) @binding(0) var<storage,read> filtered:array<vec4f>;
        @group(0) @binding(1) var<storage,read> captured:array<vec4f>;
        @group(0) @binding(2) var<storage,read> current:array<vec4f>;
        @group(0) @binding(3) var<storage,read_write> output:array<vec4f>;
        @compute @workgroup_size(64) fn main(@builtin(global_invocation_id) id:vec3u) {
          if(id.x>=${I*z}u){return;}
          output[id.x]=vec4f(max(filtered[id.x].rgb+current[id.x].rgb-captured[id.x].rgb,vec3f(0)),filtered[id.x].a);
        }`}),entryPoint:"main"}});const Ee=e.createBindGroup({layout:_n.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:te}},{binding:1,resource:{buffer:N}},{binding:2,resource:{buffer:J}},{binding:3,resource:{buffer:le}}]}),ge=ee.beginComputePass();ge.setPipeline(_n),ge.setBindGroup(0,Ee),ge.dispatchWorkgroups(Math.ceil(I*z/64)),ge.end()}we=K,ze=O,Fe=!O,Se=!1,ue=!0,E?.push(O?"TemporalDenoise:DisplayLinear":"TemporalDenoise:SceneLinear"),V?e.queue.submit([ee.finish()]):Et(ee)}async function ad(A,O,k="converged",N){if(mt(),T||g<1)return Promise.resolve(!1);if(be!=="final"&&be!=="shadow")return Promise.resolve(!0);if(Va(),A.kind==="custom")return Jh(A.denoiser,k,N,A.aovs);if(A.kind==="jnlm")return Fe=!1,Se=!1,Zh(A.denoiser);const{sceneLinear:V,aux:K}=A,J=A.denoiser;At.setUniform("denoisedAlpha",0);const ee={width:I,height:z},te=e.createCommandEncoder(),Ee=V?pn():dn(te,"OIDN color input",me.getOutput("denoiseColor"));V||e.queue.submit([te.finish()]);for(const ke of[ln,Ha,cn])ke.setSize(I,z),ke.setUniform("imageSize",[I,z]);const ge=new AbortController,Pe=N?AbortSignal.any([N,ge.signal]):ge.signal,ne={...Rh(k,A.priority),signal:Pe,scheduling:"event-loop"};async function Ve(){const ke=J.auxiliaryDenoisers;if(!ke)return{albedo:{data:it("OIDN raw albedo",me.getOutput("denoiseAlbedo")),...ee},normal:{data:it("OIDN raw normal",Me("normal")),...ee}};if(Pe.aborted)return;const Ze=e.createCommandEncoder();ln.createPass(Ze,{albedo:{texture:me.getOutput("denoiseAlbedo"),channels:4}}),e.queue.submit([Ze.finish()]);const{output:Ut}=await ke.albedo.denoise({color:{data:ln.getOutput("albedo"),...ee}},ne);if(Pe.aborted)return;const zt=e.createCommandEncoder();Ha.setUniform("preserveSurfaceTexture",0),Ha.createPass(zt,{albedo:{buffer:Ut.data,channels:4},rawAlbedo:{texture:me.getOutput("denoiseAlbedo"),channels:4},rawNormal:{texture:Me("normal"),channels:4}}),e.queue.submit([zt.finish()]);const{output:hi}=await ke.normal.denoise({color:{data:it("OIDN raw normal",Me("normal")),...ee}},ne);if(Pe.aborted)return;const Xa=e.createCommandEncoder();return cn.createPass(Xa,{normal:{buffer:hi.data,channels:4}}),e.queue.submit([Xa.finish()]),{albedo:{data:Ha.getOutput("albedo"),...ee},normal:{data:cn.getOutput("normal"),...ee}}}function st(ke){return({output:Ze,index:Ut,count:zt})=>{!Pe.aborted&&(k==="converged"||Ut+1===zt)&&ke(Ze)}}async function ft(ke){E?.push(V?"Denoise:SceneLinear":"Denoise:DisplayLinear");const Ze=zt=>{const hi=e.createCommandEncoder();V?mn(hi,zt.data,Ee):(le=Pi(hi,zt,le),Fe=!1,ze=!0,ue=!0),Se=V,Et(hi)},{output:Ut}=await J.denoise({color:{data:Ee,...ee},...ke},{...ne,progress:st(Ze)});Pe.aborted||Ze(Ut)}async function Ya(ke){const Ze=e.createCommandEncoder();wt.setSize(I,z),wt.createPass(Ze,{inputTex:ze?At.getOutput("color"):me.getOutput("color")});const Ut=dn(Ze,"OIDN alpha input",wt.getOutput("color"));e.queue.submit([Ze.finish()]);const zt=Xa=>{const Ko=e.createCommandEncoder();le=Pi(Ko,Xa,le),Fe=!1,Se=!1,ze=!1,ue=!0,Et(Ko)},{output:hi}=await ke.denoise({color:{data:Ut,...ee}},{...ne,denoiseAlpha:!0,progress:st(zt)});Pe.aborted||zt(hi)}bt=ge;try{if(Pe.aborted)return!1;const ke=K===!1?void 0:await Ve();return Pe.aborted?!1:(await ft(ke),!Pe.aborted&&O&&t.needsDenoiseAlpha()&&await Ya(O),!Pe.aborted)}catch(ke){if(Pe.aborted)return!1;throw ke}finally{bt===ge&&(bt=void 0)}}typeof document<"u"&&document.addEventListener("visibilitychange",Yo);function rd(){B||(typeof document<"u"&&document.removeEventListener("visibilitychange",Yo),B=!0,x++,mt(),Promise.all([e.queue.onSubmittedWorkDone().catch(()=>{}),P]).then(()=>{t.releaseTarget(G),m.dispose(),le?.destroy(),fi?.destroy(),fe?.destroy(),_e.dispose(),Lt.dispose()}))}function qa(){F&&(t.setQuality(F),t.setBevelSamples(F.bevelSamples),t.setAlphaBlendStrategy(F.alphaBlendStrategy),t.setSamplingPattern(F.samplingPattern,F.maxSamples))}function Xo(){t.useTarget(G,X),I&&z&&t.setSize(I,z,C/$,Dt),F&&(t.setClamping(F.clamping),t.setTransmissiveOutputAlphaMin(F.transmissiveOutputAlphaMin),t.setReflectedMetalGuides(!!F.reflectedMetalGuides))}function yn(A,O){return mt(),fn(),Vo(A,O),t.useTarget(G,X),t.setSize(I,z,C/$,Dt),d=t.getOutputBuffer()}function bn(A,O,k,N){g=j=k,Z=N,T=!1,f=!1,He=0,Lt.setSampleCount(g),Lt.setSampleTileGrid(1,1),Lt.createPass(A,O,Z),e.queue.submit([A.finish()])}return{setTemporalReflections(A){X!==A&&(m.reset(),aa()),X=A},captureTemporalInput:Qh,composeExternalDenoiseInput:ed,composeExternalHDRDenoisedOutput:td,setExternalDenoisedOutput:id,invalidateTiming:aa,invalidateDenoisedOutput(){mt(),ue=!1,rt=!1},configure(A){const O=["bounces","bevel","bevelSamples","directLightCandidates","dispersionWavelengths","alphaBlendStrategy","samplingPattern","clamping","transmissiveOutputAlphaMin","caustics"];if((!F||!!F.radianceCache!=!!A.radianceCache||O.some(K=>F[K]!==A[K]))&&aa(),A.aovs?.length&&(!Number.isInteger(A.aovSamples??16)||(A.aovSamples??16)<1))throw new RangeError("aovSamples must be a positive integer");const k=_t(F?.aovs??[]),N=_t(A.aovs??[]);(k!==N||F?.aovSamples!==A.aovSamples||F?.aovResolution!==A.aovResolution)&&m.reset(),F={...A,aovs:[...A.aovs??[]]};const V=Kt(be);V&&!A.aovs?.includes(V)&&(be="final"),k&&!N&&(m.dispose(),m.history.clear(),m.width=m.height=0,m.reset()),Re=Math.max(1,A.timeBudgetMs),l=A.batchSamples,nt.setDesiredMsPerTile(Re),nt.setMaxTiles(A.maxTiles),tt?.setDesiredMsPerTile(Re),tt?.setMaxTiles(A.maxTiles)},synchronizeBackground:qh,activate:Xo,canCompleteSampleWithin(A){return(M?.estimatedFullFrameTimeMs??_)<=A},setRealtimeBatchBudget(A){c=A},setRealtimeDeferPostProcess(A){u=A},getRealtimeSampleTime(){return M?.estimatedFullFrameTimeMs},getRealtimeTileTime(){return M?.tileTimePerSampleMs},whenTraceAvailable(){return s.whenAvailable()},get presentationComplete(){return!!fe},get presentationDenoised(){return oe},present(){if(!fe)return;a.configure(H);const A=e.createCommandEncoder({label:"Canvas presentation"});ra.setSize(i.width,i.height),$h(A,_e.output??fe),e.queue.submit([A.finish()])},getMemory(){return{width:I,height:z,bytes:m.bytes+t.getTargetMemoryBytes(G)+Lt.getMemoryBytes()+ta(fe)+_e.getMemoryBytes()+(le?.size??0)}},isFirstFrame(){return T},restartSamples(){m.reset(),x++,mt(),rt=!1,ue=!1,oe=!1,j=0,f=!1,He=0,(tt||nt).reset(),D=!1,T=!0,g=0},getAovTexture(A){return F?.aovs?.includes(A)?m.texture(A):void 0},getOutputTexture(A){return Va(),A==="hdr"?j>0?Me("color"):void 0:_e.output??fe},applyPostProcesses(A,O,k,N){fe&&_e.run(fe,A,O,i,k,N)},trace:Hh,prepareTrace(A){return qa(),jo(A,!0)},drawPostProcess(){const A=f;f=!1,Et(e.createCommandEncoder(),!0,A)},performDenoise:ad,cancelDenoise:mt,setSize:Vo,setHDROutputEnabled:Xh,setToneMappingParams:Yh,async readPresentation(){if(!fe)throw new Error("Render has no complete image.");const A=_e.output??fe,O=A.width,k=A.height,N=Math.ceil(O*16/256)*256,V=e.createBuffer({size:N*k,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),K=e.createCommandEncoder(),J=H&&Kt(be)?r.get("AOV encoded readback",()=>new Pt("AOV encoded readback",e,{textureWillBeRead:!0,inputs:["inputTex"],outputs:["color"],fsMain:"let c=load_inputTex(uv,0);let rgb=select(1.055*pow(max(c.rgb,vec3f(0.0)),vec3f(1.0/2.4))-0.055,12.92*c.rgb,c.rgb<=vec3f(0.0031308));output.color=vec4f(rgb,c.a);"})):wt;J.setOutputParams({color:{format:"rgba32float"}}),J.setSize(O,k),J.createPass(K,{inputTex:A}),K.copyTextureToBuffer({texture:J.getOutput("color")},{buffer:V,bytesPerRow:N},{width:O,height:k}),e.queue.submit([K.finish()]);try{await V.mapAsync(GPUMapMode.READ);const ee=new Float32Array(V.getMappedRange()),te=new Float32Array(O*k*4);for(let Ee=0;Ee<k;Ee++)te.set(ee.subarray(Ee*N/4,Ee*N/4+O*4),Ee*O*4);return{width:O,height:k,data:te}}finally{V.unmap(),V.destroy()}},aovReady(A){return!!F?.aovs?.includes(A)&&m.samples>0},getAovSamples(){return m.samples},restartAovs(){m.reset()},refineAovs(A,O=g){if(qa(),t.setCamera(A),t.updatePipeline(),R!==(t.graphs?.generation??0))return R=t.graphs?.generation??0,T=!0,g=0,m.reset(),mt(),!1;const k=t.getPipelineError();if(k)throw k;return t.graphs?.status==="compiling"||t.isCompilingShader()||!t.isPipelineReady()?!1:O<1||!F?.aovs?.length?!0:(y=A,t.renderAovs(m,A,O,Math.min(F.aovSamples??16,Ri()?or:1/0),F.aovs,Ri()))},async readOfflineGeometry(){if(!m.centerReady||!m.primary||!m.center)throw new Error("Offline geometry requires a pixel-center surface capture.");const A=e.createBuffer({label:"Offline geometry readback",size:m.center.size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const O=e.createCommandEncoder();return O.copyBufferToBuffer(m.center,0,A,0,A.size),e.queue.submit([O.finish()]),await A.mapAsync(GPUMapMode.READ),A.getMappedRange().slice(0)}finally{A.destroy()}},async readAov(A){if(!F?.aovs?.includes(A)||!y||g<1&&m.samples<1)throw new Error("AOV output is not ready");for(;;){if(B)throw new Error("AOV compilation was interrupted");Xo(),qa(),t.setCamera(y),t.updatePipeline();const O=t.getPipelineError();if(O)throw O;if(!t.isCompilingShader()&&t.isPipelineReady()&&t.renderAovs(m,y,Math.max(g,m.samples),Math.min(F.aovSamples??16,Ri()?or:1/0),F.aovs,Ri()))break;await new Promise(k=>setTimeout(k,16))}return m.read(A)},async readOutput(A){Va(),ja.setUniform("flatBackgroundColor",ie);const O=I,k=z,N=Math.ceil(O*16/256)*256,V=e.createBuffer({size:N*k,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),K=e.createCommandEncoder(),J=A==="denoised"&&ue?le:void 0;A==="denoised"&&!J&&(A="hdr");const ee=A==="hdr"?ja:wt;ee.setOutputParams({color:{format:"rgba32float"}}),ee.setSize(O,k);const te=J&&Se;te?wt.createPass(K,{inputTex:me.getOutput("denoiseColor")}):J?K.copyBufferToBuffer(J,0,V,0,O*k*16):A==="hdr"?ja.createPass(K,{colorTex:Me("color"),coverageTex:Me("albedo")}):wt.createPass(K,{inputTex:Me(A)}),(!J||te)&&K.copyTextureToBuffer({texture:ee.getOutput("color")},{buffer:V,bytesPerRow:N},{width:O,height:k,depthOrArrayLayers:1}),e.queue.submit([K.finish()]);try{await V.mapAsync(GPUMapMode.READ);const Ee=new Float32Array(V.getMappedRange()),ge=new Float32Array(O*k*4),Pe=J&&!te?O*4:N/4;for(let ne=0;ne<k;ne++)ge.set(Ee.subarray(ne*Pe,ne*Pe+O*4),ne*O*4);return{data:ge,width:O,height:k}}finally{V.unmap(),V.destroy()}},setPreserveDenoisedOutput(A){rt=A},setOfflineRenderOptions(A){na=A.previewJitter,un=A.skipAovs??!1;const O=h>0;h=Math.max(0,Math.round(A.samplesPerBatch)),p=A.deferPostProcess,v=Math.max(0,Math.round(A.sampleSequenceOffset)),h>0&&D&&((tt||nt).reset(),D=!1),h>0?U=!1:O&&aa()},setVarianceMoments(A){t.setVarianceMoments(A)},setAdaptiveSamplingTargets(A){t.setAdaptiveSamplingTargets(A)},prepareOfflineAdaptiveSampling(A){return t.prepareOfflineAdaptiveSampling(A)},getTotalSamplesRendered(){return g},_displayParity(){return{record(A){E=A},load(A){const O=yn(A.width,A.height),k=new Float32Array(A.width*A.height*12);for(let N=0;N<A.width*A.height;N++)k.set(A.shadow.subarray(N*8,N*8+8),N*12),k.set(A.moments.subarray(N*4,N*4+4),N*12+8);for(const[N,V]of[[O.color,A.color],[O.albedo,A.albedo],[O.normal,A.normal],[O.shadowCatcher,k]])e.queue.writeBuffer(N,0,V);bn(e.createCommandEncoder(),O,A.samples,A.catcher)},loadGPU(A){const O=yn(A.width,A.height),k=e.createCommandEncoder(),N=A.width*A.height*16;for(const V of["color","albedo","normal"])k.copyBufferToBuffer(A[V],0,O[V],0,N);k.clearBuffer(O.shadowCatcher),bn(k,O,A.samples,!1)},oidnSceneOutput:()=>ue&&Se?le:void 0,oidnInputs(){return Va(),{color:pn(),albedo:it("Parity OIDN albedo",me.getOutput("denoiseAlbedo"),!0),normal:it("Parity OIDN normal",Me("normal"),!0)}}}},getDiagnostics(){return{...t.getDiagnostics(),hdrPresentation:{requested:xe,active:a.hdr,peakDisplayValue:a.hdr?sn?.getPeakDisplayValue():void 0},gpuTraceTiming:M}},async flushDiagnostics(){await e.queue.onSubmittedWorkDone(),await P},setBloomParams({intensity:A,threshold:O,radius:k}){const N=O!==de||A!==Ue||k!==W;return N&&hn(),de=O,Ue=A,W=k,N},setShadowCatcherParams(A,O){const k=A[0]!==Ie[0]||A[1]!==Ie[1]||A[2]!==Ie[2]||O!==pe;return k&&(gd(Ie,A),pe=O,me.setUniform("shadowCatcherColor",A),me.setUniform("shadowCatcherAlpha",O)),k},setOnSampleRendered(A){o=A},setAovDisplayOptions(A){et={...A,depthRange:[...A.depthRange]}},setOutput(A){return be===A?!1:(be=A,!0)},dispose:rd}}function pb(i,e,t={}){const a=new ko(e,t.materialTextures);a.shaderPrefetch=t.shaderPrefetch??"off",a.startEditingPrefetch();const r=new Hg(e.queue),n=new Set,s=new jg(c=>{Promise.resolve().then(()=>Promise.allSettled([...n])).then(()=>e.queue.onSubmittedWorkDone()).catch(()=>{}).then(c)}),o=s.get("canvas",()=>new Gg(i,e,t.presentationFormat??navigator.gpu.getPreferredCanvasFormat()));return{...Vg(a,()=>db(i,e,a,o,s,n,r),!1,s),invalidateRadianceCache:()=>a.invalidateRadianceCache(),getOIDNBufferGuides:()=>Cf(s,e,!0)}}const mb=1e4,Oi=new Map;async function gb(i,e){let t=Oi.get(e);if(!t){t=(async()=>{let r=await i.requestAdapter({powerPreference:"high-performance"})??await i.requestAdapter();if(!r)throw new Error("No WebGPU adapter is available");const n=Tl(r),s=e==="auto"?Wu(r.features):void 0;let o,l;try{o=await r.requestDevice(s?{...n,requiredFeatures:[...n.requiredFeatures??[],s.feature]}:n)}catch(u){if(!s)throw u;l=u instanceof Error?u.message:String(u);const f=await i.requestAdapter({powerPreference:"high-performance"})??await i.requestAdapter();if(!f)throw new Error("No WebGPU adapter is available for atlas fallback");o=await f.requestDevice(Tl(f)),r=f}const c=t;return o.lost.then(()=>{Oi.get(e)===c&&Oi.delete(e)}),{device:o,adapterInfo:r.info,fallbackReason:l}})(),Oi.set(e,t);const a=t;t.catch(()=>{Oi.get(e)===a&&Oi.delete(e)})}return t}class vb{scene;camera;display;bvhBuilder="builtin";bvhLayout="bvh2";bvhSpatialSplits=!1;textureAtlasBudgetBytes=Yi;get bvhWorkerCount(){return this._bvhWorkerCount}set bvhWorkerCount(e){Qs(e),this._bvhWorkerCount=e}_bvhWorkerCount="auto";_bvhWorkerPool;_bvhPreparationRevision=0;_bvhPreparation;_bvhPreparationController;_bvhFailedRevision=-1;_bvhPreparationTail=Promise.resolve();_tinyBvhUnavailable=!1;_bvhWorkerUnavailable=!1;_bvhPreparedGeometry=new WeakMap;_lastBvhBuild;_lastBvhSettings="";_lastBudget=-1;_materialGraphWaiters=new Set;_shaderProgress="";_events=new ro;_bvhCache;_pipeline;_webglRenderer;_gpuDevice;_suppliedDevice;_ownsDeviceSelection;_deviceRevision=0;_lossController;_deviceLossError;_webglListening=!1;_webglLost=!1;_recoverWebGL=!1;_contextRestore;_gpuAdapterInfo;_webglAdapterName;_backendChoice;_textureBinding;_shaderPrefetch;_initPromise;_info;_pipelineInitError;_webgpuFallbackReason;_reportedErrors=new WeakSet;_loggedErrorMessages=new Set;_sceneChangeDetector;_snapshot=new om;_sourceScene;_committedScene;_sourceCamera;_committedCamera;_cameraFields=[];_sceneRevision=0;_temporalGlobalRevision=0;_temporalLightRevision=0;_temporalMaterialRevisionVersion=0;_temporalMaterialRevisions=new Map;_temporalMembershipScene;_temporalMeshOrder=[];_cameraRevision=0;_uploadedRevision=-1;_pendingMeshes="full";_pendingTransforms=new Set;_pendingVisibility=new Set;_pendingAdded=new Set;_pendingColors=new Set;_pendingGeometries=new Set;_pendingMaterials=new Set;_pendingLights=!0;_pendingBackground=!0;_disposed=!1;_readingDepth=!1;_surfaceQuery;_renders=new Set;_targetCounter=0;_presented;_denoisers=new Set;_denoiserCache=new Map;_denoiserEntries=new WeakMap;_weights=new Map;_customPrepared=new WeakMap;_denoiseTail=Promise.resolve();_customDenoiseLeases=new WeakMap;_activeCustomDenoises=0;_lastError;get lastError(){return this._lastError}_setRenderError(e){this._lastError=e??this._pipelineInitError}constructor(e={}){if(e.device&&e.backend==="webgl")throw new Error("A supplied GPUDevice cannot use the webgl backend.");this._suppliedDevice=e.device,this._textureBinding=e.textureBinding??"atlas",this._shaderPrefetch=e.shaderPrefetch??"off",this._ownsDeviceSelection=!e.device,this._backendChoice=e.device?"webgpu":e.backend??"auto",this._sceneChangeDetector=new Qp,this.display=ao._create(this,e.canvas??li())}init(){return this._initPromise??=(async()=>{if(this._disposed)throw new Error("Engine is disposed.");if(this._pipelineInitError&&!this._ownsDeviceSelection)throw this._pipelineInitError;const e=this._deviceRevision;if(this._contextRestore&&await this._contextRestore.promise,this._disposed)throw new Error("Engine is disposed.");if(await this._initPipeline(this._backendChoice!=="webgl"&&!this._recoverWebGL),e!==this._deviceRevision)throw this._deviceLossError;if(this._pipelineInitError)throw this._pipelineInitError;if(this._disposed)throw this._pipeline?.dispose(),new Error("Engine is disposed.");const t=this._webglRenderer?.gl,a=this._gpuDevice?.limits;return this._info={backend:this._gpuDevice?"webgpu":"webgl",adapterName:this._adapterName(),webgpuFallbackReason:this._webgpuFallbackReason,limits:{maxTextureArrayLayers:a?.maxTextureArrayLayers??t?.getParameter(t.MAX_ARRAY_TEXTURE_LAYERS),maxTextureDimension2D:a?.maxTextureDimension2D??t?.getParameter(t.MAX_TEXTURE_SIZE)}},this._upload(),this._info})()}get info(){return this._info}get backend(){return this._info?.backend}get device(){return this._gpuDevice}on(e,t){return this._events.on(e,t)}update(){if(this._disposed)throw new Error("Engine is disposed.");this._lastError=this._pipelineInitError;let e=!1,t=!1;const a=this.camera?Ai(this.camera):[];(this.camera!==this._sourceCamera||!pt(a,this._cameraFields))&&(this._sourceCamera=this.camera,this._cameraFields=a,this._committedCamera=this.camera?sr(this.camera):void 0,this._cameraRevision++,e=!0);const r=Ap(this,"bvh"),n=r!==this._lastBvhSettings||On(this)!==this._lastBudget;if((this.scene!==this._sourceScene||n)&&this._sceneChangeDetector.reset(),this.scene){mo(this.scene.lights,c=>this._notifyError(c)),Jm(this.scene.meshes);const s=this._sceneChangeDetector.detect(this.scene),o=this._temporalMembershipScene!==this.scene||this._temporalMeshOrder.length!==this.scene.meshes.length||this._temporalMeshOrder.some((c,u)=>c!==this.scene.meshes[u]);if(s.lights&&this._temporalLightRevision++,(s.background||s.visibility.length||o)&&this._temporalGlobalRevision++,s.materials.length){this._temporalMaterialRevisionVersion++;for(const c of s.materials){const u=this._temporalMaterialRevisions.get(c.aovId);this._temporalMaterialRevisions.set(c.aovId,u===void 0?0:u+1)}}const l=s.membershipOnly&&s.added.length>0&&s.geometries.length===0&&s.materials.length===0&&s.added.every(c=>c.materials.length===1&&!c.geometry.materialIndex&&!c.materials[0].displacementMap);if(t=s.meshes==="full"||this.scene!==this._sourceScene||n,s.meshes!=="none"||s.lights||s.background||this.scene!==this._sourceScene||n){this._committedScene=this._snapshot.capture(this.scene,s),s.meshes==="full"&&!l||n||this.scene!==this._sourceScene?(this._pendingMeshes="full",this._bvhPreparationController?.abort()):l&&this._pendingMeshes!=="full"?this._pendingMeshes="incremental":s.meshes==="incremental"&&this._pendingMeshes!=="full"&&(this._pendingMeshes="incremental");for(const c of s.transforms)this._pendingTransforms.add(this._snapshot.mirror(c));for(const c of s.visibility)this._pendingVisibility.add(this._snapshot.mirror(c));for(const c of s.added)this._pendingAdded.add(this._snapshot.mirror(c));for(const c of s.colors)this._pendingColors.add(this._snapshot.mirror(c));for(const c of s.geometries)this._pendingGeometries.add(this._snapshot.mirror(c));for(const c of s.materials)this._pendingMaterials.add(this._snapshot.mirror(c));this._pendingLights||=s.lights,this._pendingBackground||=s.background,this._sceneRevision++,e=!0}this._sceneChangeDetector.commit(),this._temporalMembershipScene=this.scene,this._temporalMeshOrder=this.scene.meshes.slice()}else this._sourceScene&&(this._committedScene=void 0,this._pendingMeshes="full",this._pendingLights=!0,this._pendingBackground=!0,this._sceneRevision++,this._temporalGlobalRevision++,this._temporalMembershipScene=void 0,this._temporalMeshOrder=[],e=!0);if(this._sourceScene=this.scene,this._lastBvhSettings=r,this._lastBudget=On(this),this._pipeline||this.init().catch(()=>{}),e)for(const s of this._renders)s._inputsChanged(t);return this._upload(),this._checkMaterialGraphWaiters(),e}_upload(){const e=this._pipeline;if(!e||this._disposed||this._bvhPreparation||this._uploadedRevision===this._sceneRevision)return;const t=this._committedScene??{meshes:[],lights:[]};if(this._needsBVHPreparation(t.meshes)){const r=this._bvhPreparationController=new AbortController,n=this.prepare(t,{signal:r.signal,onProgress:o=>{this._bvhPreparationController===r&&this._events.emit("progress",{stage:"bvh",progress:o})}});this._bvhPreparation=n;const s=()=>{this._bvhPreparation===n&&(this._bvhPreparation=void 0)};n.then(()=>{s(),this._upload()},o=>{s(),r.signal.aborted||(this._bvhFailedRevision=this._sceneRevision,this._notifyError(o)),this._upload()});return}const a=e.setTextureAtlasBudget(this._lastBudget>=0?this._lastBudget:On(this));(this._pendingMeshes!=="none"||a)&&e.setMeshes(t.meshes,this._pendingMeshes==="full"||a?void 0:{transforms:[...this._pendingTransforms],colors:[...this._pendingColors],geometries:[...this._pendingGeometries],materials:[...this._pendingMaterials],visibility:[...this._pendingVisibility],added:[...this._pendingAdded]}),this._pendingLights&&e.setLights(t.lights),this._pendingBackground&&e.setBackground(t.background),e.invalidateRadianceCache?.(),this._pendingMeshes="none",this._pendingLights=!1,this._pendingBackground=!1,this._pendingTransforms.clear(),this._pendingVisibility.clear(),this._pendingAdded.clear(),this._pendingColors.clear(),this._pendingGeometries.clear(),this._pendingMaterials.clear(),this._uploadedRevision=this._sceneRevision,this._checkMaterialGraphWaiters()}waitForMaterialGraphs(e={}){const t=this._sceneRevision,a=this._deviceRevision,r=this._committedScene?.meshes.some(n=>n.materials.some(s=>!!s.graph))??!1;return new Promise(n=>{let s=!1,o={revision:0,installedRevision:0,status:"idle",diagnostics:[],topologyCount:0};const l=f=>{s||(s=!0,this._materialGraphWaiters.delete(u),e.signal?.removeEventListener("abort",u),n({outcome:f,state:o}))},c=f=>{o={...o,status:"failed",diagnostics:[{code:"engine-unavailable",message:f instanceof Error?f.message:String(f)}]},l("unavailable")},u=()=>{if(!s){if(o=this._pipeline?.getDiagnostics().materialGraphs??o,e.signal?.aborted)return l("aborted");if(this._disposed)return c("Engine is disposed.");if(a!==this._deviceRevision)return c(this._deviceLossError??"Device changed.");if(this._pipelineInitError)return c(this._pipelineInitError);if(t!==this._sceneRevision)return l("superseded");(this._uploadedRevision===t||!r&&o.revision===0&&o.status==="idle")&&o.status!=="compiling"&&l("settled")}};this._materialGraphWaiters.add(u),e.signal?.addEventListener("abort",u,{once:!0}),u(),!s&&!this._pipeline&&this.init().then(u,f=>{s||c(f)})})}_checkMaterialGraphWaiters(){for(const e of this._materialGraphWaiters)e()}_bvhConfig(){return wp(this)}prepare(e,t={}){const a=this._bvhPreparationRevision,r=this._bvhPreparationTail.then(async()=>{const s=()=>a!==this._bvhPreparationRevision||t.signal?.aborted===!0;if(s())return;const o=e.meshes,l=El()&&!this._bvhWorkerUnavailable;if(l){const f=Ep(this);this._bvhWorkerPool?.size!==f&&(this._bvhWorkerPool?.dispose(),this._bvhWorkerPool=new eo(f))}const c=this._bvhConfig(),u=await rg(o,{config:c,...c,builder:this.bvhBuilder==="tinybvh"&&!this._tinyBvhUnavailable?"tinybvh":"builtin",useWorker:l,workerPool:this._bvhWorkerPool,isCancelled:s,cache:this._bvhCache,rebuild:!1,onProgress:t.onProgress});s()||(u.workerUnavailable&&!this._bvhWorkerUnavailable&&(this._bvhWorkerUnavailable=!0,this._bvhWorkerPool?.dispose(),this._bvhWorkerPool=void 0,console.warn("BVH preparation failed; falling back to the calling-thread BVH builder.")),u.tinyBvhUnavailable&&!this._tinyBvhUnavailable&&(this._tinyBvhUnavailable=!0,console.warn("BVH preparation failed; falling back to the built-in BVH builder.")),u.failedMeshes.forEach(f=>{this._bvhPreparedGeometry.set(f,[f.geometry,f.geometry.version])}),this._lastBvhBuild={geometryCount:u.geometryCount,bvhTimeMs:u.bvhTimeMs})});this._bvhPreparationTail=r.catch(()=>{});const n=t.signal;return n?new Promise((s,o)=>{const l=()=>o(n.reason??new DOMException("BVH preparation aborted","AbortError"));if(n.aborted){l();return}n.addEventListener("abort",l,{once:!0}),r.then(s,o).finally(()=>n.removeEventListener("abort",l))}):r}_needsBVHPreparation(e){return this._bvhPreparation?!0:this._bvhFailedRevision===this._sceneRevision?!1:(this.bvhBuilder!=="tinybvh"||this._tinyBvhUnavailable)&&(!El()||this._bvhWorkerUnavailable)?e.some(t=>!!je(La(t))&&ws(t,this._bvhConfig())):e.some(t=>{const a=this._bvhPreparedGeometry.get(t);return!(a?.[0]===t.geometry&&a[1]===t.geometry.version)&&ws(t,this._bvhConfig())})}async _initPipeline(e){let t=!1;try{this._events.emit("progress",{stage:"device",progress:0}),this._pipelineInitError=void 0;let a=!1;const r=Gd().catch(n=>{throw a=!0,n});if(r.catch(()=>{}),e&&(this._suppliedDevice||typeof navigator<"u"&&navigator.gpu))try{const n=typeof navigator<"u"?navigator.gpu:void 0,s=this._suppliedDevice?void 0:await gb(n,this._textureBinding),o=this._suppliedDevice??s.device,l=this._suppliedDevice?o.adapterInfo:s?.adapterInfo,c={requested:this._textureBinding};if(this._textureBinding==="auto"){const u=Wu(o.features);c.fallbackReason=s?.fallbackReason??(u?await Tp(o,u):"Resource-table feature is not enabled on this device."),c.fallbackReason||(c.support=u)}if(await r,this._disposed)return;Cl(o),this._gpuAdapterInfo=l??void 0,this._gpuDevice=o,this._pipeline=pb(this.display.canvas,o,{presentationFormat:n?.getPreferredCanvasFormat()??"bgra8unorm",materialTextures:c,shaderPrefetch:this._shaderPrefetch}),this._watchDevice(o),t=!0}catch(n){if(this._backendChoice==="webgpu"||a)throw n;this._webgpuFallbackReason=n instanceof Error?n.message:String(n),this._gpuDevice=void 0,this._gpuAdapterInfo=void 0}if(!t){if(this._backendChoice==="webgpu")throw new Error("WebGPU is not available in this environment");e&&!this._webgpuFallbackReason&&(this._webgpuFallbackReason="WebGPU is not available in this environment");const[{WebGLDevice:n},{makeWebGLRenderTargets:s}]=await Promise.all([Bt(()=>import("./webgl-Dyk7PXly.js"),__vite__mapDeps([9,1]),import.meta.url),Bt(()=>import("./WebGLRenderingPipeline-DYvAndVf.js"),__vite__mapDeps([10,9,1,7]),import.meta.url),r]);if(this._disposed)return;this._webglRenderer=new n({canvas:this.display.canvas,alpha:!0,depth:!0,stencil:!1,antialias:!1,pixelRatio:1,preserveDrawingBuffer:!0,premultipliedAlpha:!1,parallelShaderCompile:!0,powerPreference:"high-performance"}),this._webglAdapterName=void 0,this._adapterName(),this._pipeline=s(this._webglRenderer),this._webglListening||(this._webglListening=!0,this.display.canvas.addEventListener("webglcontextlost",this._onContextLost),this.display.canvas.addEventListener("webglcontextrestored",this._onContextRestored)),this._recoverWebGL=!1}}catch(a){this._pipelineInitError=a instanceof Error?a:new Error(String(a)),this._lastError=this._pipelineInitError,this._notifyError(this._pipelineInitError)}finally{this._events.emit("progress",{stage:"device",progress:1})}}_onContextLost=e=>{if(e.preventDefault(),this._disposed||this._webglLost)return;this._webglLost=!0,this._recoverWebGL=!0;let t,a;const r=new Promise((s,o)=>{t=s,a=o});r.catch(()=>{}),this._contextRestore={promise:r,resolve:t,reject:a};const n=new Error(`WebGL context lost: ${e.statusMessage||"context is unavailable"}`);this._invalidateDevice(n,!0),this._events.emit("devicelost",{reason:"webglcontextlost",recovering:!0})};_onContextRestored=()=>{if(this._disposed||!this._webglLost)return;this._webglLost=!1;const e=this._contextRestore;this._contextRestore=void 0,e?.resolve()};_watchDevice(e){e.lost.then(t=>{if(this._disposed||this._gpuDevice!==e)return;const a=this._ownsDeviceSelection,r=new Error(`WebGPU device lost (${t.reason}): ${t.message||"device is unavailable"}`);this._invalidateDevice(r,a),this._events.emit("devicelost",{reason:t.reason,recovering:a}),a||this._notifyError(r)})}_invalidateDevice(e,t){this._deviceLossError=e,this._deviceRevision++,this._lossController?.abort(e),this._lossController=void 0;for(const a of this._renders)a._deviceLost(t);this._pipeline?.dispose(),this._pipeline=void 0,this._webglRenderer?.dispose(),this._webglRenderer=void 0,this._gpuDevice=void 0,this._gpuAdapterInfo=void 0,this._info=void 0,this._initPromise=void 0,this._pipelineInitError=t?void 0:e,this._lastError=e,this._presented=void 0,this._shaderProgress="",this._uploadedRevision=-1,this._pendingMeshes="full",this._pendingLights=!0,this._pendingBackground=!0,this._sceneRevision++,this._customPrepared=new WeakMap;for(const a of[...this._denoisers]){const r=this._denoiserEntries.get(a);r&&(r.references=1),this._releaseDenoiser(a)}this._denoiserCache.clear(),this._checkMaterialGraphWaiters()}async setDevice(e){if(this._disposed)throw new Error("Engine is disposed.");if(this._ownsDeviceSelection)throw new Error("setDevice requires an engine constructed with device.");try{Cl(e)}catch(t){throw this._lastError=this._notifyError(t),t}this._gpuDevice===e&&!this._pipelineInitError||(this._invalidateDevice(new Error("WebGPU device replaced during converge."),!0),this._suppliedDevice=e)}_awaitDevice(e){const t=(this._lossController??=new AbortController).signal;return new Promise((a,r)=>{const n=()=>r(t.reason);t.addEventListener("abort",n,{once:!0}),e.then(a,r).finally(()=>t.removeEventListener("abort",n))})}get _deviceGeneration(){return this._deviceRevision}get _lostError(){return this._deviceLossError}_adapterName(){if(this._gpuAdapterInfo)return this._gpuAdapterInfo.description||this._gpuAdapterInfo.vendor||"WebGPU";if(this._webglAdapterName!==void 0)return this._webglAdapterName;const e=this._webglRenderer?.gl,t=e?.getExtension("WEBGL_debug_renderer_info");return e?this._webglAdapterName=t?String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)):"WebGL 2":this._gpuDevice?"WebGPU":""}_reportShaderProgress(){this._checkMaterialGraphWaiters();const e=this._pipeline?.getDiagnostics().shaderCompilation;if(!e)return;const t=`${e.status}/${e.completedPipelineCount}/${e.pipelineCount}`;t!==this._shaderProgress&&(this._shaderProgress=t,this._events.emit("progress",{stage:"shaders",progress:e.pipelineCount?e.completedPipelineCount/e.pipelineCount:1}))}getDiagnostics(){if(!this._pipeline&&!this._lastBvhBuild)return;const e=this._pipeline?.getDiagnostics(),t=e?.materialTextures??(this._pipeline?{requested:this._textureBinding,active:"atlas",fallbackReason:this._textureBinding==="auto"?"Bindless textures require a supported WebGPU device.":void 0,textureCount:e?.textureAtlas?.textureCount??0,estimatedBytes:e?.textureAtlas?.estimatedBytes??0,scale:e?.textureAtlas?.scale??1,metadataBytes:0,resourceTableCapacity:0,retiredBytes:0}:void 0);return{...e,materialTextures:t,bvh:{...e?.bvh,lastBuild:this._lastBvhBuild},backend:this.backend,adapterName:this._adapterName(),width:this.display.canvas.width,height:this.display.canvas.height,lastError:this.lastError?.message,webgpuFallbackReason:this._webgpuFallbackReason,presentedTarget:this._presented?.label,presentedComplete:this._presented?.presentationComplete??!1}}async readDepthSamples(e){if(As(e,1),!(!this._ready||!this._committedCamera||this._readingDepth)){this._readingDepth=!0;try{const t=sr(this._committedCamera);t.aspect??=this.display.canvas.width/this.display.canvas.height;const a=this._pipeline.readDepthSamples(t,e);this._surfaceQuery=a;const r=await a;return this._disposed?void 0:r}finally{this._readingDepth=!1,this._surfaceQuery=void 0}}}async _pick(e,t){for(As({x:e,y:t,size:0},1);this._surfaceQuery;)await this._surfaceQuery.catch(()=>{});if(!this._ready||!this._committedCamera)return;const a=this._sceneRevision,r=this._cameraRevision,n=sr(this._committedCamera);n.aspect??=this.display.canvas.width/this.display.canvas.height,this._readingDepth=!0;try{const s=this._pipeline.pickSurface?.(n,e,t);this._surfaceQuery=s;const o=await s;return this._ready&&a===this._sceneRevision&&r===this._cameraRevision?o:void 0}finally{this._readingDepth=!1,this._surfaceQuery=void 0}}dispose(){if(!this._disposed){this._disposed=!0,this._checkMaterialGraphWaiters(),this._bvhPreparationRevision++,this._bvhPreparationController?.abort(),this._lossController?.abort(new Error("Engine is disposed.")),this._lossController=void 0,this._contextRestore?.reject(new Error("Engine is disposed.")),this._contextRestore=void 0,this._webglListening&&(this.display.canvas.removeEventListener("webglcontextlost",this._onContextLost),this.display.canvas.removeEventListener("webglcontextrestored",this._onContextRestored));for(const e of[...this._renders])e.dispose();this._pipeline?.dispose(),this._pipeline=void 0,this._webglRenderer?.dispose(),this._bvhWorkerPool?.dispose();for(const e of[...this._denoisers]){const t=this._denoiserEntries.get(e);t&&(t.references=1),this._releaseDenoiser(e)}this._denoiserCache.clear(),this._weights.clear(),this._events.clear()}}get _initializationError(){return this._pipelineInitError}get _ready(){return!!this._pipeline&&this._uploadedRevision===this._sceneRevision&&!!this._committedScene&&!!this._committedCamera&&!this._disposed}get _temporalRevision(){return this._temporalGlobalRevision}get _temporalLightingRevision(){return this._temporalLightRevision}get _temporalScene(){return this._committedScene}get _temporalEmissions(){const e=new Map;for(const t of this._committedScene?.meshes??[])for(const a of t.materials){if(!t.visible||a.emissionLuminance<=0||e.has(a.aovId))continue;const r=a.emissionLuminance,[n,s,o]=a.emissionColor;e.set(a.aovId,[Math.max(0,n*r),Math.max(0,s*r),Math.max(0,o*r)])}return e}get _temporalMaterialRevisionVersionValue(){return this._temporalMaterialRevisionVersion}get _temporalMaterialRevisionEntries(){const e=new Map;for(const t of this._committedScene?.meshes??[])for(const a of t.materials)e.set(a.aovId,this._temporalMaterialRevisions.get(a.aovId)??0);return[...e].sort((t,a)=>t[0]-a[0])}get _inputs(){return{scene:this._sceneRevision,camera:this._cameraRevision,value:this._committedCamera}}_register(e){if(this._disposed)throw new Error("Engine is disposed.");this._renders.add(e)}_unregister(e){this._renders.delete(e)}_createTarget(){return this._pipeline?.createTarget(`render-${++this._targetCounter}`)}_releaseTarget(e){this._presented===e&&(this._presented=void 0),this._pipeline?.releaseTarget(e)}_readPresentedImage(){return this._presented?.readPresentation()}_isPresented(e){return!!e&&this._presented===e}_present(e){e.activate(),e.present(),this._presented=e}_notifyError(e){const t=e instanceof Error?e:new Error(typeof e?.message=="string"?e.message:String(e));return this._loggedErrorMessages.has(t.message)||(this._loggedErrorMessages.add(t.message),console.error(`Path tracing failed: ${t.message}`,t)),this._reportedErrors.has(t)||(this._reportedErrors.add(t),this._events.emit("error",t)),t}_getWeights(e,t){let a=this._weights.get(e);return a||(a=t(),this._weights.set(e,a),a.catch(()=>{this._weights.get(e)===a&&this._weights.delete(e)})),a}_retainDenoiser(e,t){let a=this._denoiserCache.get(e);if(!a?.value){const r=this._ownDenoiser(t()),n={key:e,references:0,value:r};this._denoiserCache.set(e,n),this._denoiserEntries.set(r,n),a=n}return a.references++,a.value}async _acquireDenoiser(e,t){let a=this._denoiserCache.get(e);if(!a){const r={key:e,references:0},n=this._deviceRevision;r.pending=t().then(s=>{if(n!==this._deviceRevision)throw this._disposeDenoiser(s),this._deviceLossError;return r.value=this._ownDenoiser(s),this._denoiserEntries.set(s,r),s}),this._denoiserCache.set(e,r),a=r}a.references++;try{return a.value??await a.pending}catch(r){throw a.references--,this._denoiserCache.get(e)===a&&this._denoiserCache.delete(e),r}}_ownDenoiser(e){if(this._disposed)throw this._disposeDenoiser(e),new Error("Engine is disposed.");return this._denoisers.add(e),e}_releaseDenoiser(e){const t=this._denoiserEntries.get(e);t&&--t.references>0||(t&&this._denoiserCache.get(t.key)===t&&this._denoiserCache.delete(t.key),this._denoiserEntries.delete(e),this._denoisers.delete(e)&&this._disposeDenoiser(e))}_disposeDenoiser(e){e.kind==="oidn"&&(e.denoiser.auxiliaryDenoisers?.albedo.dispose(),e.denoiser.auxiliaryDenoisers?.normal.dispose()),e.denoiser.dispose()}async _prepareCustomDenoiser(e,t,a){const r=this.device;if(!r)throw new Error("Custom denoising requires WebGPU.");const n=this._customPrepared.get(e);n?.device===r&&n.width===t&&n.height===a||(await e.prepare?.({device:r,width:t,height:a}),this._customPrepared.set(e,{device:r,width:t,height:a}))}async _withCustomDenoiseLease(e,t){const a={tail:Promise.resolve()};this._customDenoiseLeases.set(e,a),this._activeCustomDenoises++;try{return await t()}finally{this._customDenoiseLeases.delete(e);try{await a.tail}finally{this._activeCustomDenoises--}}}get _customDenoiseActive(){return this._activeCustomDenoises>0}_hasCustomDenoiseLease(e){return!!e&&this._customDenoiseLeases.has(e)}get _denoiseDeviceSignal(){return this._disposed?AbortSignal.abort(new Error("Engine is disposed.")):(this._lossController??=new AbortController).signal}_oidnBufferGuides(){const e=this._pipeline?.getOIDNBufferGuides?.();if(!e)throw new Error("OIDN requires a WebGPU engine.");return e}_enqueueDenoise(e,t,a){const r=a&&this._customDenoiseLeases.get(a);if(r){const s=r.tail.then(e);return r.tail=s.catch(()=>{}),s}const n=this._denoiseTail.then(async()=>{const s=this._gpuDevice,o=this._deviceRevision;let l;try{if(!t)return await e();const c=new Promise(u=>{const f=()=>setTimeout(()=>{console.warn("A cancelled denoiser did not settle; continuing without it."),u(void 0)},mb),d=e().finally(()=>{clearTimeout(h),t.removeEventListener("abort",p)});let h;const p=()=>{h=f()};t.aborted?p():t.addEventListener("abort",p,{once:!0}),l=d});return await Promise.race([l,c])}finally{s&&s===this._gpuDevice&&o===this._deviceRevision&&!this._disposed&&await this._awaitDevice(s.queue.onSubmittedWorkDone()).catch(()=>{})}});return this._denoiseTail=n.catch(()=>{}),n}}const _b=["model","weightsBaseUrl","weightsUrl","aux","hdr","hdrTransfer","auxiliaryModelUrls","engine","experimental","precision","priority","tiling","targetSubmitMs","dynamicTile","maxTileSize","signal"];function as(i){return typeof i=="string"&&i.length>0||i instanceof URL}function yb(i){if(i!==void 0&&i!=="responsive"&&i!=="throughput")throw new Error("Invalid OIDN priority.")}function bb(i){if(!(i===void 0||i==="auto"||i==="none"||i==="tiles")&&(!i||typeof i!="object"||!Number.isSafeInteger(i.tileSize)||i.tileSize<1||Object.keys(i).some(e=>e!=="tileSize")))throw new Error("Invalid OIDN tiling or tileSize.")}function xb(i){if(yb(i.priority),bb(i.tiling),i.targetSubmitMs!==void 0&&(!Number.isFinite(i.targetSubmitMs)||i.targetSubmitMs<=0))throw new Error("targetSubmitMs must be positive and finite.");if(i.experimental!==void 0){const e=i.experimental;if(!e||typeof e!="object"||Array.isArray(e)||Object.keys(e).some(t=>t!=="engine")||e.engine!==void 0&&!["auto","wgsl","webnn"].includes(e.engine))throw new Error("Invalid OIDN experimental engine.")}if(i.weightsUrl!==void 0){if(i.model!==void 0||i.weightsBaseUrl!==void 0)throw new Error("weightsUrl is mutually exclusive with model and weightsBaseUrl.")}else if(i.aux!==void 0||i.hdr!==void 0||i.hdrTransfer!==void 0)throw new Error("aux, hdr and hdrTransfer require weightsUrl.");for(const e of["weightsUrl","weightsBaseUrl"])if(i[e]!==void 0&&!as(i[e]))throw new Error(`${e} must be a nonempty string or URL.`);if(i.auxiliaryModelUrls!==void 0){const e=i.auxiliaryModelUrls;if(!e||!as(e.albedo)||!as(e.normal)||Object.keys(e).some(t=>!["albedo","normal"].includes(t)))throw new Error("auxiliaryModelUrls requires only albedo and normal URLs.")}for(const[e,t]of[["engine",["auto","wgsl","webnn"]],["precision",["auto","fp32","fp16"]],["hdrTransfer",["pu","log"]]])if(i[e]!==void 0&&!t.includes(i[e]))throw new Error(`Unknown OIDN ${e}.`);for(const e of["aux","hdr"])if(i[e]!==void 0&&typeof i[e]!="boolean")throw new Error(`${e} must be boolean.`);if(i.dynamicTile!==void 0&&typeof i.dynamicTile!="boolean"){if(!i.dynamicTile||typeof i.dynamicTile!="object")throw new Error("dynamicTile must be boolean or tile settings.");for(const[e,t]of Object.entries(i.dynamicTile))if(!["minTileSize","initialTileSize","targetTileTimeMs","adjustmentStep"].includes(e)||t!==void 0&&(typeof t!="number"||!Number.isFinite(t)||t<=0))throw new Error(`Invalid dynamicTile ${e}.`)}if(i.model!==void 0&&!["standard","small","cleanAuxLarge"].includes(i.model))throw new Error("Unknown OIDN model.");if(i.maxTileSize!==void 0&&(!Number.isInteger(i.maxTileSize)||i.maxTileSize<1))throw new Error("maxTileSize must be a positive integer.")}function Sb(i){const e={...i};return i.weightsBaseUrl!==void 0&&(e.weightsBaseUrl=String(i.weightsBaseUrl)),i.weightsUrl!==void 0&&(e.weightsUrl=String(i.weightsUrl)),i.auxiliaryModelUrls!==void 0&&(e.auxiliaryModelUrls=Object.freeze({albedo:String(i.auxiliaryModelUrls.albedo),normal:String(i.auxiliaryModelUrls.normal)})),typeof i.tiling=="object"&&(e.tiling=Object.freeze({...i.tiling})),i.experimental&&(e.experimental=Object.freeze({...i.experimental})),typeof i.dynamicTile=="object"&&(e.dynamicTile=Object.freeze({...i.dynamicTile})),Object.freeze(e)}function Mb(i){const e=typeof i.dynamicTile=="object"?i.dynamicTile:void 0;return{experimental:{engine:i.experimental?.engine??i.engine??"auto"},precision:i.precision??"auto",targetSubmitMs:i.targetSubmitMs??e?.targetTileTimeMs??16}}function $o({priority:i,tiling:e}){return i??(e===void 0?void 0:e==="none"?"throughput":"responsive")}function zx(i){return $o(i)??(i.model==="small"&&i.maxTileSize===void 0?"throughput":void 0)}function wb(i){return JSON.stringify({type:"oidn",...i.weightsUrl===void 0?{model:i.model??"standard",weightsBaseUrl:i.weightsBaseUrl?.toString()}:{weightsUrl:String(i.weightsUrl),aux:i.aux??!0,hdr:i.hdr??!0,hdrTransfer:i.hdrTransfer??"pu"},auxiliaryModelUrls:i.auxiliaryModelUrls&&{albedo:String(i.auxiliaryModelUrls.albedo),normal:String(i.auxiliaryModelUrls.normal)},...Mb(i),priority:$o(i)})}let Ab;function Eb(i,e,t){return i._acquireDenoiser(e,async()=>{const{loadOIDNNetwork:a}=await(Ab??=Bt(()=>import("./oidnNetwork-BfDGKFXI.js"),__vite__mapDeps([11,12,1,4]),import.meta.url));return{kind:"oidn",denoiser:await a(i,t),sceneLinear:t.hdr!==!1,aux:t.aux,priority:$o(t)}})}function Ns(i){if(typeof requestAnimationFrame=="function"){const t=requestAnimationFrame(i);return()=>cancelAnimationFrame(t)}const e=setTimeout(()=>i(performance.now()),16);return()=>clearTimeout(e)}function qc(i){if(!i||typeof i!="object"||i.type!=="jnlm"&&i.type!=="oidn"&&i.type!=="custom")throw new Error("Denoiser type must be jnlm, oidn or custom.");const e=i.type==="jnlm"?["type","schedule",...Object.keys(Gr)]:i.type==="custom"?["type","schedule","denoiser","aovs"]:["type","schedule",..._b];for(const t of Object.keys(i))if(!e.includes(t))throw new Error(`Denoiser field ${t} does not belong to ${i.type}.`);if(i.schedule!==void 0&&!["converged","progressive","every-sample"].includes(i.schedule))throw new Error("Unknown denoise schedule.");if(i.type==="jnlm")ou(i);else if(i.type==="custom"){if(_t(i.aovs??[]),!i.denoiser||typeof i.denoiser!="object"||typeof i.denoiser.denoise!="function"||i.denoiser.prepare!==void 0&&typeof i.denoiser.prepare!="function")throw new Error("Custom denoiser must implement denoise and optional prepare.")}else xb(i)}function Cb(i){return i.type==="custom"?Object.freeze({...i,aovs:Object.freeze([...i.aovs??[]])}):i.type!=="oidn"?Object.freeze({...i}):Sb(i)}function rs(i){return i.type==="custom"?i.denoiser:i.type==="jnlm"?JSON.stringify({type:"jnlm",...Object.fromEntries(Object.entries(Gr).map(([e,t])=>[e,i[e]??t]))}):wb(i)}class Hi{aovs=[];aovResolution="render";_warnedAovResolution=!1;aovSamples=16;maxSamples=2048;bounces=3;clamping=0;samplingPattern="sobol";radianceCache=!1;caustics;directLightCandidates=4;bevel=!0;bevelSamples=8;dispersionWavelengths=3;alphaBlendStrategy="stochastic";transmissiveOutputAlphaMin=1;timeBudgetMs=21;maxTiles=1/0;batchSamples=!1;get allowMultipleSamplesPerFrame(){return this.batchSamples}set allowMultipleSamplesPerFrame(e){this.batchSamples=e}adaptiveResolution=!1;_resolutionScale=1;get resolutionScale(){return this._resolutionScale}set resolutionScale(e){if(this._fixed)throw new Error("Fixed-size renders cannot use resolutionScale.");if(!Number.isFinite(e)||e<=0)throw new Error("resolutionScale must be positive.");e!==this._resolutionScale&&this._cancelAdaptiveFrames(),this._resolutionScale=e}_fallback=null;get fallback(){return this._fallback}set fallback(e){if(e&&(e._engine!==this._engine||e===this||e.fallback))throw new Error("Fallback must be a render on the same engine with no fallback.");if(e&&this._dependents.size)throw new Error("Fallback renders cannot have their own fallback.");this._fallback?._dependents.delete(this),this._fallback=e,e?._dependents.add(this)}_dependents=new Set;_denoiserOptions=null;get denoiser(){return this._denoiserOptions}setDenoiser(e){e!==null&&qc(e);const t=e?Cb(e):null,a=this._denoiserOptions;return a===null&&t===null?this._denoiserReady:t&&a&&rs(t)===rs(a)&&(t.type!=="custom"||a.type==="custom"&&_t(t.aovs??[])===_t(a.aovs??[]))&&t.schedule===a.schedule&&(t.type!=="oidn"||a.type==="oidn"&&t.signal===a.signal)?this._denoiserReady:(this._denoiserOptions=t,this._refreshDenoiser()??this._denoiserReady)}_denoiserReady=Promise.resolve();_fixed;get region(){return this._region}_region;_regionReplay=!1;_raster;_target;_status="preparing";_disposed=!1;_busy=!1;_refineOptions;_refillController;_offlineCamera=!1;_input={scene:-1,camera:-1,settings:""};_adaptiveScale=1;_lastScale=1;_frameTime=0;_sampleStart;_frameStart;_sampleScale=1;_frameScale=1;_adaptiveFrames=new Set;_adaptiveFastFrames=0;_events=new ro;get engine(){return this._engine}get denoising(){return!!this._denoisePending}on(e,t){return this._events.on(e,t)}_filter;_filterKey="";_warnedWebGPUFilter=!1;_denoiseController;_filterRevision=0;_filterPending;_temporalAovs;_temporalReflections=!1;_temporalAA=!1;_lastPreviewJitter;_temporalReflectedGuides=!1;_lastConvergeCamera;_lastSequenceOffset;_lastSampleTiles;_temporalFrameSequence=0;_denoiseRevision=0;_denoisePending;_denoisedSamples=0;_lastDenoiseTime=0;_warnedDenoisedReadback=!1;_engine;constructor(e,t={}){if(this._engine=e,t.denoiser!=null&&qc(t.denoiser),"width"in t||"height"in t){if("resolutionScale"in t||!Number.isInteger(t.width)||!Number.isInteger(t.height)||t.width<1||t.height<1)throw new Error("Provide positive integer width and height, or resolutionScale, exclusively.");this._fixed={width:t.width,height:t.height}}const{width:a,height:r,resolutionScale:n,region:s,fallback:o,denoiser:l,radianceCache:c,allowMultipleSamplesPerFrame:u,...f}=t;if(s!==void 0){if(!this._fixed)throw new Error("region requires fixed width and height.");this._region=og(s,this._fixed)}Object.assign(this,f),c!==void 0&&(this.radianceCache=c),f.batchSamples===void 0&&u!==void 0&&(this.batchSamples=u),n!==void 0&&(this.resolutionScale=n),this._adaptiveScale=this._resolutionScale,this._lastScale=this._resolutionScale,this._validate(),this.fallback=o??null,e._register(this),l&&this.setDenoiser(l).catch(d=>this._engine._notifyError(d))}get width(){return this._region?.width??this._fixed?.width??(this._target?.getMemory().width||this._size().width)}get height(){return this._region?.height??this._fixed?.height??(this._target?.getMemory().height||this._size().height)}get samples(){return this._current?this._target?.getTotalSamplesRendered()??0:0}get converged(){return this.samples>=this.maxSamples}get status(){return!this._current&&this._status!=="error"?this._engine._ready?"converging":"preparing":this._status}get _current(){const e=this._engine._inputs;return e.scene===this._input.scene&&e.camera===this._input.camera&&!this._disposed}get _complete(){return this._current&&!!this._target?.presentationComplete&&!this._target.isFirstFrame()&&this.samples>0}get _presentable(){return this._complete&&(!this._denoisePending||this._denoisedSamples>0||this._schedule()==="converged"&&this.maxSamples>1)}get _denoisedSampleCount(){return this._current?this._denoisedSamples:0}get _exportCrop(){return this._regionCrop??this._fixed}get _regionCrop(){if(this._raster)return this._engine.backend==="webgl"?this._region:this._raster.crop}get _output(){if(this._disposed)throw new Error("Render is disposed.");return this._target}async _readOfflineGeometry(){if(this._region)throw new Error("Offline geometry is not supported for render regions.");const e=this._target,t=this._engine._inputs.value;if(!e?.readOfflineGeometry||!t||!this._current||!this._fixed)throw new Error("Offline geometry requires a current fixed-size WebGPU render.");const{width:a,height:r}=e.getMemory(),{width:n,height:s}=this._fixed,o=t.getProjectionMatrix(t.aspect??n/s),l=t.position,c=t.projection==="orthographic"?[-t.transform[8],-t.transform[9],-t.transform[10]]:void 0,u=await e.readOfflineGeometry();return{words:new Uint32Array(u),values:new Float32Array(u),stride:a,rows:r,left:a-n>>1,top:r-s>>1,eye:l,direction:c,focalLength:s*o[5]*.5,apertureRadius:Us(t)}}_temporalCaptureSize(){const{width:e,height:t}=this._size(),a=r=>Math.ceil(r/Oa)*Oa;return{width:a(e),height:a(t)}}async _captureTemporal(e,t=this._temporalFrameSequence,a=!1){if(this._disposed)throw new Error("Render is disposed.");if(this._busy||!this._lastConvergeCamera||t!==this._temporalFrameSequence)throw new Error("Temporal push requires a completed converge call for the current accumulation.");if(!this.converged||!this._target?.captureTemporalInput)throw new Error("Temporal push requires a converged WebGPU render.");this._target.activate(),this._engine.display._configure(this),a||this._target.drawPostProcess(),await this._target.captureTemporalInput(this._temporalAovs??[],e,a)}_composeExternalDenoiseInput(e,t=!1){if(!this._target?.composeExternalDenoiseInput)throw new Error("External HDR composition requires WebGPU.");return this._target.activate(),this._engine.display._configure(this),this._target.composeExternalDenoiseInput(e,t)}_composeExternalHDRDenoisedOutput(e,t,a,r=!1){if(!this._target?.composeExternalHDRDenoisedOutput)throw new Error("External HDR composition requires WebGPU.");this._target.composeExternalHDRDenoisedOutput(e,t,a,r)}_setExternalDenoisedOutput(e,t,a,r,n=!1,s=!1){if(!this._target?.setExternalDenoisedOutput)throw new Error("External denoised output requires WebGPU.");this._target.setExternalDenoisedOutput(e,t,a,r,n,s)}_attachTemporal(e,t=!1,a=!1,r=!1){if(this._temporalAovs)throw new Error("This render is already attached to a temporal denoiser.");const n=this._temporalAovs=Object.freeze([...e]);return this._temporalReflections=t,this._temporalAA=r,this._temporalReflectedGuides=a,this.restart(),()=>{this._temporalAovs===n&&(this._temporalAovs=void 0,this._temporalReflections=this._temporalAA=this._temporalReflectedGuides=!1,this._disposed||this.restart())}}_createTemporalReplay(){const e=new Hi(this._engine,{...this._fixed??{width:this.width,height:this.height},region:this._region,maxSamples:1});return e._regionReplay=!0,e}_compileSampling(){const e=this._engine._inputs.value,t=e&&this._engine._ready&&!this._busy&&!this._disposed&&this._synchronize(this.maxSamples,!0);return!e||!t?"unavailable":t.prepareTrace?.(this._targetCamera(e))?"compiling":"ready"}get _temporalMetadata(){const e=this._target?.getMemory(),t=this._current&&!this._busy?this._lastConvergeCamera:void 0,a=t&&this._targetCamera(t),r=this._raster,n=r&&(r.width!==r.fullWidth||r.height!==r.fullHeight),s=a&&n?vf(a,r):void 0,{width:o,height:l}=this._size();return{camera:t,targetCamera:a,projection:s,jitter:this._lastPreviewJitter,aspect:o/l,captureWidth:e?.width,captureHeight:e?.height,sampleSequenceOffset:this._lastSequenceOffset,samples:this.samples,sampleTiles:this._lastSampleTiles,frameSequence:this._temporalFrameSequence,scene:this._engine.scene,cameraSource:this._engine.camera,sceneRevision:this._engine._temporalRevision,lightingRevision:this._engine._temporalLightingRevision}}get gpuSampleTimeMs(){return this._gpuSampleTimeMs}get _gpuSampleTimeMs(){return!this._busy&&this._current?this._target?.getRealtimeSampleTime?.():void 0}get gpuTileTimeMs(){return!this._busy&&this._current?this._target?.getRealtimeTileTime?.():void 0}whenReadyToRefine(){return this._whenReadyToRefine()}_whenReadyToRefine(){if(this._disposed)throw new Error("Render is disposed.");return this._busy?Promise.resolve(!1):this._target?.whenTraceAvailable?.()??Promise.resolve(!1)}get aovSamplesRendered(){return this._current?this._target?.getAovSamples?.()??0:0}_completeFor(e){const t=Kt(e);return t&&this.aovs.includes(t)&&this._target?.aovReady?this._current&&this._target.aovReady(t):this._complete}_restartAovs(){this._target?.activate(),this._target?.restartAovs?.(),this._status="converging"}_refineAov(e){if(this._engine._initializationError)throw this._engine._initializationError;if(!this.aovs.includes(e))throw new Error(`AOV ${e} is not enabled`);if(!this._engine._ready){const s=this._engine._deviceGeneration;return this._engine.init().catch(o=>{this._disposed||s!==this._engine._deviceGeneration||(this._status="error",this._engine._notifyError(o))}),this._status="preparing"}const t=performance.now(),a=this._synchronize();if(!a)return this._status="preparing";const r=a.getAovSamples?.()??0,n=Hu(e)?1:Math.min(this.maxSamples,this.aovSamples,this.aovResolution==="display"&&this._engine.backend==="webgpu"?or:1/0);return a.refineAovs?.(this._targetCamera(this._engine._inputs.value),Math.min(n,(a.getAovSamples?.()??0)+1))?((a.getAovSamples?.()??0)>r&&(this._frameTime=Math.max(.001,performance.now()-t),this._frameStart=t,this._frameScale=this._adaptiveScale,this._adaptResolution(!0)),this._status=(a.getAovSamples?.()??0)>=n?"finished":"converging"):this._status="compiling"}_validate(){if(_t(this.aovs),this.aovResolution!=="render"&&this.aovResolution!=="display")throw new Error("Unknown aovResolution.");if(this._region&&(this.caustics?.photonMapping||this.caustics?.lightTracing))throw new Error("region cannot be combined with caustic estimators.");if(this.aovResolution==="display"&&this._fixed)throw new Error("aovResolution display requires a scale-based render.");if(this.aovResolution==="display"&&this._denoiserOptions?.type==="custom"&&this._denoiserOptions.aovs?.length)throw new Error("Custom denoiser AOV inputs require aovResolution render.");if(!Number.isInteger(this.aovSamples)||this.aovSamples<1)throw new Error("aovSamples must be a positive integer.");const e=this.radianceCache;if(typeof e!="boolean"&&(!e||typeof e!="object"||Array.isArray(e)||e.shareAcrossRenders!==void 0&&typeof e.shareAcrossRenders!="boolean"))throw new TypeError("radianceCache must be a boolean or an options object with optional boolean shareAcrossRenders.");if(typeof e=="object"){const a=e.maxCachedSamples;if(a!==void 0&&(!Number.isInteger(a)||a<1||a>lc))throw new RangeError(`radianceCache.maxCachedSamples must be an integer from 1 to ${lc}.`)}if(!Number.isFinite(this.maxSamples)||this.maxSamples<1)throw new Error("maxSamples must be positive.");if(this.dispersionWavelengths!==1&&this.dispersionWavelengths!==3)throw new Error("dispersionWavelengths must be 1 or 3.");const t=this.adaptiveResolution;if(t&&(this._fixed||!Number.isFinite(t.targetFrameMs)||t.targetFrameMs<=0||!Number.isFinite(t.minScale)||t.minScale<=0||t.minScale>this._resolutionScale))throw new Error("adaptiveResolution requires a scale-based render with positive targetFrameMs and minScale <= resolutionScale.")}_size(){if(this._region&&this._fixed){const t=this._denoiserOptions;let a=0;if(this._temporalAovs||this._regionReplay||t?.type==="oidn"||t?.type==="custom")a=128;else if(t?.type==="jnlm"){const{searchRadius:r,patchRadius:n,iterations:s}={...Gr,...t};a=1+(2**s-1)*(r+n)}return lg(this._fixed,this._region,a,this._engine.backend??"webgl")}if(this._fixed)return this._fixed;const e=this.adaptiveResolution?Math.min(this._adaptiveScale,this._resolutionScale):this._resolutionScale;return{width:Math.max(1,Math.round(this._engine.display.canvas.width*e)),height:Math.max(1,Math.round(this._engine.display.canvas.height*e))}}_targetCamera(e){const t=this._raster?{width:this._raster.fullWidth,height:this._raster.fullHeight}:this._target?.getMemory(),a=this._fixed;if(!t||!a||t.width===a.width&&t.height===a.height)return e;const r=t.width/a.width,n=t.height/a.height,s=e.clone();if(s.transform=e.transform,e.projection==="perspective")s.fov=Math.atan(Math.tan(e.fov*Math.PI/360)*n)*360/Math.PI,s.aspect=(e.aspect??a.width/a.height)*r/n,s.sensorHeight=e.sensorHeight*n;else{const o=(e.left+e.right)/2,l=(e.bottom+e.top)/2;s.left=o+(e.left-o)*r,s.right=o+(e.right-o)*r,s.bottom=l+(e.bottom-l)*n,s.top=l+(e.top-l)*n}return s}_cropOutput(e){const t=this._exportCrop;if(!t||!e.width||e.width===t.width&&e.height===t.height)return e;const{width:a,height:r}=t,n=new e.data.constructor(a*r*4),s=this._regionCrop,o=s?.x??Math.floor((e.width-a)/2),l=s?.y??Math.floor((e.height-r)/2);for(let c=0;c<r;c++){const u=((c+l)*e.width+o)*4;n.set(e.data.subarray(u,u+a*4),c*a*4)}return{width:a,height:r,data:n}}_settings(e=this.maxSamples){const t=i0(this,e);return this._engine.backend==="webgl"&&(t.radianceCache=!1),this.aovResolution==="display"&&this._engine.backend==="webgl"&&(t.aovResolution="render",this._warnedAovResolution||(this._warnedAovResolution=!0,console.warn("Display-resolution AOVs require WebGPU; using render resolution."))),t.batchSamples=this._refineOptions?.batchSamples??t.batchSamples,t.aovs=[...new Set([...this.aovs,...this._denoiserOptions?.type==="custom"?this._denoiserOptions.aovs??[]:[],...this._temporalAovs??[]])],t.reflectedMetalGuides=this._reflectedMetalGuides(),t}_reflectedMetalGuides(){return this._engine.backend!=="webgpu"?!1:this._temporalAovs?this._temporalReflectedGuides:this._denoiserOptions?.type==="oidn"}_synchronize(e=this.maxSamples,t=!1){this._validate(),this._lastScale!==this._resolutionScale&&(this._adaptiveScale=this._resolutionScale,this._lastScale=this._resolutionScale);const a=this._target??=this._engine._createTarget();if(!a)return;const r=this._settings(e),n=this._size(),s="fullWidth"in n?n:void 0,o=a0(r,n)+(s?`:${s.x}:${s.y}`:"")+(r.reflectedMetalGuides?":reflected-guides":""),l=this._engine._inputs;return a.setTemporalReflections?.(this._temporalReflections),a.configure(r),a.activate(),a.setRealtimeBatchBudget?.(this._refineOptions?.targetBatchTimeMs??1/0),a.setRealtimeDeferPostProcess?.(!!this._refineOptions?.deferResolve),(!t&&this._offlineCamera||l.scene!==this._input.scene||l.camera!==this._input.camera||o!==this._input.settings)&&(t||(this._offlineCamera=!1),this._lastConvergeCamera=void 0,this._cancelDenoise(),a.restartSamples(),this._sampleStart=this._frameStart=void 0,this._frameTime=0,s?a.setSize(n.width,n.height,s):a.setSize(n.width,n.height),this._raster=s,this._input={scene:l.scene,camera:l.camera,settings:o}),a.setOnSampleRendered((c,u,f)=>{this._frameTime=Math.max(f,this._sampleStart===void 0?0:performance.now()-this._sampleStart),this._frameStart=this._sampleStart,this._frameScale=this._sampleScale,this._sampleStart=void 0,this._events.emit("sample",{samples:c,isFirstFrame:u,frameTimeMs:f})}),a}_trace(e,t){this._lastConvergeCamera=void 0,this._sampleStart===void 0&&(this._sampleStart=performance.now(),this._sampleScale=this._adaptiveScale);const a=e.trace(this._targetCamera(this._engine._inputs.value),t);return a&&(this._sampleStart=void 0),a}_adaptResolution(e=!1){if(!this._busy&&this.adaptiveResolution&&this._frameTime>0&&(e?this.aovSamplesRendered>0:this.samples>0)){const{targetFrameMs:t,minScale:a}=this.adaptiveResolution,r=this._frameStart,n=this._frameTime,s=this._frameScale,o=this._resolutionScale,{width:l,height:c}=this._engine.display.canvas;this._frameTime=0;const u=Ns(()=>{this._adaptiveFrames.delete(u);const f=this.adaptiveResolution,d=this._engine.display.canvas;if(this._disposed||this._busy||!f||f.targetFrameMs!==t||f.minScale!==a||this._resolutionScale!==o||d.width!==l||d.height!==c)return;const h=Math.max(n,r===void 0?0:performance.now()-r),p=_y(s,h,t,o,this._adaptiveScale,a);if(p>this._adaptiveScale){if(++this._adaptiveFastFrames<4)return;this._adaptiveScale=Math.min(p,this._adaptiveScale*1.25)}else this._adaptiveScale=p;this._adaptiveFastFrames=0});this._adaptiveFrames.add(u)}}_cancelAdaptiveFrames(){for(const e of this._adaptiveFrames)e();this._adaptiveFrames.clear(),this._adaptiveFastFrames=0}refine(e,t){if(this._busy)throw new Error("Cannot refine a render while converge is running.");if(this._disposed)throw new Error("Render is disposed.");this._engine._setRenderError();const a=this._refineOptions;this._refineOptions=t;try{if(t?.targetBatchTimeMs!==void 0&&(!Number.isFinite(t.targetBatchTimeMs)||t.targetBatchTimeMs<=0))throw new RangeError("targetBatchTimeMs must be positive and finite.");return e===void 0?this._refine():this._refineAov(e)}catch(r){return this._engine._setRenderError(this._engine._notifyError(r)),this._status="error"}finally{this._refineOptions=a,this._engine._reportShaderProgress()}}refineUntil(e,t){return this._refineToDeadline(e,t?.signal)}_refineToDeadline(e,t,a,r){this._refillController?.abort();const n=this._refillController=new AbortController;try{this.refine(void 0,a)}catch(l){throw n.abort(),this._refillController===n&&(this._refillController=void 0),l}const s=this._engine.device,o=(l=!1)=>!n.signal.aborted&&!t?.aborted&&!this._disposed&&!this._busy&&s!==void 0&&s===this._engine.device&&(typeof document>"u"||!document.hidden)&&performance.now()<e&&this.batchSamples&&this.status==="converging"&&!this.denoising&&this.samples>0&&this.gpuTileTimeMs!==void 0&&this.gpuTileTimeMs<=this.timeBudgetMs&&this._engine.display.channel==="final"&&(!l||this._engine._isPresented(this._target));return o()?(async()=>{let l;const c=()=>n.abort(),u=()=>{document.hidden&&c()};let f;const d=new Promise(h=>{f=()=>h(!1)});n.signal.addEventListener("abort",f,{once:!0}),t?.addEventListener("abort",c,{once:!0}),typeof document<"u"&&document.addEventListener("visibilitychange",u),Number.isFinite(e)&&(l=setTimeout(c,Math.min(2147483647,Math.max(0,e-performance.now()))));try{for(;o()&&!(!await Promise.race([this._whenReadyToRefine(),d])||(r?.(),!o(!0)));)this.refine(void 0,{targetBatchTimeMs:4,deferResolve:!0})}catch(h){!n.signal.aborted&&!this._disposed&&(this._engine._setRenderError(this._engine._notifyError(h)),this._status="error")}finally{l!==void 0&&clearTimeout(l),t?.removeEventListener("abort",c),n.signal.removeEventListener("abort",f),typeof document<"u"&&document.removeEventListener("visibilitychange",u),this._refillController===n&&(this._refillController=void 0)}})():(this._refillController===n&&(this._refillController=void 0),Promise.resolve())}get _refilling(){return!!this._refillController&&!this._refillController.signal.aborted}_refineUntil(e,t,a,r){return this._refineToDeadline(e,t,a,r)}_refine(){if(this._engine._initializationError)throw this._engine._initializationError;if(this._reloadDenoiser(),!this._engine._ready){const r=this._engine._deviceGeneration;return this._engine.init().catch(n=>{this._disposed||r!==this._engine._deviceGeneration||(this._status="error",this._engine._notifyError(n))}),this._status="preparing"}const e=this._synchronize();if(!e)return this._status="preparing";if(this._fallback&&this.samples===0&&!e.canCompleteSampleWithin(this.timeBudgetMs)&&!this._fallback._complete&&this._fallback._refineOne(),e.activate(),this._denoisePending)return this._status=this.converged?"denoising":"converging";e.setPreserveDenoisedOutput?.(!!this._filter&&this._schedule()!=="converged");const t=this._nextSampleTarget(),a=this.samples<t;return a&&this._trace(e,t)?this._status="compiling":(!a||this.converged)&&e.refineAovs&&!e.refineAovs(this._targetCamera(this._engine._inputs.value))?this._status="compiling":(this._maybeDenoise(!1,t),this._denoisePending?this._status=this.converged?"denoising":"converging":this._filterPending&&this.converged?this._status="preparing":(this._adaptResolution(),this._status=this.converged?"finished":"converging"))}_refineOne(){if(this._busy||this._disposed||!this._engine._ready)return;this._reloadDenoiser();const e=this._synchronize();e&&(e.activate(),this.samples<1&&(this._status=this._trace(e,1)?"compiling":"converging"),this._maybeDenoise(),this._denoisePending||this._adaptResolution())}_schedule(){return this._denoiserOptions?.schedule??"converged"}_nextSampleTarget(){if(!this._filter)return this.maxSamples;if(this._schedule()==="every-sample")return Math.min(this.maxSamples,this.samples+1);if(this._schedule()==="converged")return this.maxSamples;if(this._denoisedSamples===0)return 1;const e=performance.now()-this._lastDenoiseTime;return e>=1e4?Math.min(this.maxSamples,this.samples+1):e<500?this.maxSamples:Math.min(this.maxSamples,Math.max(4,this._denoisedSamples*2))}_reloadDenoiser(){this._refreshDenoiser()?.catch(e=>this._engine._notifyError(e))}_refreshDenoiser(){if(this._disposed)return;const e=this._denoiserOptions,t=e?rs(e):"";if(t===this._filterKey)return;this._filterKey=t;const a=++this._filterRevision;if(this._cancelDenoise(),this._filter&&this._filter.kind!=="custom"&&this._engine._releaseDenoiser(this._filter),this._target?.invalidateDenoisedOutput(),this._filter=void 0,this._filterPending=void 0,!e)return this._denoiserReady=Promise.resolve();if(e.type==="jnlm")return this._filter=this._engine._retainDenoiser(`jnlm:${t}`,()=>({kind:"jnlm",denoiser:ou(e)})),this._denoiserReady=Promise.resolve();const r=(async()=>{if(await this._engine.init(),this._engine.backend!=="webgpu"){a===this._filterRevision&&!this._warnedWebGPUFilter&&(this._warnedWebGPUFilter=!0,console.warn("This denoiser requires WebGPU; denoising is disabled for this render."));return}if(a!==this._filterRevision||this._disposed)return;if(e.type==="custom"){this._filter={kind:"custom",denoiser:e.denoiser,aovs:e.aovs};return}const n=await Eb(this._engine,t,e);if(a!==this._filterRevision||this._disposed){this._engine._releaseDenoiser(n);return}this._filter=n,this._warmDenoiser()})();return this._filterPending=r,this._denoiserReady=r.catch(n=>{if(a===this._filterRevision&&!this._disposed)throw n}).finally(()=>{this._filterPending===r&&(this._filterPending=void 0)})}_warmDenoiser(){const e=this._filter,t=this._filterRevision;if(!e||e.kind!=="oidn")return;const a=e.denoiser,r=[a,a.auxiliaryDenoisers?.albedo,a.auxiliaryDenoisers?.normal],n=this.width,s=this.height;this._engine._enqueueDenoise(async()=>{if(t!==this._filterRevision||e!==this._filter||this._disposed)return;const l=Rh(this._schedule(),e.priority);await Promise.all(r.map(c=>c?.prepareForImage(n,s,l)))}).catch(l=>{t===this._filterRevision&&e===this._filter&&!this._disposed&&this._engine._notifyError(l)})}_cancelDenoise(){this._denoiseController?.abort(),this._denoiseController=void 0,this._denoiseRevision++,this._target?.cancelDenoise?.(),this._denoisePending=void 0,this._denoisedSamples=0}_inputsChanged(e=!1){this._refillController?.abort(),this._cancelDenoise(),e&&this._target?.invalidateTiming?.()}_deviceLost(e){this._refillController?.abort(),this._cancelAdaptiveFrames(),this._cancelDenoise(),this._filterRevision++,this._filter=void 0,this._filterPending=void 0,this._filterKey="",this._target=void 0,this._input={scene:-1,camera:-1,settings:""},this._status=e?"preparing":"error"}_displayChanged(){this._refillController?.abort(),this._cancelDenoise(),this._target?.invalidateDenoisedOutput()}_maybeDenoise(e=!1,t=this._nextSampleTarget()){const a=this._target,r=this._filter;if(!a||!r||this._denoisePending||this.samples<1||this._denoisedSamples===this.samples||!e&&this._schedule()==="converged"&&!this.converged||!e&&this._schedule()==="progressive"&&this.samples<t)return;this._engine.display._configure(this),a.activate(),a.drawPostProcess();const n=++this._denoiseRevision,s=this.samples,o=this._frameStart,l=this._denoiseController=new AbortController,c=this._engine,u=r.kind==="custom"?{...r,denoiser:{denoise:(d,h)=>c._withCustomDenoiseLease(h.signal,()=>r.denoiser.denoise(d,h))}}:r,f=c._enqueueDenoise(async()=>{if(n!==this._denoiseRevision||this._disposed||(a.activate(),this._engine.display._configure(this),n!==this._denoiseRevision||this._disposed)||(a.drawPostProcess(),r.kind==="custom"&&(await this._engine._prepareCustomDenoiser(r.denoiser,this.width,this.height),l.signal.aborted||n!==this._denoiseRevision||this._disposed)))return;const d=await a.performDenoise?.(u,void 0,this._schedule(),l.signal);n!==this._denoiseRevision||this._disposed||d&&(a.activate(),a.drawPostProcess(),this._denoisedSamples=s,this._lastDenoiseTime=performance.now(),o!==void 0&&(this._frameTime=Math.max(this._frameTime,this._lastDenoiseTime-o)))},l.signal);this._denoisePending=f,f.catch(d=>{n===this._denoiseRevision&&!this._disposed&&this._engine._notifyError(d)}).finally(()=>{this._denoisePending===f&&(this._denoiseController=void 0,this._denoisePending=void 0,this._status=this.converged?"finished":"converging",this._adaptResolution())})}async readPixels(e="hdr"){if(this._disposed)throw new Error("Render is disposed.");const t=this._target;if($a.includes(e)){const a=e;if(_t(this.aovs),!this.aovs.includes(a))throw new Error(`AOV ${a} is not enabled`);if(!t?.readAov)throw new Error("AOV output is not ready");return t.activate(),this._cropOutput(await t.readAov(a))}return!t||this.samples===0?{width:0,height:0,data:new Float32Array(0)}:(e==="denoised"&&this._denoisedSamples===0&&(this._warnedDenoisedReadback||(this._warnedDenoisedReadback=!0,console.warn("Denoised output is not ready; reading HDR samples instead.")),e="hdr"),t.activate(),this._cropOutput(await t.readOutput(e)))}getAovTexture(e){if(!(this._engine.backend!=="webgpu"||!this._current||!this.aovs.includes(e)||!this.aovSamplesRendered))return this._target?.getAovTexture?.(e)}getOutputTexture(e){if(!(this._engine.backend!=="webgpu"||(e==="hdr"?!this._complete:!this._current||!this._target?.presentationComplete||!this._complete&&!this._target.getAovSamples?.())))return this._target?.getOutputTexture?.(e)}restart(){if(this._disposed)throw new Error("Render is disposed.");this._lastConvergeCamera=void 0,this._lastSampleTiles=void 0,this._refillController?.abort(),this._cancelDenoise(),this._cancelAdaptiveFrames(),this._sampleStart=this._frameStart=void 0,this._frameTime=0,this._target?.restartSamples(),this._status="converging"}dispose(){if(!this._disposed){this._refillController?.abort(),this._disposed=!0,this._events.clear(),this._filterRevision++,this._cancelDenoise(),this._cancelAdaptiveFrames(),this._target&&this._engine._releaseTarget(this._target),this._filter&&this._filter.kind!=="custom"&&this._engine._releaseDenoiser(this._filter),this._target=void 0,this._filter=void 0,this._engine._unregister(this),this._fallback?._dependents.delete(this);for(const e of this._dependents)e._fallback=null;this._dependents.clear()}}async converge(e){return this._converge(e)}async _convergeWithSampleTiles(e,t){return this._converge(e,{...t,targets:t.targets.slice()})}async _submitTemporalSamples(e,t){if(this._engine.backend!=="webgpu"||!this._temporalAovs||this._denoiserOptions)throw new Error("Temporal sample submission requires an attached WebGPU render without a spatial filter.");return this._converge({samples:e,sampleSequenceOffset:t},void 0,!1)}async _converge(e,t,a=!0){if(this._busy)throw new Error("Converge is already running on this render.");if(this._region&&(e.adaptiveSampling||t))throw new Error("region cannot be combined with offline adaptive sampling.");if(this._disposed)throw new Error("Render is disposed.");const r=this._engine._inputs,n=this._engine._deviceGeneration;if(!r.value)throw new Error("Commit engine.scene and engine.camera with engine.update() before converge.");const s=sr(e.camera??r.value),o=Math.max(1,Math.round(e.samples));if(!Number.isFinite(o))throw new Error("samples must be finite and positive.");const l=Math.max(1,Math.round(e.samplesPerBatch??8)),c=Math.max(0,Math.round(e.sampleSequenceOffset??0)),u=Math.max(1,e.timeoutMs??6e5),f=()=>{if(this._disposed)throw new Error("Render is disposed.");if(this._engine._deviceGeneration!==n)throw this._engine._lostError;if(e.signal?.aborted)throw e.signal.reason??new DOMException("Convergence aborted","AbortError");const v=this._engine._inputs;if(v.scene!==r.scene||v.camera!==r.camera)throw new Error("Engine inputs changed during converge.")};this._refillController?.abort(),this._busy=!0,this._lastConvergeCamera=void 0,this._lastSampleTiles=void 0;const d=()=>this._cancelDenoise();e.signal?.addEventListener("abort",d,{once:!0});let h;const p=performance.now();try{for(await this._engine._awaitDevice(this._engine.init()),f();!this._engine._ready;){if(f(),performance.now()-p>u)throw new Error("Timed out preparing convergence.");await new Promise(g=>setTimeout(g,0))}if(h=this._synchronize(o,!0),this._offlineCamera=!!e.camera,!h)throw new Error("The render target is not ready.");this._cancelDenoise(),h.restartSamples(),this._reloadDenoiser(),await this._engine._awaitDevice(Promise.resolve(this._filterPending)),f();const v=this._temporalAA&&this._engine.backend==="webgpu"&&Yg(o)?Xg(this._temporalFrameSequence):void 0,m=async(g,_,b)=>{f(),this._cancelDenoise(),h.activate(),h.restartSamples(),h.configure({...this._settings(g),batchSamples:!0});let x=e.targetBatchTimeMs&&this._engine.device?1:Math.min(l,g),w=-1,S=performance.now();const M=performance.now();for(;;){if(f(),performance.now()-M>u)throw new Error(`Timed out rendering the offline ${_} pass.`);h.activate(),h.setOfflineRenderOptions({samplesPerBatch:x,deferPostProcess:!0,sampleSequenceOffset:b,...v&&(_==="final"?{previewJitter:v}:{skipAovs:!0})});const E=h.getTotalSamplesRendered(),P=performance.now();this._status=h.trace(this._targetCamera(s),g)?"compiling":"converging";const T=h.getTotalSamplesRendered();if(T!==w&&(w=T,e.onProgress?.({stage:_,samples:Math.min(T,g),targetSamples:g}),_==="final"&&e.previewIntervalMs!==void 0&&T>0&&T<g&&performance.now()-S>=e.previewIntervalMs&&(h.drawPostProcess(),S=performance.now())),T>=g)break;if(T>E&&this._engine.device?await this._engine._awaitDevice(this._engine.device.queue.onSubmittedWorkDone()):await new Promise(R=>setTimeout(R,0)),e.targetBatchTimeMs&&this._engine.device&&T>E){const R=Math.max(1,Math.min(l,Math.round(e.targetBatchTimeMs*(T-E)/Math.max(1,performance.now()-P))));x=R>x?Math.min(R,x*2):R}}a&&await this._engine._awaitDevice(Promise.resolve(this._engine.device?.queue.onSubmittedWorkDone())),f()};let y={samples:o,averageSamplesPerPixel:o,pilotSamples:0,adaptiveSampling:!1};if(t){if(!this._engine.device||e.adaptiveSampling)throw new Error("Offline sample tiles require a WebGPU final pass.");const{width:g,height:_}=h.getMemory(),b=My(t,g,_,o);h.activate(),h.setVarianceMoments(!1),h.setAdaptiveSamplingTargets(b),await m(b.maximum,"final",c),y={samples:b.maximum,averageSamplesPerPixel:b.average,pilotSamples:0,adaptiveSampling:!0}}else if(e.adaptiveSampling&&this._engine.device){const g=Math.min(o,Math.max(2,Math.round(e.adaptiveSampling.pilotSamples??8)));h.activate(),h.setVarianceMoments(!0),h.setAdaptiveSamplingTargets(void 0),await m(g,"pilot",c),h.activate();const _=await this._engine._awaitDevice(h.prepareOfflineAdaptiveSampling({...e.adaptiveSampling,maxSamples:o}));_?(h.activate(),h.setVarianceMoments(!1),await m(_.maximumTarget,"final",c+g),y={samples:_.maximumTarget,averageSamplesPerPixel:_.averageTarget,pilotSamples:g,varianceHistory:_.history,adaptiveSampling:!0}):(h.setVarianceMoments(!1),h.setAdaptiveSamplingTargets(void 0),await m(o,"final",c))}else h.activate(),h.setVarianceMoments(!1),h.setAdaptiveSamplingTargets(void 0),await m(o,"final",c);return this._filter&&(e.onProgress?.({stage:"denoising",samples:y.samples,targetSamples:y.samples}),this._status="denoising",this._maybeDenoise(!0),await this._engine._awaitDevice(Promise.resolve(this._denoisePending)),f()),this._lastConvergeCamera=s,this._lastSequenceOffset=c,this._lastPreviewJitter=v,this._lastSampleTiles=t,this._temporalFrameSequence++,this._status="finished",y}catch(v){throw this._engine._deviceGeneration===n&&(this._status="error"),v}finally{h&&!this._disposed&&this._engine._deviceGeneration===n&&(h.activate(),h.setVarianceMoments(!1),h.setAdaptiveSamplingTargets(void 0),h.setOfflineRenderOptions({samplesPerBatch:0,deferPostProcess:!1,sampleSequenceOffset:0})),e.signal?.removeEventListener("abort",d),this._busy=!1}}}class Tb{engine;_active=!1;_activeUntil=-1/0;constructor(e){this.engine=e}get active(){return this._active||performance.now()<this._activeUntil}setActive(e){this._active=e}activateFor(e){this._activeUntil=Math.max(this._activeUntil,performance.now()+Math.max(0,e))}dispose(){this._active=!1,this._activeUntil=-1/0}}const Pb=Object.values(an).filter(i=>i.kind==="image").map(i=>i.key);function Rb(i,e,t,a,r){const n=t?-1/0:e&&i.previousChanged?a:i.lastContinuousChange;return{previousChanged:e&&!t,lastContinuousChange:n,changing:t||a-n<Math.max(0,r)}}function Yc(i,e){return JSON.stringify([i.samples,i.width,i.height,i.maxSamples,Pb.map(t=>i[t]),i.resolutionScale,i.adaptiveResolution,i.denoiser,i.denoising,i.aovs,i.aovSamples,i.aovResolution,e.canvas.width,e.canvas.height,Xu(e)])}const Ib=5e3;class Bb{engine;preview;final;display;select=({changing:e})=>e?"preview":"final";idleMs;coalesceSceneUpdates;_changing=!1;_status="preparing";_events=new ro;_syncs=new Set;_owned=new Set;_policy={previousChanged:!1,lastContinuousChange:-1/0,changing:!1};_running=!1;_busy=!1;_disposed=!1;_cancelScheduled;_refillController;_cancelRefillFrame;_warnedTick=!1;_previewFrameOwner;_presented;_tickPresenter;_inferenceHoldStart;_lastError;_finishedImage;_motion;_unsubscribe;constructor(e,t={}){this.engine=e;const a=t.sync?Array.isArray(t.sync)?t.sync:[t.sync]:[];for(const r of a)this._checkEngine(r.engine);for(const r of[t.preview,t.final])r instanceof Hi&&this._checkEngine(r.engine);this.display=t.display??e.display,this.idleMs=t.idleMs??150,this.coalesceSceneUpdates=t.coalesceSceneUpdates??!1;try{t.preview!==!1&&(this.preview=this._render(t.preview,{resolutionScale:.5,timeBudgetMs:80,adaptiveResolution:{targetFrameMs:80,minScale:.125},bounces:2,bevel:!1,dispersionWavelengths:1,directLightCandidates:2})),this.final=this._render(t.final,{fallback:this.preview??null})}catch(r){for(const n of this._owned)n.dispose();throw r}for(const r of a)this.addSync(r);if(this._unsubscribe=this.final.on("sample",r=>this._events.emit("sample",{...r,preview:!1})),typeof document<"u"){document.addEventListener("visibilitychange",this._visibility);for(const r of this._inputEvents)document.addEventListener(r,this._input,{capture:!0,passive:!0})}}_render(e,t){if(e instanceof Hi)return e;const a={...t,...e};e&&"width"in e&&("resolutionScale"in e||delete a.resolutionScale,"adaptiveResolution"in e||delete a.adaptiveResolution);const r=new Hi(this.engine,a);return this._owned.add(r),r}_checkEngine(e){if(e!==this.engine)throw new Error("RenderLoop renders and syncs must belong to the same engine.")}_assertAlive(){if(this._disposed)throw new Error("RenderLoop is disposed.")}get changing(){return this._changing}get samples(){return this.status==="previewing"?0:this.final.samples}get status(){return this._status}get lastError(){return this._lastError}on(e,t){return this._events.on(e,t)}addSync(e){this._assertAlive(),this._checkEngine(e.engine),this._syncs.add(e)}removeSync(e){this._syncs.delete(e)}_setStatus(e){if(e!==this._status){const t=this._status;this._status=e,this._events.emit("status",{status:e,previous:t})}return e}_setTickPresenter(e){this._tickPresenter=e,e&&(this._previewFrameOwner=void 0,this._presented=void 0)}_present(e,t=!1){const a=!t&&this._tickPresenter?this._tickPresenter(e):this.display.present(e);return a&&(this._presented=a),a}tick(){return this._assertAlive(),this._running?(this._warnedTick||(this._warnedTick=!0,console.warn("RenderLoop.tick() is ignored while start() is active.")),this.status):this._tick()}_tick(){try{const e=this._runTick();return this._lastError=void 0,e}catch(e){const t=e instanceof Error?e:new Error(String(e));return t.message!==this._lastError?.message&&console.error(`RenderLoop tick failed: ${t.message}`,t),this._lastError=t,this._cancelRefill(),this._previewFrameOwner=void 0,this._setStatus("error")}}_runTick(){this._cancelRefill();const e=this._refillController=new AbortController;if(this._busy||typeof document<"u"&&document.hidden)return this.status;for(const w of this._syncs)w.update();const t=Kt(this.display.channel),a=w=>w.refine(t,{batchSamples:w.batchSamples&&!this.changing&&w!==this.preview,targetBatchTimeMs:4}),r=w=>t?w.aovSamplesRendered:w.samples,n=this._previewFrameOwner,s=!!n&&(n===this.preview||!n._completeFor(this.display.channel)),o=s&&this.preview?.status==="converging"&&r(this.preview)===0,l=!t&&this.coalesceSceneUpdates&&s&&!!this.preview?.denoising;l?this._inferenceHoldStart??=performance.now():this._inferenceHoldStart=void 0;const c=o||l&&performance.now()-this._inferenceHoldStart<Ib;s&&!c&&this.preview&&this._present(this.preview),c||(this._previewFrameOwner=void 0);const u=c?!1:this.engine.update(),f=[...this._syncs].some(w=>w.active);this._policy=Rb(this._policy,u,f,performance.now(),this.idleMs),this._changing=this._policy.changing;const d=this.select({changing:this.changing});if(c&&this.preview){if(o){if(a(this.preview)==="error")return this._previewFrameOwner=void 0,this._setStatus("error");(!this.coalesceSceneUpdates||!this.preview.denoising)&&this._present(this.preview)&&(this._previewFrameOwner=void 0)}return this._setStatus("previewing")}const h=d==="preview"&&this.preview?this.preview:this.final,p=!u&&!this.changing;t!=="motion"?this._motion=void 0:this._motion?.render!==h?this._motion={render:h,phase:this._motion?"priming":"moving"}:(!p&&this._motion.phase!=="priming"||!h._completeFor("motion")&&this._motion.phase==="settled")&&(this._motion.phase="moving");const v=this._motion,m=Yc(this.final,this.display);if(p&&h===this.final&&this._presented===h&&this.status==="finished"&&this.final.status==="finished"&&m===this._finishedImage&&(!v||v.phase==="settled"))return this.status;this.status==="finished"&&m!==this._finishedImage&&this.final.samples>0&&this._present(this.final),v?.phase==="moving"&&p&&h._completeFor("motion")&&(h._restartAovs(),v.phase="settling");const y=!t&&p&&h===this.final;let g;y?(h._refineUntil(performance.now()+1e3/60,e.signal,{batchSamples:h.batchSamples,targetBatchTimeMs:4},()=>{([...this._syncs].some(w=>w.active)||this.select({changing:!1})!=="final")&&e.abort()}).then(()=>{!e.signal.aborted&&h.status==="error"&&this._setStatus("error")}),g=h.status):g=a(h),v?.phase==="priming"&&g==="finished"&&(h._restartAovs(),v.phase="settling",g=a(h)),v?.phase==="settling"&&g==="finished"&&(v.phase="settled");const _=!!this.preview&&(h===this.preview&&g==="converging"&&r(h)===0||!t&&this.coalesceSceneUpdates&&this.preview.denoising)&&(h===this.preview||!h._completeFor(this.display.channel)&&h.fallback===this.preview);_?this._previewFrameOwner=h:this._present(h);const b=_||!t&&h===this.preview&&h.denoising||!!this.preview&&this._presented===this.preview,x=g==="error"?"error":b?"previewing":g;return this._finishedImage=x==="finished"?Yc(this.final,this.display):void 0,y&&!b&&!e.signal.aborted&&h._refilling?this._cancelRefillFrame=Ns(()=>this._cancelRefill()):e.abort(),this._setStatus(x)}_cancelRefill(){this._refillController?.abort(),this._refillController=void 0,this._cancelRefillFrame?.(),this._cancelRefillFrame=void 0}_schedule(){!this._running||this._busy||this._cancelScheduled!==void 0||typeof document<"u"&&document.hidden||(this._cancelScheduled=Ns(()=>{this._cancelScheduled=void 0;try{this._tick()}finally{this._schedule()}}))}_inputEvents=["pointerdown","pointermove","pointerup","wheel","keydown","input","change"];_input=()=>{this._cancelRefill()};_visibility=()=>{document.hidden?(this._cancelFrame(),this._cancelRefill()):this._schedule()};_cancelFrame(){this._cancelScheduled?.(),this._cancelScheduled=void 0}start(){this._assertAlive(),this._running=!0,this._schedule()}stop(){this._running=!1,this._cancelFrame(),this._cancelRefill()}async converge(e){if(this._assertAlive(),this._busy)throw new Error("RenderLoop convergence is already running.");this._busy=!0,this._previewFrameOwner=void 0,this._cancelFrame(),this._cancelRefill();try{for(const a of this._syncs)a.update();this.engine.update(),this._setStatus("preparing");const t=await this.final.converge({...e,onProgress:a=>{this._setStatus(a.stage==="denoising"?"denoising":this.final.status),e.onProgress?.(a)}});return this._present(this.final,!0),this._setStatus("finished"),t}catch(t){throw this._setStatus("error"),t}finally{this._busy=!1,this._schedule()}}dispose(){if(!this._disposed){if(this.stop(),this._disposed=!0,this._unsubscribe(),this._events.clear(),this._syncs.clear(),typeof document<"u"){document.removeEventListener("visibilitychange",this._visibility);for(const e of this._inputEvents)document.removeEventListener(e,this._input,!0)}for(const e of this._owned)e.dispose();this._owned.clear()}}}const Lb=["position","normal","tangent","skinIndex","skinWeight"];function vi(i){const e=i,t=e.isInterleavedBufferAttribute?e.data.array:i.array,a=e.isInterleavedBufferAttribute?e.data.stride:i.itemSize,r=e.isInterleavedBufferAttribute?e.offset:0;if(!i.normalized&&!i.isFloat16BufferAttribute)return{array:t,stride:a,offset:r};const n=new Float64Array(i.count*i.itemSize);let s=1,o=!1;i.normalized&&(t instanceof Uint8Array||t instanceof Uint8ClampedArray?s=255:t instanceof Uint16Array?s=65535:t instanceof Uint32Array?s=4294967295:t instanceof Int8Array?(s=127,o=!0):t instanceof Int16Array?(s=32767,o=!0):t instanceof Int32Array&&(s=2147483647,o=!0));const l=i.isFloat16BufferAttribute;for(let c=0;c<i.count;c++)for(let u=0;u<i.itemSize;u++){let f=t[c*a+r+u];if(l){const d=f>>10&31,h=f&1023;f=(f&32768?-1:1)*(d===31?h?NaN:1/0:d===0?h*2**-24:(1+h/1024)*2**(d-15))}f/=s,n[c*i.itemSize+u]=o?Math.max(-1,f):f}return{array:n,stride:i.itemSize,offset:0}}function Di(i,e,t){return i.array[e*i.stride+i.offset+t]}function Ob(i){return!!i.isSkinnedMesh||!!i.morphTargetInfluences&&(!!i.geometry.morphAttributes.position?.length||!!i.geometry.morphAttributes.normal?.length)}class Db{geometry;position;normal;tangent;_accepted=[];_next=[];_bones=new Float32Array(0);_boundBones=new Float64Array(0);_temporary=new Float64Array(16);_skin=new Float64Array(16);_vector=new Float64Array(3);_initialized=!1;constructor(e){this.geometry=e;const t=e.attributes.position.count;this.position=new Float32Array(t*3),e.attributes.normal&&(this.normal=new Float32Array(t*3)),e.attributes.tangent&&(this.tangent=new Float32Array(t*Math.min(4,e.attributes.tangent.itemSize)))}matches(e){return this.geometry===e&&this.position.length===e.attributes.position.count*3&&!!this.normal==!!e.attributes.normal&&!!this.tangent==!!e.attributes.tangent&&(!this.tangent||this.tangent.length===e.attributes.position.count*Math.min(4,e.attributes.tangent.itemSize))}update(e){const t=e.geometry,a=e;a.isSkinnedMesh&&a.skeleton.update();const r=this._next;r.length=0,r.push(t,t.morphTargetsRelative);const n=g=>{if(!g){r.push(void 0);return}const _=g,b=_.isInterleavedBufferAttribute?_.data:g;r.push(g,b.array,b.version,g.count,g.itemSize,g.normalized,_.offset,_.data?.stride)};for(const g of Lb)n(t.getAttribute(g));for(const g of["position","normal"]){const _=t.morphAttributes[g];if(r.push(_?.length),_)for(const b of _)n(b)}const s=e.morphTargetInfluences;if(r.push(s?.length),s)for(const g of s)r.push(g);if(a.isSkinnedMesh){r.push(a.skeleton,a.skeleton.boneMatrices.length);for(const g of a.bindMatrix.elements)r.push(g);for(const g of a.bindMatrixInverse.elements)r.push(g)}const o=a.isSkinnedMesh?a.skeleton.boneMatrices:void 0;let l=!!o&&o.length!==this._bones.length;if(o&&!l){for(let g=0;g<o.length;g++)if(!Object.is(o[g],this._bones[g])){l=!0;break}}if(this._initialized&&!l&&r.length===this._accepted.length&&r.every((g,_)=>Object.is(g,this._accepted[_])))return!1;const c=vi(t.getAttribute("position")),u=this.normal&&vi(t.getAttribute("normal")),f=this.tangent&&vi(t.getAttribute("tangent")),d=o&&vi(t.getAttribute("skinIndex")),h=o&&vi(t.getAttribute("skinWeight")),p=t.morphAttributes.position?.map(vi),v=t.morphAttributes.normal?.map(vi);if(o){this._bones.length!==o.length&&(this._bones=new Float32Array(o.length),this._boundBones=new Float64Array(o.length)),this._bones.set(o);for(let g=0;g<o.length;g+=16)us(this._temporary,o.subarray(g,g+16),a.bindMatrix.elements),us(this._boundBones.subarray(g,g+16),a.bindMatrixInverse.elements,this._temporary)}const m=(g,_,b)=>{for(let x=0;x<3;x++){const w=Di(g,b,x);let S=w;if(s&&_)for(let M=0;M<_.length;M++){const E=s[M]??0;E&&(S+=E*(Di(_[M],b,x)-(t.morphTargetsRelative?0:w)))}this._vector[x]=S}},y=(g,_,b,x=3)=>{let w=this._vector[0],S=this._vector[1],M=this._vector[2];if(a.isSkinnedMesh){const E=this._skin,P=E[0]*w+E[4]*S+E[8]*M+(b?E[12]:0),T=E[1]*w+E[5]*S+E[9]*M+(b?E[13]:0),R=E[2]*w+E[6]*S+E[10]*M+(b?E[14]:0);if(w=P,S=T,M=R,!b){const B=Math.hypot(w,S,M);B&&(w/=B,S/=B,M/=B)}}g[_*x]=w,g[_*x+1]=S,g[_*x+2]=M};for(let g=0;g<this.position.length/3;g++){if(a.isSkinnedMesh){this._skin.fill(0);for(let _=0;_<4;_++){const b=Di(d,g,_),x=Di(h,g,_);if(!x)continue;const w=b*16;for(let S=0;S<16;S++)this._skin[S]+=x*this._boundBones[w+S]}}if(m(c,p,g),y(this.position,g,!0),this.normal&&(m(u,v,g),y(this.normal,g,!1)),this.tangent){for(let b=0;b<3;b++)this._vector[b]=Di(f,g,b);const _=this.tangent.length/(this.position.length/3);y(this.tangent,g,!1,_),_===4&&(this.tangent[g*4+3]=Di(f,g,3))}}return this._next=this._accepted,this._accepted=r,this._initialized=!0,!0}}function Ne(i,e){if(!i)return;const t=[i.version,i.image,i.flipY,i.repeat.x,i.repeat.y,i.offset.x,i.offset.y,i.channel,i.wrapS,i.wrapT,i.colorSpace],a=e.get(i);if(a&&pt(a.state,t))return a.texture;const r=zb(i),n=a?.texture??new dt(r);n.image=r,n.source=i,n.flipY=i.flipY,n.uvScale=[i.repeat.x,i.repeat.y],n.uvOffset=[i.offset.x,i.offset.y],n.uvChannel=i.channel===1?1:0;const s=o=>o===1001?"clamp-to-edge":o===1002?"mirrored-repeat":"repeat";return n.wrapS=s(i.wrapS),n.wrapT=s(i.wrapT),n.colorSpace=i.colorSpace==="srgb"?"srgb":i.colorSpace==="srgb-linear"||i.colorSpace===""?"linear":void 0,a?n.markUpdated():n.version=i.version,e.set(i,{texture:n,state:t}),n}function Ub(i){const e=i&32768?-1:1,t=i>>10&31,a=i&1023;return t===0?e*Math.pow(2,-14)*(a/1024):t===31?a?NaN:e*(1/0):e*Math.pow(2,t-15)*(1+a/1024)}function zb(i){const e=i.image;if(!e?.data)return e;const t=i.format===1028?1:i.format===1030?2:i.format===1022?3:i.format===1023?4:0;if(!t)throw new Error(`Unsupported Three.js data texture format: ${i.format}`);const a=e.data;if(a.length!==e.width*e.height*t)throw new Error("Three.js data texture length does not match its format and dimensions.");const r=i.type===1016;if(t===4&&!r&&(a instanceof Float32Array||a instanceof Uint8Array||a instanceof Uint8ClampedArray||a instanceof Int32Array))return e;const n=a instanceof Uint8Array||a instanceof Uint8ClampedArray,s=n?new Uint8Array(e.width*e.height*4):new Float32Array(e.width*e.height*4),o=l=>{const c=a[l];return r?Ub(c):a instanceof Uint16Array?c/65535:a instanceof Uint32Array?c/4294967295:a instanceof Int8Array?Math.max(-1,c/127):a instanceof Int16Array?Math.max(-1,c/32767):c};for(let l=0;l<e.width*e.height;l++)s[l*4]=o(l*t),s[l*4+1]=t>1?o(l*t+1):0,s[l*4+2]=t>2?o(l*t+2):0,s[l*4+3]=t===4?o(l*t+3):n?255:1;return{width:e.width,height:e.height,data:s}}function ns(i,e){if(!i?.image?.data||!i.image.width||!i.image.height)return;const t=e.get(i),a=Ne(i,e);if(t?.state===e.get(i)?.state)return a;const r=a.image.data,{width:n,height:s}=i.image;return a.image={data:i.flipY?r:kb(r,n,s),width:n,height:s},a.flipY=!1,a}function kb(i,e,t){if(t<=1)return i;const a=i.length/t,r=new i.constructor(i.length);for(let n=0;n<t;n++)r.set(i.subarray((t-1-n)*a,(t-n)*a),n*a);return r}function Nb(i,e){const t=new ka;if(i.userData.mutracerShadowCatcher===!0)return t.shadowCatcher=!0,t;if(i.isMeshBasicMaterial){const w=i;return t.unlit=!0,t.baseWeight=0,t.specularWeight=0,t.baseColor=w.color.toArray(),t.emissionColor=t.baseColor,t.emissionLuminance=1,t.map=Ne(w.map,e),t.emissiveMap=t.map,t.alphaMap=Ne(w.alphaMap,e),t.geometryOpacity=w.opacity,t.alphaCutoff=Math.max(0,w.alphaTest),t.alphaMode=w.alphaTest>0?"mask":w.transparent||w.opacity<1||w.alphaMap?"blend":"opaque",t.mapAlphaUsage=t.alphaMode==="opaque"?"opaque":"alpha",t.doubleSided=w.side===2,t}const a=i;t.baseColor=a.color.toArray(),t.emissionColor=a.emissive&&a.emissive.toArray(),t.specularRoughness=a.roughness,t.baseMetalness=a.metalness,t.emissionLuminance=a.emissiveIntensity,t.normalScale=a.normalScale&&a.normalScale.toArray();const r=a.userData.mutracerUvProjection;(r==="triplanar"||r==="spherical"||r==="cylindrical"||r==="none")&&(t.uvProjection=r);const n=a.userData.mutracerUvProjectionScale;if(Array.isArray(n)&&n.length>=2){const w=Math.max(Number(a.userData.mutracerUvReferenceLength)||1,1e-6),S=Math.max(Number(n[0])||1e-6,1e-6),M=Math.max(Number(n[1])||1e-6,1e-6);t.uvProjectionScale=t.uvProjection==="triplanar"?[S/w,M/w]:t.uvProjection==="cylindrical"?[S,M/w]:[S,M]}t.map=Ne(a.map,e),t.alphaMap=Ne(a.alphaMap,e),t.alphaCutoff=Math.max(0,Number.isFinite(a.alphaTest)?a.alphaTest:0),t.emissiveMap=Ne(a.emissiveMap,e),t.normalMap=Ne(a.normalMap,e),t.displacementMap=Ne(a.displacementMap,e);const s=Number(a.displacementBias);Number.isFinite(s)&&(t.displacementBias=s);const o=Number(a.displacementScale);t.displacementScale=Number.isFinite(o)&&(a.displacementMap!=null||o!==1)?o:t.displacementScale;const l=Number(a.userData.mutracerDisplacementStepSize);Number.isFinite(l)&&(t.displacementStepSize=Math.max(0,l));const c=a.userData.mutracerDisplacementUvProjection;(c==="triplanar"||c==="spherical"||c==="cylindrical"||c==="none")&&(t.displacementUvProjection=c);const u=Number(a.userData.mutracerDisplacementUvProjectionScale);Number.isFinite(u)&&(t.displacementUvProjectionScale=Math.max(u,1e-6)),a.roughnessMap&&a.roughnessMap===a.metalnessMap?t.metallicRoughnessMap=Ne(a.roughnessMap,e):(t.roughnessMap=Ne(a.roughnessMap,e),t.metalnessMap=Ne(a.metalnessMap,e));const f=a;if(f.type==="MeshPhysicalMaterial"){t.transmissionWeight=f.transmission,t.transmissionMap=Ne(f.transmissionMap,e),t.specularIor=f.ior;const w=f.metalness===1&&!f.metalnessMap;t.specularWeight=w?1:f.specularIntensity,f.specularColor&&!w&&(t.specularColor=f.specularColor.toArray()),t.coatWeightMap=Ne(f.clearcoatMap,e),t.coatRoughnessMap=Ne(f.clearcoatRoughnessMap,e),t.coatNormalMap=Ne(f.clearcoatNormalMap,e),t.coatNormalScale=f.clearcoatNormalScale.toArray(),t.fuzzColorMap=Ne(f.sheenColorMap,e),t.fuzzRoughnessMap=Ne(f.sheenRoughnessMap,e),w||(t.specularWeightMap=Ne(f.specularIntensityMap,e),t.specularColorMap=Ne(f.specularColorMap,e)),t.coatWeight=f.clearcoat,t.coatRoughness=f.clearcoatRoughness,t.coatIor=1.5,t.coatDarkening=0,t.fuzzWeight=f.sheen,t.fuzzRoughness=f.sheenRoughness,f.sheenColor&&(t.fuzzColor=f.sheenColor.toArray()),f.attenuationColor&&(t.transmissionColor=f.attenuationColor.toArray()),Number.isFinite(f.attenuationDistance)&&(t.transmissionDepth=Math.max(0,f.attenuationDistance))}const d=Number(f.dispersion);t.transmissionDispersionScale=Number.isFinite(d)?Math.max(0,d):0;const h=f;t.thinFilmThickness=Math.min(20,Math.max(0,(h.iridescenceThicknessRange?.[1]??500)/1e3)),t.thinFilmWeight=Math.min(1,Math.max(0,h.iridescence??0)),t.thinFilmIor=Math.min(2.5,Math.max(1,h.iridescenceIOR??1.4));const p=a.userData.mutracerThinFilmMap,v=a.userData.mutracerThinFilmMap??h.iridescenceThicknessMap??void 0;v&&(t.thinFilmMap=Ne(v,e),p||(t.thinFilmThicknessMinimum=Math.min(20,Math.max(0,(h.iridescenceThicknessRange?.[0]??0)/1e3)),t.thinFilmMapChannel="g"));const m=Number(f.anisotropy);if(t.specularRoughnessAnisotropy=Number.isFinite(m)?Math.min(1,Math.max(0,m)):0,f.isMeshPhysicalMaterial){t.specularAnisotropyModel="gltf",t.anisotropyMap=Ne(f.anisotropyMap,e);const w=Number(f.anisotropyRotation);t.specularAnisotropyRotation=Number.isFinite(w)?w:0}const y=a.userData.mutracerOpenPBR,g=y?yu(y):void 0,_=(w,S,M=0,E=1)=>{const P=Number(w);return Number.isFinite(P)?Math.min(E,Math.max(M,P)):S},b=(w,S)=>{const M=w;return M&&M.length>=3?[_(M[0],S[0]),_(M[1],S[1]),_(M[2],S[2])]:S};if(g){for(const S of["displacementScale","displacementBias","displacementStepSize"]){const M=g[S];typeof M=="number"&&Number.isFinite(M)&&(t[S]=S==="displacementStepSize"?Math.max(0,M):M)}g.specularAnisotropyModel!==void 0&&(Hs(g.specularAnisotropyModel),t.specularAnisotropyModel=g.specularAnisotropyModel),g.specularAnisotropy!==void 0&&g.specularAnisotropyModel!=="gltf"&&(t.specularAnisotropyModel="openpbr",t.anisotropyMap=void 0,t.specularAnisotropyRotation=0);for(const S of["coatWeightMap","coatRoughnessMap","fuzzColorMap","fuzzRoughnessMap","specularWeightMap","specularColorMap","anisotropyMap","coatNormalMap"]){const M=g[S];M===null?t[S]=void 0:M instanceof dt?t[S]=M:M&&M.isTexture&&typeof M.clone=="function"&&(t[S]=Ne(M,e))}t.specularAnisotropyRotation=_(g.specularAnisotropyRotation,t.specularAnisotropyRotation,-1/0,1/0),t.coatAnisotropyRotation=_(g.coatAnisotropyRotation,t.coatAnisotropyRotation,-1/0,1/0);const w=g.coatNormalScale;w&&w.length>=2&&(t.coatNormalScale=[_(w[0],t.coatNormalScale[0],-1/0,1/0),_(w[1],t.coatNormalScale[1],-1/0,1/0)]),t.baseWeight=_(g.baseWeight,t.baseWeight),t.baseDiffuseRoughness=_(g.baseDiffuseRoughness,t.baseDiffuseRoughness),t.specularWeight=_(g.specularWeight,t.specularWeight),t.specularColor=b(g.specularColor,t.specularColor),t.transmissionScatter=b(g.transmissionScatter,t.transmissionScatter),t.transmissionScatterAnisotropy=_(g.transmissionScatterAnisotropy,t.transmissionScatterAnisotropy,-.95,.95),t.transmissionDispersionScale=_(g.transmissionDispersionScale,t.transmissionDispersionScale,0,1/0),t.transmissionDispersionAbbeNumber=_(g.transmissionDispersionAbbeNumber,t.transmissionDispersionAbbeNumber,1,100),t.subsurfaceWeight=_(g.subsurfaceWeight,t.subsurfaceWeight),t.subsurfaceColor=b(g.subsurfaceColor,t.subsurfaceColor),t.subsurfaceRadius=_(g.subsurfaceRadius,t.subsurfaceRadius,0,1/0),t.subsurfaceRadiusScale=b(g.subsurfaceRadiusScale,t.subsurfaceRadiusScale),t.subsurfaceScatterAnisotropy=_(g.subsurfaceAnisotropy,t.subsurfaceAnisotropy,-.95,.95),t.coatWeight=_(g.coatWeight,t.coatWeight),t.coatColor=b(g.coatColor,t.coatColor),t.coatRoughness=_(g.coatRoughness,t.coatRoughness),t.coatRoughnessAnisotropy=_(g.coatAnisotropy,t.coatAnisotropy),t.coatIor=_(g.coatIor,t.coatIor,1,2.5),t.coatDarkening=_(g.coatDarkening,t.coatDarkening),t.fuzzWeight=_(g.fuzzWeight,t.fuzzWeight),t.fuzzColor=b(g.fuzzColor,t.fuzzColor),t.fuzzRoughness=_(g.fuzzRoughness,t.fuzzRoughness),"thinWalled"in g&&(t.geometryThinWalled=g.thinWalled===!0),t.thinFilmWeight=_(g.thinFilmWeight,t.thinFilmWeight),t.thinFilmThickness=_(g.thinFilmThickness,t.thinFilmThickness,0,20),t.thinFilmThicknessMinimum=_(g.thinFilmThicknessMinimum,t.thinFilmThicknessMinimum,0,20),g.thinFilmMapChannel!==void 0&&(t.thinFilmMapChannel=["r","g","b","a"][Vs(g.thinFilmMapChannel)]),g.thinFilmMap instanceof dt?t.thinFilmMap=g.thinFilmMap:g.thinFilmMap&&g.thinFilmMap.isTexture&&(t.thinFilmMap=Ne(g.thinFilmMap,e)),t.thinFilmIor=_(g.thinFilmIor,t.thinFilmIor,1,2.5)}t.geometryOpacity=a.opacity,t.doubleSided=a.side===2,g&&(t.specularRoughnessAnisotropy=_(g.specularAnisotropy,t.specularRoughnessAnisotropy),t.geometryOpacity=_(g.opacity,t.geometryOpacity));const x=Number(a.userData.mutracerBevelSize);return t.bevelSize=Number.isFinite(x)?Math.max(0,x):0,t.mapAlphaUsage=a.transparent||a.alphaMap||a.alphaTest>0?"alpha":"opaque",t.alphaMode=a.alphaTest>0?"mask":a.transparent||t.geometryOpacity<1||a.alphaMap?"blend":"opaque",a.side===1&&(t.displacementScale=-t.displacementScale,t.displacementBias=-t.displacementBias),t}function Ui(i,e=i.itemSize,t=!1){if(t&&i.array instanceof Float32Array&&!i.normalized&&!i.isInterleavedBufferAttribute&&i.itemSize===e&&i.array.length===i.count*e)return i.array;const a=new Float32Array(i.count*e);if(i.array instanceof Float32Array&&!i.normalized){const n=i;if(!n.isInterleavedBufferAttribute&&e===i.itemSize)a.set(i.array.subarray(0,a.length));else{const s=n.isInterleavedBufferAttribute?n.data.stride:i.itemSize,o=n.isInterleavedBufferAttribute?n.offset:0;for(let l=0;l<i.count;l++){const c=l*s+o,u=l*e;for(let f=0;f<e;f++)a[u+f]=i.array[c+f]}}return a}const r=[i.getX,i.getY,i.getZ,i.getW];for(let n=0;n<i.count;n++)for(let s=0;s<e;s++)a[n*e+s]=r[s].call(i,n);return a}function $b(i,e,t,a,r=!1){const n=i.getAttribute("position"),s=i.getAttribute("normal"),o=i.getAttribute("tangent"),l=i.getAttribute("uv"),c=i.getAttribute("uv1"),u=t&&i.getAttribute("color"),f=i.getIndex(),d=f?f.array.length:n.count,h=b=>{const x=Math.trunc(b)||0;return x<0?Math.max(d+x,0):Math.min(x,d)},p=e?h(e.start):0,v=e?h(e.start+e.count):d;let m=Math.max(v-p,0);if(m-=m%3,m===0)return null;const y=r&&!a&&p===0&&m===f?.array.length&&f.array instanceof Uint32Array,g=y?f.array:new Uint32Array(m);if(f&&!y)g.set(f.array.subarray(p,p+m));else if(!f)for(let b=0;b<m;b++)g[b]=p+b;if(a)for(let b=0;b<g.length;b+=3){const x=g[b+1];g[b+1]=g[b+2],g[b+2]=x}const _=new Qt({position:new ve(Ui(n,n.itemSize,r),n.itemSize),normal:s&&new ve(Ui(s,s.itemSize,r&&!a),s.itemSize),tangent:o&&new ve(Ui(o,Math.min(4,o.itemSize),r&&!a),Math.min(4,o.itemSize)),uv:l&&new ve(Ui(l,l.itemSize,r),l.itemSize),uv1:c&&new ve(Ui(c,c.itemSize,r),c.itemSize),color:u?new ve(Ui(u,3,r),3):void 0,indices:new ve(g,1)});return a&&(s&&Ih(_),Bh(_)),_u(_),_}function Ih(i){const e=i.normal.array;for(let t=0;t<e.length;t++)e[t]=-e[t]}function Bh(i){const e=i.tangent;if(e?.itemSize===4)for(let t=3;t<e.array.length;t+=4)e.array[t]*=-1}function Xc(){return{updateId:0,textures:new WeakMap,equirectTextures:new WeakMap,materials:new WeakMap,geometries:new WeakMap,materialHooks:new WeakMap,lightHooks:new WeakMap,poseChanged:!1,meshes:new WeakMap,lights:new WeakMap,deformedGeometries:new WeakMap,deformations:new WeakMap,instanceMeshes:new WeakMap,projectionVariants:new Map,warned:new WeakSet}}const $r=["position","normal","tangent","uv","uv1","color","index"];function Fb(i,e){const t=[];for(let a=0;a<$r.length;a++){const r=$r[a],n=r==="index"?i.index:i.getAttribute(r);if(!n){t.push(void 0);continue}const s=n,o=s.isInterleavedBufferAttribute?s.data:n;t.push(n,o,e&&a<3?void 0:o.version,o.array,n.count,n.itemSize,n.normalized,s.offset,s.data?.stride)}return t}function Gb(i,e,t){let a=0;for(let r=0;r<$r.length;r++){const n=$r[r],s=n==="index"?i.index:i.getAttribute(n);if(!s){if(e[a++]!==void 0)return!1;continue}const o=s,l=o.isInterleavedBufferAttribute?o.data:s;if(e[a++]!==s||e[a++]!==l||!Object.is(e[a++],t&&r<3?void 0:l.version)||e[a++]!==l.array||!Object.is(e[a++],s.count)||!Object.is(e[a++],s.itemSize)||!Object.is(e[a++],s.normalized)||!Object.is(e[a++],o.offset)||!Object.is(e[a++],o.data?.stride))return!1}return a===e.length}function zi(i,e,t){const a=i.lights.get(e);if(!a||a.type!==t.type)return i.lights.set(e,t),t;for(const r of Object.keys(t)){const n=a[r],s=t[r];Array.isArray(n)&&Array.isArray(s)&&pt(n,s)||(a[r]=s)}return a}function Wb(i,e,t,a=!1){const r=++t.updateId,n=[],s=[],o=t.textures,l=new Set,c=new Map;function u(C,$){let G=c.get($);if(G===void 0&&(G=ul($),c.set($,G)),!(C.base===$&&C.hash===G&&Ku($,C.parameters))){for(const F of ll)C.material[F]=$[F];C.autoUvProjection&&(C.material.uvProjection="triplanar"),C.autoDisplacementUvProjection&&(C.material.displacementUvProjection="triplanar"),C.parameters=Zu($),C.hash=G,C.base=$}}function f(C,$,G,F){if(!G&&!F)return $;let X=t.projectionVariants.get(C);X||(X=new Map,t.projectionVariants.set(C,X));const j=`${+G}:${+F}`;let Z=X.get(j);return Z||(Z={material:new ka,parameters:[],autoUvProjection:G,autoDisplacementUvProjection:F},X.set(j,Z)),u(Z,$),Z.material}function d(C){if(!e.convertMaterial)return;let $=t.materialHooks.get(C);return(!$||$.version!==C.version)&&($={version:C.version,value:e.convertMaterial(C)},t.materialHooks.set(C,$)),$.value}function h(C){if(!e.convertLight)return;const $=C.userData.mutracerVersion,G=typeof $=="number"?$:void 0;let F=t.lightHooks.get(C);return(!F||F.version!==G)&&(F={version:G,value:e.convertLight(C)},t.lightHooks.set(C,F)),F.value}function p(C){const $=d(C);if($!==void 0)return $;const G=t.materials.get(C);if(l.has(C))return G.material;const F=Nb(C,o),X=ul(F);let j=F;if(G){if(G.hash!==X){for(const Z of ll)G.material[Z]=F[Z];G.hash=X}j=G.material}else t.materials.set(C,{material:j,hash:X});return l.add(C),j}function v(C){return C.isMesh}function m(C){return C.isDirectionalLight}function y(C){return C.isAmbientLight}function g(C){return C.isRectAreaLight}function _(C){return C.type==="PointLight"}function b(C){return C.type==="SpotLight"}i.updateMatrixWorld(!0),i.traverseVisible(C=>{if(C.isLight){const $=h(C);if($!==void 0){$!==null&&s.push($);return}}if(v(C)){if(C.userData.viewerEnvironment||C.userData.viewerRealtimeDisplacement)return;const $=Array.isArray(C.material)?C.material:[C.material];if($.some(G=>d(G)===null))return;if(!C.geometry)console.warn(C,"must have a geometry property");else if($.some(G=>d(G)===void 0&&!G.isMeshStandardMaterial&&!G.isMeshBasicMaterial&&G.userData.mutracerShadowCatcher!==!0))console.warn(C,"must use MeshStandardMaterial or MeshBasicMaterial in order to be rendered.");else{const G=C,F=C.isBatchedMesh||G.isInstancedMesh&&(!!G.morphTexture||C.isSkinnedMesh);F&&!t.warned.has(C)&&(console.warn("MuTracer: BatchedMesh, instanced morph targets and skinned instancing are not supported; converting as an ordinary mesh.",C),t.warned.add(C));const X=G.isInstancedMesh&&!F;let j,Z=!1;!F&&Ob(C)&&(j=t.deformations.get(C),j?.matches(C.geometry)||(j=new Db(C.geometry),t.deformations.set(C,j),t.deformedGeometries.delete(C)),Z=j.update(C),t.poseChanged||=Z);const ce=$,we=ce.length>1&&C.geometry.groups.length?C.geometry.groups:[{start:0,count:1/0,materialIndex:0}];let ie=j?t.deformedGeometries.get(C):t.geometries.get(C.geometry);(!ie||ie.checkedAt!==r)&&((!ie||!Gb(C.geometry,ie.state,!!j))&&(ie={state:Fb(C.geometry,!!j),groups:new Map,checkedAt:r},j?t.deformedGeometries.set(C,ie):t.geometries.set(C.geometry,ie)),ie.checkedAt=r);const fe=ie;we.forEach((oe,_e)=>{const ue=Number.isFinite(oe.count)?oe.count:C.geometry.getIndex()?.count??C.geometry.getAttribute("position").count,Re=ce[oe.materialIndex??0],Ue=Re.vertexColors===!0,He=Re.side===1,de=`${oe.start}:${ue}:${Ue}:${He}`;let W=fe.groups.get(de);const he=!W;if(!W){const pe=$b(C.geometry,{start:oe.start,count:ue},Ue,He,a&&!j);if(!pe)return;W=pe,fe.groups.set(de,W)}if(j&&(Z||he||t.meshes.get(C)?.get(_e)?.geometry!==W)){if(W.dynamic=!0,W.position.array.set(j.position),j.normal)W.normal.array.set(j.normal),He&&Ih(W);else{const pe=W.normal;mu(W),pe.array.set(W.normal.array),W.normal=pe}j.tangent&&W.tangent&&(W.tangent.array.set(j.tangent),He&&Bh(W)),C.geometry.getAttribute("tangent")||bd(W),_u(W),he||em(W)}let xe=p(Re);const H=xe,be=!W.uv&&H.uvProjection==="none"&&!!(H.map||H.normalMap||H.emissiveMap||H.metallicRoughnessMap||H.roughnessMap||H.metalnessMap||H.thinFilmMap||H.coatWeightMap||H.coatRoughnessMap||H.fuzzColorMap||H.fuzzRoughnessMap||H.specularWeightMap||H.specularColorMap||H.anisotropyMap||H.coatNormalMap),et=!W.uv&&!!H.displacementMap&&H.displacementUvProjection==="none",Ie=X?G.count:1;if(X){let pe=t.instanceMeshes.get(C);pe||(pe=new Map,t.instanceMeshes.set(C,pe));const Te=f(Re,H,be,et);let Y=pe.get(_e);Y||(Y=new Mt(W,Te,{count:Ie}),Y.transform=C.matrixWorld.elements.slice(),pe.set(_e,Y)),Y.geometry=W,Y.materials[0]!==Te&&(Y.materials=[Te]);let le=Y.count!==Ie;Y.transforms.length<Ie*16&&(Y.transforms=new Float32Array(Ie*16),le=!0);const Le=G.instanceColor;let ze=!1;if(Le){(!Y.colors||Y.colors.length<Ie*3)&&(Y.colors=new Float32Array(Ie*3));for(let Se=0;Se<Ie;Se++)for(let Ge=0;Ge<3;Ge++){const yt=Math.fround(Ge===0?Le.getX(Se):Ge===1?Le.getY(Se):Le.getZ(Se));Object.is(Y.colors[Se*3+Ge],yt)||(Y.colors[Se*3+Ge]=yt,ze=!0)}}else Y.colors=void 0;Y.count=Ie;const Fe=G.instanceMatrix;for(let Se=0;Se<Ie;Se++)for(let Ge=0;Ge<16;Ge++){const yt=Math.fround(Fe.array[Se*Fe.itemSize+Ge]);Object.is(Y.transforms[Se*16+Ge],yt)||(Y.transforms[Se*16+Ge]=yt,le=!0)}for(let Se=0;Se<16;Se++)Y.transform[Se]=C.matrixWorld.elements[Se];le&&Y.markTransformsUpdated(),ze&&Y.markColorsUpdated(),Y.name=C.name||`Mesh ${n.length+1}${we.length>1?`.${_e+1}`:""}`,Ie>0&&(n.push(Y),e.onMeshConverted?.(Y,C,oe,_e))}else{xe=f(Re,H,be,et);let pe=t.meshes.get(C);pe||(pe=new Map,t.meshes.set(C,pe));let Te=pe.get(_e);Te||(Te=new du(W,xe),Te.transform=C.matrixWorld.elements.slice(),pe.set(_e,Te)),Te.geometry=W,Te.materials[0]!==xe&&(Te.materials=[xe]),Te.name=C.name||`Mesh ${n.length+1}${we.length>1?`.${_e+1}`:""}`;for(let Y=0;Y<16;Y++)Te.transform[Y]=C.matrixWorld.elements[Y];n.push(Te),e.onMeshConverted?.(Te,C,oe,_e)}})}}else if(m(C)){const $=new Od({color:C.color.toArray(),intensity:C.intensity});$.transform=Array.from($.transform),$.position=C.getWorldPosition(C.position.clone()).toArray(),$.lookAt(C.target.getWorldPosition(C.target.position.clone()).toArray()),s.push(zi(t,C,$))}else if(g(C)){const $=C.matrixWorld.clone(),G=C.getWorldQuaternion(C.quaternion.clone()).normalize(),F=C.getWorldPosition(C.position.clone()),X=$.elements,j=Math.hypot(X[0],X[1],X[2]),Z=Math.hypot(X[4],X[5],X[6]),ce=new Ud({size:[C.width*j,C.height*Z],color:C.color.toArray(),intensity:C.intensity});$.compose(F,G,C.scale.clone().set(1,1,1)),ce.transform=$.elements.slice(),s.push(zi(t,C,ce))}else if(b(C)){const $=C.getWorldPosition(C.position.clone()),G=C.target.getWorldPosition(C.target.position.clone()),F=C.angle*180/Math.PI,X=C.userData.mutracerIesProfile;if(X!=null&&!(X instanceof Fd))throw new Error(`THREE.SpotLight "${C.name||"<unnamed>"}" has an invalid mutracerIesProfile`);const j=new kd({color:C.color.toArray(),intensity:C.intensity,radius:C.userData.mutracerRadius??.01,innerAngle:F*(1-C.penumbra),outerAngle:F,iesProfile:X});j.transform=Array.from(j.transform),j.position=$.toArray(),j.lookAt(G.toArray());const Z=-(C.userData.mutracerIesRotation??0)*Math.PI/180;Z&&dd(j.transform,j.transform,Z),s.push(zi(t,C,j))}else if(_(C)){const $=C.matrixWorld.elements,G=[$[12],$[13],$[14]];s.push(zi(t,C,Object.assign(new zd({color:C.color.toArray(),intensity:C.intensity,radius:C.userData.mutracerRadius??.25}),{transform:[1,0,0,0,0,1,0,0,0,0,1,0,...G,1]})))}else y(C)&&s.push(zi(t,C,new Ld({color:C.color.toArray(),intensity:C.intensity})))});const x=i.environment,w=e.environment??ns(x,t.equirectTextures),S=e.environment??x,M=S&&w?zi(t,S,new $d({map:w,intensity:i.environmentIntensity})):void 0;M&&(M.transform=i.matrix.clone().makeRotationFromEuler(i.environmentRotation).elements.slice(),s.push(M));const E=i.userData.mutracerGroundedSkybox,P=E&&(E.texture instanceof dt?E.texture:ns(E.texture,t.equirectTextures));let R=i.userData.mutracerHiddenBackground===!0?[0,0,0,0]:E&&P?{type:"GroundedSkybox",map:P,height:E.height,radius:E.radius,groundHeight:E.groundHeight,center:E.center,rotation:E.rotation,intensity:E.intensity}:i.background?i.background.isColor?[...i.background.toArray(),1]:i.background===i.environment&&M?M.map:ns(i.background,t.equirectTextures):void 0;const B=i.backgroundRotation,U=!!B&&(B.x!==0||B.y!==0||B.z!==0),D=i.backgroundIntensity??1;R instanceof dt&&(U||D!==1)&&(R={type:"Equirect",map:R,transform:U?i.matrix.clone().makeRotationFromEuler(B).elements.slice():void 0,intensity:D!==1?D:void 0});const I=t.background;Array.isArray(R)&&Array.isArray(I)&&pt(R,I)?R=I:R&&I&&!Array.isArray(R)&&!Array.isArray(I)&&!(R instanceof dt)&&!(I instanceof dt)&&R.type===I.type&&(pt(Ai(R).slice(1),Ai(I).slice(1))||Object.assign(I,R),R=I),t.background=R;const z=new Set(n.flatMap(C=>C.materials));for(const[C,$]of t.projectionVariants){for(const[G,F]of $)z.has(F.material)||$.delete(G);$.size||t.projectionVariants.delete(C)}return{background:R,meshes:n,lights:s}}function ss(i,e){if(!i||!e.getPolarAngle||!e.getAzimuthalAngle)return;i.parent?.updateWorldMatrix(!0,!1);const t=[i,e.update,i.parent,...i.position.toArray(),...i.quaternion.toArray(),...i.scale.toArray(),...i.up.toArray(),i.zoom,...i.parent?.matrixWorld.elements??[]];for(const[a,r]of Object.entries(e)){if(a.startsWith("_")||a==="state")continue;const n=r;n?.isVector3?t.push(a,...n.toArray()):(typeof r=="number"||typeof r=="boolean"||typeof r=="string")&&t.push(a,r)}return t}class jb extends Tb{_options;_shareStaticGeometry=!1;scene;_camera;_store=Xc();_disposed=!1;_started=!1;_gestureChanged=!1;_cameraState=[];_lastUpdate;_idleControlsState;_start=()=>{this._started=!0,this._gestureChanged=!1};_end=()=>{this._started=!1};constructor(e,t={}){super(e),this._options=t,t.scene&&(this.scene={meshes:[],lights:[]}),t.controls?.addEventListener("start",this._start),t.controls?.addEventListener("end",this._end)}update(){if(this._disposed)throw new Error("THREESync has been disposed");const e=performance.now(),t=this._options.controls,a=this._options.camera,r=this._lastUpdate===void 0?0:Math.max(0,(e-this._lastUpdate)/1e3),n=Math.min(.1,r);this._lastUpdate=e;let s=!1,o=!1;if(t&&this._options.updateControls!==!1){const c=ss(a,t);if(!((!this._started||!this._gestureChanged)&&!t.autoRotate&&c&&this._idleControlsState&&pt(c,this._idleControlsState))){this._idleControlsState=void 0;const f=a?.position.clone(),d=a?.quaternion.clone(),h=a?.zoom,p=t.target?.clone(),v=t.dampingFactor,m=t.enableDamping&&v!==void 0&&v>=0&&v<=1?1-Math.pow(1-v,r*60):void 0;m!==void 0&&(t.dampingFactor=m);try{s=!!t.update(n)}finally{m!==void 0&&(t.dampingFactor=v)}if(!this._started&&!t.autoRotate&&t.enableDamping&&f&&a&&t.target){const y=m?v/m:1,g=f.distanceTo(a.position)*y,_=Math.abs(Math.log(a.zoom/h))*y,b=g>0||a.zoom!==h||!!(c&&(!d.equals(a.quaternion)||!p.equals(t.target)));if((s||b)&&g<5e-4*a.position.distanceTo(t.target)&&_<5e-4){t.enableDamping=!1;try{t.update(0)}finally{t.enableDamping=!0}s=!1,o=!0}c&&(o||!s&&!b)&&(this._idleControlsState=ss(a,t))}else c&&!this._started&&!t.autoRotate&&!s&&(this._idleControlsState=ss(a,t))}}if(this._store.poseChanged=!1,this._options.scene&&this.scene){const c=Wb(this._options.scene,this._options,this._store,this._shareStaticGeometry);pt(this.scene.meshes,c.meshes)||(this.scene.meshes=c.meshes),pt(this.scene.lights,c.lights)||(this.scene.lights=c.lights),this.scene.background=c.background,this.engine.scene=this.scene}let l=!1;if(a){a.updateWorldMatrix(!0,!1);const c=Lh(a),u=Ai(c).slice(1);l=this._cameraState.length>0&&!pt(u,this._cameraState),this._cameraState=u,this._camera?this._camera.copy(c):this._camera=c,this.engine.camera=this._camera}this._started&&(s||l)&&(this._gestureChanged=!0),this.setActive(this._started&&this._gestureChanged||s||this._store.poseChanged||l&&!o)}dispose(){this._disposed||(this._options.controls?.removeEventListener("start",this._start),this._options.controls?.removeEventListener("end",this._end),this._store=Xc(),this._idleControlsState=void 0,this._disposed=!0,super.dispose())}}function Lh(i,e={}){const t=i.fov?new Pa({projection:"perspective",fov:i.fov,aspect:i.aspect,near:i.near,far:i.far}):new Pa({projection:"orthographic",left:i.left,right:i.right,bottom:i.bottom,top:i.top,near:i.near,far:i.far});i.updateWorldMatrix(!0,!1),t.zoom=i.zoom,t.transform=i.matrixWorld.elements.slice();const a=i;if(a.isPerspectiveCamera){a.focus>0&&(t.focusDistance=a.focus);const r=a.getFilmHeight();r>0&&(t.sensorHeight=r)}return e.fStop!==void 0&&(t.fStop=e.fStop),e.focusDistance!==void 0&&(t.focusDistance=e.focusDistance),e.metersPerUnit!==void 0&&(t.metersPerUnit=e.metersPerUnit),t}const Xt={samples:64,res:1,bounces:6};let Kc=Xt.samples;const os="./oidn/";let ye=null,za=!1;function Hb(){const i=ye?.hold;!ye||!ht||!i?.has||(za=!0,i.on=!0,i.canvas.style.transition="none",i.canvas.style.opacity="1")}function Vb(){if(!za)return;za=!1;const i=ye?.hold;i&&(i.on=!1,i.canvas.style.transition="none",i.canvas.style.opacity="0")}let ht=!1,Vi=()=>{};const Zc=8;function qb(i,e){const t=document.createElement("canvas");return t.className="mt-canvas",t.style.opacity="0",t.style.transition="opacity .3s ease-out",e.after(t),{canvas:t,ctx:t.getContext("2d"),has:!1,on:!1}}const Yb=[.01,.05,.1,.25,.5,.75,.9,.95,.99],Fr=33;let $s=[0,1,2].map(()=>Array.from({length:Fr},(i,e)=>Math.min(1,e/(Fr-1)*1.4))),ar=null;const Si=document.createElement("canvas");Si.width=64;Si.height=36;const Jc=Si.getContext("2d",{willReadFrequently:!0});function Qc(i){Jc.drawImage(i,0,0,Si.width,Si.height);const e=Jc.getImageData(0,0,Si.width,Si.height).data,t=e.length/4;return[0,1,2].map(a=>{const r=new Float32Array(t);for(let n=0;n<t;n++)r[n]=e[n*4+a]/255;return r.sort(),Yb.map(n=>r[Math.min(t-1,Math.floor(n*t))])})}function Xb(i,e){const t=[0,...i,1],a=[0,...e,1];for(let r=1;r<t.length;r++)t[r]<=t[r-1]&&(t[r]=t[r-1]+1e-4),a[r]=Math.max(a[r],a[r-1]);return Array.from({length:Fr},(r,n)=>{const s=n/(Fr-1);let o=1;for(;o<t.length-1&&t[o]<s;)o++;const l=tu((s-t[o-1])/(t[o]-t[o-1]),0,1),c=a[o-1]+l*(a[o]-a[o-1]);return tu(c,s*.8,Math.min(1,s*2.4))})}const eu="mt-preview-tone";let ls=[];function cs(){if(!ls.length){const i="http://www.w3.org/2000/svg",e=document.createElementNS(i,"svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.style.position="absolute";const t=document.createElementNS(i,"filter");t.id=eu,t.setAttribute("color-interpolation-filters","sRGB");const a=document.createElementNS(i,"feComponentTransfer");ls=["feFuncR","feFuncG","feFuncB"].map(r=>{const n=document.createElementNS(i,r);return n.setAttribute("type","table"),a.append(n),n}),t.append(a),e.append(t),document.body.append(e)}return ls.forEach((i,e)=>i.setAttribute("tableValues",$s[e].map(t=>t.toFixed(4)).join(" "))),`url(#${eu})`}function Kb(i,e){const t=i.hold,a=i.canvas,r=e===i.loop.preview,n=e===i.loop.final;if(a.style.filter=r?cs():"",r)ar=Qc(a);else if(n&&i.loop.final.converged&&ar){const l=Qc(a),c=ar;$s=$s.map((u,f)=>{const d=Xb(c[f],l[f]);return u.map((h,p)=>h*.5+d[p]*.5)}),ar=null,cs()}const s=i.loop.final,o=s._denoisedSamples??s.samples;if(za){if(r||n&&!s.converged&&o<Zc)return;za=!1}if(n&&!s.converged&&o<Zc){t.has&&!t.on&&(t.on=!0,t.canvas.style.transition="none",t.canvas.style.opacity="1");return}t.on&&(t.on=!1,t.canvas.style.transition=n?"opacity .3s ease-out":"none",t.canvas.style.opacity="0"),(t.canvas.width!==a.width||t.canvas.height!==a.height)&&(t.canvas.width=a.width,t.canvas.height=a.height),t.ctx.filter=r?cs():"none",t.ctx.drawImage(a,0,0),t.ctx.filter="none",t.has=!0}const tu=(i,e,t)=>Math.min(t,Math.max(e,i));function Oh(i,e,t,a,r){Kc=Xt.samples;const n=document.createElement("canvas");n.className="mt-canvas",n.style.visibility="hidden",i.prepend(n);const s=new vb({canvas:n}),o=t.clone(),l=()=>{t.updateMatrixWorld();const P=t.matrixWorld.elements,T=o.matrix.elements;(P.some((B,U)=>Math.abs(B-T[U])>1e-7)||o.fov!==t.fov||o.aspect!==t.aspect||o.near!==t.near||o.far!==t.far||o.zoom!==t.zoom||o.focus!==t.focus||o.filmGauge!==t.filmGauge)&&(o.copy(t,!1),o.matrix.copy(t.matrixWorld),o.matrixAutoUpdate=!1,o.updateMatrixWorld(!0))};o.matrixAutoUpdate=!1,o.matrix.copy(t.matrixWorld),o.updateMatrixWorld(!0);const c=new jb(s,{scene:e,camera:o,controls:a,updateControls:!1,convertMaterial:P=>P.isMeshStandardMaterial?void 0:null}),u=c.update.bind(c);c.update=r?()=>{if(l(),ht)return u();const P=r();try{u()}finally{P()}}:()=>{l(),u()};const f=Math.min(devicePixelRatio,2),d=new Bb(s,{sync:c,coalesceSceneUpdates:!0,preview:{resolutionScale:Xt.res,timeBudgetMs:40,adaptiveResolution:{targetFrameMs:40,minScale:.35},radianceCache:!0,maxSamples:1,bounces:Math.min(Xt.bounces,6),bevel:!1,denoiser:{type:"jnlm",schedule:"every-sample"}},final:{maxSamples:Xt.samples,bounces:Xt.bounces,resolutionScale:Xt.res,radianceCache:!0,clamping:20,batchSamples:!0,denoiser:{type:"jnlm",schedule:"progressive"}}}),h={engine:s,loop:d,sync:c,canvas:n,ready:!1,hold:qb(i,n),ro:new ResizeObserver(()=>v()),tDispose:()=>{},tWarm:()=>{}},p=s.display.present.bind(s.display);s.display.present=(P=>{const T=p(P);return T&&ht&&Kb(h,T),T});function v(){s.display.setSize(Math.max(1,Math.round(i.clientWidth*f)),Math.max(1,Math.round(i.clientHeight*f)))}h.ro.observe(i),v();const m=()=>{!h.ready&&d.samples>0&&(h.ready=!0,ht||d.stop()),ht&&Vi(d.status==="finished"?"실사 보기":`실사 ${tx(d.status)} · ${Math.round(d.samples/Kc*100)}%`)};d.on("status",m),d.on("sample",m),s.display.toneMapping="agx",s.display.toneMappingExposure=Dh*1.5,s.display.agxContrast=1.3,s.init().then(()=>{s.backend==="webgpu"&&(d.final.setDenoiser({type:"oidn",model:"standard",schedule:"every-sample",weightsBaseUrl:os}).catch(P=>console.warn("[MuTracer] OIDN",P)),d.preview?.setDenoiser({type:"oidn",model:"small",schedule:"every-sample",weightsBaseUrl:os}).catch(P=>console.warn("[MuTracer] OIDN",P)))}).catch(P=>Vi(`실사 보기를 시작하지 못했어요: ${P?.message??P}`));let y=null,g=!1,_=null,b=null;const x=()=>{if(b){try{b.td.dispose()}catch{}try{b.render.dispose()}catch{}b=null}};let w=!1;async function S(P=!1){const{TemporalDenoiser:T}=await Bt(async()=>{const{TemporalDenoiser:I}=await import("./temporal-DBdTSGWb.js").then(z=>z.t);return{TemporalDenoiser:I}},__vite__mapDeps([13,1,12,4]),import.meta.url);d.stop(),x(),y=null;let R=0,B="";const U=performance.now();let D=0;Nt.times=[];try{for(;;){const I=Math.max(1,Math.round(n.width*ot.scale)),z=Math.max(1,Math.round(n.height*ot.scale));if(!b||b.w!==I||b.h!==z){x();const j=new Hi(s,{width:I,height:z,maxSamples:ot.samples,bounces:6,bevel:!1,dispersionWavelengths:1,directLightCandidates:2}),Z=new T(s,{mode:"interactive",historyRadius:ot.history,denoiser:{type:"oidn",model:ot.model,weightsBaseUrl:os}});Z.attach(j),b={render:j,td:Z,w:I,h:z,i:0}}const C=performance.now();l();const $=Lh(o);y?y.copy($):y=$,await b.render.converge({samples:ot.samples,sampleSequenceOffset:b.i*ot.samples,camera:y}),b.i++;const G=performance.now();await b.td.push(b.render);const F=performance.now();for await(const j of b.td.drain()){if(P)continue;const Z=s.display.present(j);Nt.shown+=Z?1:0,Nt.drained++}if(D++,P){w=!0;break}D%10===0&&Vi("실사 · 움직이는 중"),Nt.times.push([Math.round(G-C),Math.round(F-G),Math.round(performance.now()-F)]),Nt.times.length>120&&Nt.times.shift();const X=o.matrix.elements.join();if(R=X===B?R+1:0,B=X,!g&&R>=2||!ht||!ot.on)break}}catch(I){console.warn("[MuTracer] 시간축 노이즈 제거 — 끄고 미리보기로",I),ot.on=!1,x()}finally{P?x():(Nt.frames=D,Nt.ms=performance.now()-U,Nt.plan=b?.td.plan??null),ht&&d.start()}}const M=()=>{g=!0,ot.on&&ht&&h.ready&&s.backend==="webgpu"&&!_&&(_=S().finally(()=>{_=null}))},E=()=>{g=!1};return h.tWarm=()=>{ot.on&&!w&&ht&&h.ready&&s.backend==="webgpu"&&!_&&d.status==="finished"&&(_=S(!0).finally(()=>{_=null}))},d.on("status",()=>h.tWarm()),a.addEventListener("start",M),a.addEventListener("end",E),h.tDispose=()=>{a.removeEventListener("start",M),a.removeEventListener("end",E),x()},d.start(),window.__mutracer={engine:s,sync:c,loop:d,temporal:()=>({cfg:ot,stats:Nt,running:!!_}),temporalCfg:ot},h}const ot={on:(()=>{try{return localStorage.getItem("planfit.mtTemporal")==="1"}catch{return!1}})(),samples:1,scale:1,history:8,model:"small"},Nt={frames:0,ms:0,plan:null,times:[],shown:0,drained:0};function Zb(i,e={}){Object.assign(ot,e,{on:i});try{localStorage.setItem("planfit.mtTemporal",i?"1":"0")}catch{}ye?.tWarm()}const Jb=()=>ot.on;let Dh=1;function Qb(i){Dh=i,ye&&(ye.engine.display.toneMappingExposure=i*1.5)}function ex(i,e,t,a,r){ye||(ye=Oh(i,e,t,a,r))}function Uh(i,e,t,a,r,n){Vi=r,ht=!0,ye||(ye=Oh(i,e,t,a)),ye.canvas.style.visibility="",ye.hold.canvas.style.visibility="";const s=ye.hold;n&&n.width>0&&(s.canvas.width=ye.canvas.width,s.canvas.height=ye.canvas.height,s.ctx.drawImage(n,0,0,s.canvas.width,s.canvas.height),s.has=!0,s.on=!0,s.canvas.style.transition="none",s.canvas.style.opacity="1"),ye.loop.start(),ye.loop.final.converged&&ye.engine.display.present(ye.loop.final),Vi(ye.ready?"실사 그리는 중…":"실사 준비 중… (처음 한 번만 조금 걸려요)")}function zh(){ht=!1,ye&&(ye.canvas.style.visibility="hidden",ye.hold.canvas.style.visibility="hidden",ye.hold.on=!1,ye.hold.has=!1,ye.hold.canvas.style.opacity="0",ye.canvas.style.filter="",ye.ready&&ye.loop.stop())}function kh(){if(!ye||ht)return;const i=ye;ye=null,i.ro.disconnect(),i.tDispose();for(const e of[()=>i.loop.dispose(),()=>i.sync.dispose(),()=>i.engine.dispose()])try{e()}catch(t){console.warn("[MuTracer] 정리",t)}i.canvas.remove(),i.hold.canvas.remove(),window.__mutracer?.engine===i.engine&&delete window.__mutracer}function tx(i){return{preparing:"장면 준비",compiling:"셰이더 준비",converging:"수렴 중",denoising:"노이즈 제거",finished:"완료",error:"오류",previewing:"미리보기"}[i]??i}function ix(i,e,t,a,r,n){Object.assign(Xt,i);const s=ht,o=Vi;ye&&(ht&&zh(),kh()),s&&Uh(e,t,a,r,o,n)}const kx=Object.freeze(Object.defineProperty({__proto__:null,RT:Xt,disposeMutracer:kh,hideMutracer:zh,holdForSceneChange:Hb,mutracerTemporalOn:Jb,prewarmMutracer:ex,releaseSceneHold:Vb,setMutracerExposure:Qb,setMutracerTemporal:Zb,setRealRender:ix,showMutracer:Uh},Symbol.toStringTag,{value:"Module"}));export{$e as $,Lp as A,Gi as B,Yv as C,vx as D,qi as E,kt as F,Yd as G,Jt as H,Be as I,j0 as J,W0 as K,px as L,va as M,Ux as N,ii as O,Ox as P,Mc as Q,Xt as R,Vv as S,Uu as T,Pu as U,jv as V,Hv as W,yi as X,Ga as Y,qv as Z,$f as _,Jv as a,Vm as a$,Zt as a0,Ar as a1,nf as a2,hx as a3,ul as a4,_s as a5,Qt as a6,ve as a7,dx as a8,_i as a9,q_ as aA,Y_ as aB,tr as aC,Ah as aD,je as aE,df as aF,ei as aG,bo as aH,tg as aI,xx as aJ,Wl as aK,jn as aL,_p as aM,Al as aN,Sx as aO,vp as aP,Ru as aQ,xa as aR,so as aS,oo as aT,lo as aU,Zr as aV,af as aW,rm as aX,Q_ as aY,Ss as aZ,ag as a_,Fs as aa,fx as ab,O0 as ac,Fl as ad,yp as ae,cy as af,uy as ag,Yi as ah,j_ as ai,fy as aj,vr as ak,Ft as al,Wd as am,yx as an,ay as ao,Mo as ap,Ae as aq,yy as ar,by as as,iy as at,ry as au,fm as av,Z_ as aw,X_ as ax,H_ as ay,V_ as az,Ix as b,zu as b$,ig as b0,nm as b1,Zl as b2,hm as b3,Vl as b4,Dx as b5,Ll as b6,ty as b7,Nl as b8,vs as b9,Jl as bA,zy as bB,gd as bC,hg as bD,Ce as bE,Op as bF,Kt as bG,Ns as bH,Ir as bI,yl as bJ,gx as bK,mx as bL,rr as bM,Tr as bN,Io as bO,Rt as bP,Mb as bQ,dt as bR,Na as bS,Vt as bT,jd as bU,li as bV,lt as bW,ku as bX,Ma as bY,Bn as bZ,xl as b_,dm as ba,my as bb,Hf as bc,fp as bd,Vf as be,_t as bf,Rl as bg,Rp as bh,g0 as bi,Bp as bj,v0 as bk,As as bl,ng as bm,Rf as bn,F0 as bo,_x as bp,mg as bq,rx as br,nd as bs,cx as bt,lx as bu,sx as bv,ox as bw,nx as bx,Vg as by,jg as bz,Rg as c,si as c0,Bu as c1,Zs as c2,It as c3,Vr as c4,us as c5,ux as c6,U_ as c7,t_ as c8,I_ as c9,Cx as cA,Ex as cB,Ax as cC,_b as cD,xb as cE,Sb as cF,wb as cG,yb as cH,bb as cI,$o as cJ,Eb as cK,kx as cL,v_ as ca,g_ as cb,R_ as cc,b_ as cd,P_ as ce,Rv as cf,Tv as cg,Ec as ch,mh as ci,ct as cj,a_ as ck,lh as cl,m_ as cm,ph as cn,y_ as co,Lv as cp,Fv as cq,Px as cr,z_ as cs,Rx as ct,Wt as cu,ms as cv,at as cw,nr as cx,Tx as cy,wx as cz,Bx as d,St as e,Us as f,zx as g,Ef as h,bi as i,Kg as j,qu as k,br as l,mr as m,K0 as n,Ni as o,bx as p,pa as q,Lx as r,Mx as s,Mg as t,Yg as u,Yu as v,da as w,Sa as x,co as y,Tu as z};
