import{p as sa,s as na,T as M,h as la,t as ca,A as fa,v as da,k as ua,l as ke,n as ma,O as Q,o as Re,q as Ie,w as Oe,x as ut,y as pa,z as ha,U as va,B as mt,D as ga,I as P,E as Qe,F as V,G as _a,H as He,J as xa,K as ba,L as ya,M as ve,N as Ft,P as Sa,Q as pt,S as ht,V as Ea,W as Aa,X as kt,Y as Le,Z as Ta,_ as Pa,$ as Ma,a0 as Ra,a1 as Ia,a2 as Oa,a3 as ge,a4 as wa,a5 as Ca,a6 as La,a7 as ee,a8 as Ba,a9 as Ht,aa as Na,ab as vt,ac as Da,ad as za,ae as F,af as Ua,ag as Fa,ah as gt,ai as ka,aj as Ha,ak as Wa,al as Ga,am as Va,an as We,ao as _t,ap as ja,e as Ge,aq as R,ar as qa,as as $a,at as Xa,au as Za,av as Ja,aw as Ya,ax as Ka,ay as Qa,az as ei,aA as ti,aB as ai,aC as xt,aD as ii,aE as bt,aF as ri,aG as oi,aH as si,aI as Ve,aJ as ni,aK as li,aL as yt,aM as pe,aN as St,aO as ci,aP as fi,aQ as di,aR as ui,aS as mi,aT as pi,aU as hi,aV as vi,aW as gi,aX as _i,aY as xi,aZ as bi,a_ as yi,a$ as Si,b0 as Ei,b1 as Ai,b2 as Et,b3 as Ti,b4 as At,b5 as Pi,b6 as Tt,b7 as Mi,b8 as Pt,b9 as Ri,ba as Ii,i as Mt,m as Rt,f as It,bb as Oi,bc as Ot,bd as wi,be as Ci,bf as ce,bg as Li,bh as Bi,bi as Ni,bj as Di,bk as zi,bl as Ui,bm as Fi,bn as ki,bo as Hi,bp as Wi,bq as Gi,br as Wt,bs as Vi,bt as ji,bu as we,bv as je,bw as qi,bx as $i,by as Xi,bz as Zi,bA as wt,bB as Ji,bC as Yi,bD as Ki,bE as Qi,bF as er,bG as Ct,bH as Lt,bI as Bt}from"./mutracer-ByY8xMFu.js";import{FragmentShader as N,Shader as n,FrameBuffer as Be,WebGLProgramBindings as qe,glsl as b,createShaderMixin as xe}from"./webgl-Dyk7PXly.js";import{T as tr,G as ar,R as ir,I as rr,S as or}from"./skyModel-BVtnrVyv.js";import"./devlog-C8qsP1v-.js";function Nt(){var o=new Float32Array(9);return o[0]=1,o[4]=1,o[8]=1,o}function sr(o,e){var t=e[0],a=e[1],i=e[2],r=e[3],l=e[4],c=e[5],s=e[6],m=e[7],u=e[8],f=e[9],p=e[10],x=e[11],S=e[12],v=e[13],g=e[14],E=e[15],y=t*c-a*l,T=t*s-i*l,z=t*m-r*l,j=a*s-i*c,W=a*m-r*c,A=i*m-r*s,X=u*v-f*S,ie=u*g-p*S,I=u*E-x*S,re=f*g-p*v,q=f*E-x*v,G=p*E-x*g,B=y*G-T*q+z*re+j*I-W*ie+A*X;return B?(B=1/B,o[0]=(c*G-s*q+m*re)*B,o[1]=(s*I-l*G-m*ie)*B,o[2]=(l*q-c*I+m*X)*B,o[3]=(i*q-a*G-r*re)*B,o[4]=(t*G-i*I+r*ie)*B,o[5]=(a*I-t*q-r*X)*B,o[6]=(v*A-g*W+E*j)*B,o[7]=(g*z-S*A-E*T)*B,o[8]=(S*W-v*z+E*y)*B,o):null}function nr(o,e,t=[],a=[],i=[]){return sa(o,e,r=>t[r],r=>a[r],r=>i[r])}const lr=new N({name:"AOV display",outputs:["color"],uniforms:{geometry:n.uniform("sampler2D"),position:n.uniform("sampler2D"),diffuse:n.uniform("sampler2D"),specular:n.uniform("sampler2D"),identity:n.uniform("usampler2D"),motion:n.uniform("sampler2D"),normalDepth:n.uniform("sampler2D"),centerPosition:n.uniform("sampler2D"),kind:n.uniform("int"),samples:n.uniform("float"),mapping:n.uniform("vec4"),idComponent:n.uniform("int")},main:`
uint CM(uint v){
v=(v^(v>>16u))*0x7feb352du;
v=(v^(v>>15u))*0x846ca68bu;
return v^(v>>16u);
}
vec3 srgb(vec3 rgb){
return mix(1.055*pow(max(rgb,vec3(0.0)),vec3(1.0/2.4))-0.055,
12.92*rgb,lessThanEqual(rgb,vec3(0.0031308)));
}
void main(){
ivec2 p=ivec2(gl_FragCoord.xy);
vec4 point=texelFetch(position,p,0),g=texelFetch(geometry,p,0);
float inv=1.0/max(point.w,1.0),alpha=point.w/max(samples,1.0);
vec3 color=vec3(0.0);
if(kind==0){
color=vec3(clamp((g.x*inv-mapping.x)/(mapping.y-mapping.x),0.0,1.0));
}else if(kind==1){
color=clamp(point.xyz*inv/mapping.z*.5+.5,0.0,1.0);
}else if(kind==2){
color=clamp(g.yzw*inv,0.0,1.0);
}else if(kind==3||kind==4){
vec4 r=kind==3?texelFetch(diffuse,p,0):texelFetch(specular,p,0);
alpha=r.w/max(samples,1.0);
color=srgb(clamp(r.xyz/max(r.w,1.0),0.0,1.0));
}else if(kind==5){
uvec4 ids=texelFetch(identity,p,0);
alpha=ids.x==0xffffffffu?0.0:1.0;
uint h=CM(ids[idComponent]);
color=.2+.8*vec3(float(h&255u),float((h>>8u)&255u),
float((h>>16u)&255u))/255.0;
}else if(kind>=9){
vec4 nd=texelFetch(normalDepth,p,0),cp=texelFetch(centerPosition,p,0);
alpha=cp.w;
if(kind==9)color=clamp(nd.xyz*.5+.5,0.0,1.0);
else if(kind==10)color=vec3(clamp((nd.w-mapping.x)/(mapping.y-mapping.x),0.0,1.0));
else color=clamp(cp.xyz/mapping.z*.5+.5,0.0,1.0);
}else{
vec4 m=texelFetch(motion,p,0);
alpha=m.w!=0.0?1.0:0.0;
float magnitude=length(m.xy),hue=0.0;
if(magnitude>0.0)hue=fract(atan(m.y,m.x)/6.28318530718+1.0);
vec3 v=abs(fract(vec3(hue)+vec3(0.0,2.0/3.0,1.0/3.0))*6.0-3.0);
color=clamp(v-1.0,0.0,1.0)*clamp(magnitude/mapping.w,0.0,1.0);
}
if(alpha<=0.0)color=vec3(0.0);
out_color=vec4(color,clamp(alpha,0.0,1.0));
}`});class L{_renderer;_bindings;_sourceShader;_outputs;_frameBuffer=new Be;_outputTextures={};_targetOutputs=new Map;useTarget(e){let t=this._targetOutputs.get(e);t||this._targetOutputs.set(e,t={}),this._outputTextures=t}_outputParams={};_reserveCapacity=!1;_capacityWidth=1;_capacityHeight=1;_width=1;_height=1;_renderToScreen=!1;constructor(e,t,a){this._renderer=t,this._sourceShader=a.shader,this._bindings=new qe(this._samplingShader(a.shader)),this._outputs=a.outputs||a.shader.outputs,this.setOutputParams(Object.fromEntries(this._outputs.map(i=>[i,a.outputParams?.[i]||{}])))}setShader(e,t=[],a=[]){const i={...e.uniforms,...this._bindings.uniforms},r={...e.defines,...this._bindings.defines};for(const l of t)delete i[l];for(const l of a)delete r[l];this._sourceShader=e,this._bindings=new qe(this._samplingShader(e,this._reserveCapacity,i,r))}reserveCapacity(){this._reserveCapacity||(this._reserveCapacity=!0,this._bindings=new qe(this._samplingShader(this._sourceShader,!0,this._bindings.uniforms,this._bindings.defines)))}_samplingShader(e,t=!1,a=e.uniforms,i=e.defines){const r=Object.keys(e.uniforms).filter(c=>e.uniforms[c].type==="sampler2D");if(a={...a},t)for(const c of r)a[`${c}RegionSize`]={type:"ivec2",value:[1,1]};const l=new N({name:e.name,outputs:e.outputs,outputTypes:e.outputTypes,defines:i,uniforms:a,includes:[{defines:{},uniforms:{},main:"",functions:[()=>na(r,t),...e.functions]}],main:e.main});return l.parallelCompile=e.parallelCompile,l}setSize(e,t){this._width===e&&this._height===t||(this._width=Math.max(1,e),this._height=Math.max(1,t),this._capacityWidth=Math.max(this._capacityWidth,this._width),this._capacityHeight=Math.max(this._capacityHeight,this._height),this.setUniform("viewportSize",[this._width,this._height]))}setOutputs(e){for(const t of this._outputs)e.includes(t)||(this._outputTextures[t]?.dispose(this._renderer.gl),delete this._outputTextures[t]);this._outputs.splice(0,this._outputs.length,...e)}setOutputParams(e){this._outputParams=e}setRenderToScreen(e=!0){this._renderToScreen=e}setUniform(e,t){return this._bindings.set(e,t)}setUniforms(e){this._bindings.setUniforms(e)}getUniform(e){return this._bindings.get(e)}setDefines(e){let t=!1;for(const[a,i]of Object.entries(e)){const r=this._bindings.defines[a];i?r!==i&&(this._bindings.setDefine(a,i),t=!0):a in this._bindings.defines&&(this._bindings.deleteDefine(a),t=!0)}return t}_retainedOutputs=new Set;retainOutput(e){Object.values(this._outputTextures).includes(e)&&this._retainedOutputs.add(e)}releaseOutput(e){this._retainedOutputs.delete(e)&&(Object.values(this._outputTextures).includes(e)||e.dispose(this._renderer.gl))}loadDiagnosticOutputs(e){for(const t of Object.keys(e))this._outputTextures[t]?.dispose(this._renderer.gl),this._outputTextures[t]=e[t]}getOutput(e){return this._outputTextures[e]}_prepareOutputs(e){const t=this._renderer.gl;for(const a of this._outputs){const i=e?.[a],r=this._outputTextures[a],l=r&&this._retainedOutputs.has(r)&&(r.width!==this._width||r.height!==this._height),c=i||(l?new M(this._outputParams[a]):void 0)||this._outputTextures[a]||new M(this._outputParams[a]);c.ensureStorage(t,this._reserveCapacity?this._capacityWidth:this._width,this._reserveCapacity?this._capacityHeight:this._height,this._outputParams[a]),this._outputTextures[a]=c,la(c,this._width,this._height)}}isProgramReady(e){return e&&this._bindings.setUniforms(e),this._renderer.isProgramCompiled(this._bindings.getProgram(this._renderer))}createPass(e,t,a={}){const i=this._renderer,r=i.gl;this._renderToScreen?r.bindFramebuffer(r.FRAMEBUFFER,null):(this._prepareOutputs(t),this._frameBuffer.bind(i,this._outputs.map(c=>this._outputTextures[c])));const l=a.viewport||{x:0,y:0,width:this._width,height:this._height};if(i.setViewport(l.x,l.y,l.width,l.height),a.clear&&(r.disable(r.SCISSOR_TEST),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT)),a.scissor?(r.enable(r.SCISSOR_TEST),r.scissor(a.scissor.x,a.scissor.y,a.scissor.width,a.scissor.height)):r.disable(r.SCISSOR_TEST),this._reserveCapacity)for(const[c,s]of Object.entries(e)){const m=ca(s);this.setUniform(`${c}RegionSize`,[m.width,m.height])}return this._bindings.setUniforms(e),this._bindings.bind(i)?(r.disable(r.DEPTH_TEST),a.blend?(r.enable(r.BLEND),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ONE)):r.disable(r.BLEND),r.drawArrays(r.TRIANGLES,0,3),r.disable(r.SCISSOR_TEST),!0):(r.disable(r.SCISSOR_TEST),!1)}releaseTarget(e){const t=this._targetOutputs.get(e);if(t){this._targetOutputs.delete(e);for(const a of Object.values(t))a.dispose(this._renderer.gl);t===this._outputTextures&&(this._outputTextures={})}}getMemoryBytes(e){const t=e?this._targetOutputs.get(e)??{}:this._outputTextures;return Array.from(new Set([...Object.values(t),...this._retainedOutputs])).reduce((a,i)=>a+i.getMemoryBytes(),0)}dispose(){const e=this._renderer.gl;Array.from(new Set([this._outputTextures,...this._targetOutputs.values()])).flatMap(t=>Object.values(t)).forEach(t=>t.dispose(e)),this._retainedOutputs.forEach(t=>t.dispose(e)),this._retainedOutputs.clear(),this._frameBuffer.dispose(this._renderer)}}async function cr(o,e,t,a){const i=o.createBuffer();if(!i)throw new Error("Unable to allocate depth readback buffer.");let r=null;const l=new Float32Array(e*t*4),c=o.getParameter(o.PIXEL_PACK_BUFFER_BINDING);try{if(o.bindBuffer(o.PIXEL_PACK_BUFFER,i),o.bufferData(o.PIXEL_PACK_BUFFER,l.byteLength,o.STREAM_READ),o.readPixels(0,0,e,t,o.RGBA,o.FLOAT,0),o.bindBuffer(o.PIXEL_PACK_BUFFER,c),r=o.fenceSync(o.SYNC_GPU_COMMANDS_COMPLETE,0),!r)throw new Error("Unable to create depth readback fence.");o.flush();const s=performance.now();return await new Promise((m,u)=>{let f;const p=v=>{clearTimeout(f),a.removeEventListener("abort",x),v?u(v):m()},x=()=>p(new Error("Depth query cancelled.")),S=()=>{if(a.aborted){x();return}const v=o.clientWaitSync(r,0,0);v===o.WAIT_FAILED||o.isContextLost()?p(new Error("Depth readback failed.")):v===o.ALREADY_SIGNALED||v===o.CONDITION_SATISFIED?p():performance.now()-s>5e3?p(new Error("Depth readback timed out.")):f=setTimeout(S,16)};a.addEventListener("abort",x,{once:!0}),f=setTimeout(S,0)}),o.bindBuffer(o.PIXEL_PACK_BUFFER,i),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,l),l}finally{o.bindBuffer(o.PIXEL_PACK_BUFFER,c),r&&o.deleteSync(r),o.deleteBuffer(i)}}function _e(o,e,t,a){const i=a?new Uint8Array(e*t*4):new Float32Array(e*t*4);o.readPixels(0,0,e,t,o.RGBA,a?o.UNSIGNED_BYTE:o.FLOAT,i);const r=new Float32Array(i.length);for(let l=0;l<t;l++)for(let c=0;c<e*4;c++)r[l*e*4+c]=i[(t-l-1)*e*4+c]/(a?255:1);return r}const fr=["geometry","position","diffuse","specular"];class dr{renderer;displayPass;history=new fa;width=0;height=0;samples=0;centerReady=!1;primary;frame;accumulation=[];previousCenter;center;scene=new M({type:5125,minFilter:9728,magFilter:9728});constructor(e){this.renderer=e}reset(){if(this.centerReady){const e=this.previousCenter;this.previousCenter=this.center,this.center=e}this.samples=0,this.centerReady=!1,this.frame=void 0}resize(e,t,a=!1){if(e===this.width&&t===this.height){if(a===!!this.primary)return;if(this.reset(),a){const r={width:e,height:t,type:5126,minFilter:9728,magFilter:9728};this.primary={normalDepth:new M(r),centerPosition:new M(r)}}else{const r=this.renderer.gl;this.primary?.normalDepth.dispose(r),this.primary?.centerPosition.dispose(r),this.primary=void 0}return}this.dispose(),this.history.clear(),this.reset(),this.width=e,this.height=t;const i={width:e,height:t,type:5126,minFilter:9728,magFilter:9728};for(let r=0;r<2;r++)this.accumulation.push(Object.fromEntries(fr.map(l=>[l,new M(i)])));this.previousCenter={id:new M({...i,type:5125}),motion:new M(i)},this.center={id:new M({...i,type:5125}),motion:new M(i)},a&&(this.primary={normalDepth:new M(i),centerPosition:new M(i)})}setScene(e){const t=Math.min(1024,Math.max(1,Math.ceil(e.length/4))),a=Math.ceil(e.length/(t*4)),i=new Uint32Array(t*a*4);i.set(e),this.scene.source={data:i,width:t,height:a}}visualize(e,t){if(!this.samples||!this.center)throw new Error("AOV output is not ready");da(t),this.displayPass??=new L("AOV display",this.renderer,{shader:lr,outputs:["color"]});const a=this.displayPass;return a.setSize(this.width,this.height),a.setUniforms({kind:ke(e),samples:this.samples,mapping:[...t.depthRange,t.positionScale,t.motionScale],idComponent:ua.indexOf(t.idComponent)}),a.createPass({...this.accumulation[(this.samples-1)%2],identity:this.center.id,motion:this.center.motion,normalDepth:this.primary?.normalDepth??this.center.motion,centerPosition:this.primary?.centerPosition??this.center.motion}),a.getOutput("color")}async read(e){const t=this.renderer.gl,a=new Be,i=this.width,r=this.height;try{const l=this.accumulation[(this.samples-1)%2],c=e==="depth"||e==="roughness"?"geometry":ke(e)===3?"diffuse":ke(e)===4?"specular":"position";if(a.bind(this.renderer,[e==="id"?this.center.id:e==="motion"?this.center.motion:e==="centerPosition"?this.primary.centerPosition:e==="centerNormal"||e==="centerDepth"?this.primary.normalDepth:l[c]]),e==="id"){const u=new Uint32Array(i*r*4),f=new Uint32Array(u.length);t.readPixels(0,0,i,r,t.RGBA_INTEGER,t.UNSIGNED_INT,u);for(let p=0;p<r;p++)f.set(u.subarray((r-1-p)*i*4,(r-p)*i*4),p*i*4);return{width:i,height:r,data:f}}const s=_e(t,i,r,!1);if(e==="centerPosition")return{width:i,height:r,data:s};if(e==="centerNormal"||e==="centerDepth"){a.bind(this.renderer,[this.primary.centerPosition]);const u=_e(t,i,r,!1);for(let f=0;f<s.length;f+=4)e==="centerDepth"?s.set([s[f+3],0,0,u[f+3]],f):s[f+3]=u[f+3];return{width:i,height:r,data:s}}if(e==="motion"){for(let u=0;u<s.length;u+=4){const f=s[u+3];s[u+2]=f,s[u+3]=f!==0?3:0}return{width:i,height:r,data:s}}a.bind(this.renderer,[l.position]);const m=_e(t,i,r,!1);for(let u=0;u<i*r;u++){const f=u*4,p=m[f+3],x=p>0?1/p:0,S=p/Math.max(1,this.samples);if(e==="depth")s.set([s[f]*x,0,0,S],f);else if(e==="roughness")s.set([s[f+1]*x,s[f+2]*x,s[f+3]*x,S],f);else if(e==="position")s.set([s[f]*x,s[f+1]*x,s[f+2]*x,S],f);else{const v=s[f+3],g=v>0?1/v:0;s.set([s[f]*g,s[f+1]*g,s[f+2]*g,v/Math.max(1,this.samples)],f)}}return{width:i,height:r,data:s}}finally{a.dispose(this.renderer)}}get bytes(){return this.width*this.height*(192+(this.primary?32:0)+(this.displayPass?4:0))+this.scene.width*this.scene.height*16}dispose(){this.displayPass?.dispose(),this.displayPass=void 0;const e=this.renderer.gl;for(const t of this.accumulation)for(const a of Object.values(t))a.dispose(e);this.accumulation.length=0,this.center?.id.dispose(e),this.center?.motion.dispose(e),this.center=void 0,this.primary?.normalDepth.dispose(e),this.primary?.centerPosition.dispose(e),this.primary=void 0,this.previousCenter?.id.dispose(e),this.previousCenter?.motion.dispose(e),this.previousCenter=void 0,this.scene.dispose(e)}}class ur{renderer;readFrameBuffer=new Be;drawFrameBuffer=new Be;constructor(e){this.renderer=e}copy(e,t,a,i){i??=new M({type:e.storageType});const r=this.renderer.gl;i.ensureStorage(r,t,a,{type:e.storageType}),this.readFrameBuffer.bind(this.renderer,[e],r.READ_FRAMEBUFFER),this.drawFrameBuffer.bind(this.renderer,[i],r.DRAW_FRAMEBUFFER),(e.width<t||e.height<a)&&(r.disable(r.SCISSOR_TEST),r.clearColor(0,0,0,0),r.clear(r.COLOR_BUFFER_BIT));const l=Math.min(t,e.width),c=Math.min(a,e.height);return r.blitFramebuffer(0,0,l,c,0,0,l,c,r.COLOR_BUFFER_BIT,r.NEAREST),i}dispose(){this.readFrameBuffer.dispose(this.renderer),this.drawFrameBuffer.dispose(this.renderer)}}function mr(o,e,t){const a=ma(o,e,t,4096),i=a.emissiveTexels+a.choiceCount,r=new Float32Array(Math.max(1,i+a.choiceCount)*4);r.set(a.lightData.subarray(0,i*4));const l=new Int32Array(r.buffer);for(let c=0;c<a.choiceCount;c++){const s=l[(a.emissiveTexels+c)*4+2],m=l[(a.emissiveTexels+c)*4+3];r[(i+c)*4]=s===1?a.environmentPmf:s===2?a.analyticPmfs[m]:e[m].selectionPmf}return{...a,data:r,pmfOffset:i}}const Gt=b`
const int OPENPBR_LOBE_FUZZ=0;
const int OPENPBR_LOBE_COAT=1;
const int OPENPBR_LOBE_METAL=2;
const int OPENPBR_LOBE_SPECULAR=3;
const int OPENPBR_LOBE_TRANSMISSION=4;
const int OPENPBR_LOBE_DIFFUSE=5;
const int OPENPBR_LOBE_SUBSURFACE=6;
const int OPENPBR_LOBE_COUNT=7;

struct OpenPbrBasis{
vec3 tangent;
vec3 bitangent;
vec3 normal;
};

struct OpenPbrPreparedBsdf{
OpenPbrResolvedMaterial material;
OpenPbrBasis basis;
OpenPbrBasis coatBasis;
bool directionFrames;
#ifdef USE_COAT_NORMAL_FRAMES
vec3 coatViewLocal;
#endif
vec3 viewLocal;
vec3 diffuseColor;
float specularEtaTOverEtaI;
float refractionEtaTOverEtaI;
float transmissionReflectionIor;
float thinFilmExteriorIor;
float thinFilmBaseIor;
float specularAlpha;
float diffuseSpecularEnergyCompensation;
vec3 coatBaseScale;
vec3 metalMsScale;
float metalMsFactor;
float metalMsProbability;

vec3 dielectricMsReflectionScale;
vec3 dielectricMsTransmissionScale;
float dielectricMsViewLoss;
float dielectricMsReflectionRatio;
float dielectricMsProbability;

float weights[OPENPBR_LOBE_COUNT];
float probabilities[OPENPBR_LOBE_COUNT];
};

float aA(vec3 color){
return dot(color,vec3(0.212671,0.715160,0.072169));
}

float bJ(float bn){
float value=(bn-1.0)/(bn+1.0);
return value*value;
}

float aX(
float bn,
float specularWeight
){
float Bd=min(
bJ(bn)*specularWeight,
0.9999
);
float Bh=sqrt(Bd);
float ob=(1.0+Bh)/(1.0-Bh);
return bn<1.0?1.0/ob:ob;
}

float ae(float cL,float relativeIor){
if(abs(relativeIor-1.0)<1e-6){
return 0.0;
}
return sampling_dielectric_fresnel(cL,relativeIor);
}

float aB(float ior){
if(ior<1.0){
return 15.0-((1.0/ior-1.0)/1.5)*15.0;
}
return 16.0+((ior-1.0)/1.5)*15.0;
}

float F(int Ac,int row){
return texelFetch(openPbrEnergyLut,ivec2(Ac,row),0).r;
}

float gU(
float ef,
float bR,
float jn
){
float bp=clamp(ef,0.0,31.0);
float aG=clamp(bR,0.0,31.0);
float bm=clamp(jn,0.0,31.0);
int er=int(floor(bp));
int aL=int(floor(aG));
int cT=int(floor(bm));
int ior1=min(er+1,31);
int alpha1=min(aL+1,31);
int cosine1=min(cT+1,31);
float ct=bp-float(er);
float cJ=aG-float(aL);
float mZ=bm-float(cT);

float Ej=F(cT,er*32+aL);
float v001=F(cosine1,er*32+aL);
float Ek=F(cT,er*32+alpha1);
float v011=F(cosine1,er*32+alpha1);
float El=F(cT,ior1*32+aL);
float v101=F(cosine1,ior1*32+aL);
float Em=F(cT,ior1*32+alpha1);
float v111=F(cosine1,ior1*32+alpha1);
float v00=mix(Ej,El,ct);
float v01=mix(v001,v101,ct);
float v10=mix(Ek,Em,ct);
float v11=mix(v011,v111,ct);
return mix(
mix(v00,v10,cJ),
mix(v01,v11,cJ),
mZ
);
}

float hx(float ef,float bR){
float bp=clamp(ef,0.0,31.0);
float aG=clamp(bR,0.0,31.0);
int er=int(floor(bp));
int aL=int(floor(aG));
int ior1=min(er+1,31);
int alpha1=min(aL+1,31);
float ct=bp-float(er);
float cJ=aG-float(aL);
float v00=F(aL,1024+er);
float v01=F(alpha1,1024+er);
float v10=F(aL,1024+ior1);
float v11=F(alpha1,1024+ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

float eH(
float ef,
float bR,
float jn
){
float bp=clamp(ef,0.0,31.0);
float aG=clamp(bR,0.0,31.0);
float bm=clamp(jn,0.0,31.0);
int er=int(floor(bp));
int aL=int(floor(aG));
int cT=int(floor(bm));
int ior1=min(er+1,31);
int alpha1=min(aL+1,31);
int cosine1=min(cT+1,31);
float ct=bp-float(er);
float cJ=aG-float(aL);
float mZ=bm-float(cT);

float Ej=F(cT, ${Q} +er*32+aL);
float v001=F(cosine1, ${Q} +er*32+aL);
float Ek=F(cT, ${Q} +er*32+alpha1);
float v011=F(cosine1, ${Q} +er*32+alpha1);
float El=F(cT, ${Q} +ior1*32+aL);
float v101=F(cosine1, ${Q} +ior1*32+aL);
float Em=F(cT, ${Q} +ior1*32+alpha1);
float v111=F(cosine1, ${Q} +ior1*32+alpha1);
float v00=mix(Ej,El,ct);
float v01=mix(v001,v101,ct);
float v10=mix(Ek,Em,ct);
float v11=mix(v011,v111,ct);
return mix(
mix(v00,v10,cJ),
mix(v01,v11,cJ),
mZ
);
}

float eG(float ef,float bR){
float bp=clamp(ef,0.0,31.0);
float aG=clamp(bR,0.0,31.0);
int er=int(floor(bp));
int aL=int(floor(aG));
int ior1=min(er+1,31);
int alpha1=min(aL+1,31);
float ct=bp-float(er);
float cJ=aG-float(aL);
float v00=F(aL, ${Re} +er);
float v01=F(alpha1, ${Re} +er);
float v10=F(aL, ${Re} +ior1);
float v11=F(alpha1, ${Re} +ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

float fi(float ef,float bR){
float bp=clamp(ef,0.0,31.0);
float aG=clamp(bR,0.0,31.0);
int er=int(floor(bp));
int aL=int(floor(aG));
int ior1=min(er+1,31);
int alpha1=min(aL+1,31);
float ct=bp-float(er);
float cJ=aG-float(aL);
float v00=F(aL, ${Ie} +er);
float v01=F(alpha1, ${Ie} +er);
float v10=F(aL, ${Ie} +ior1);
float v11=F(alpha1, ${Ie} +ior1);
return mix(
mix(v00,v10,ct),
mix(v01,v11,ct),
cJ
);
}

float aS(float ior,float alpha,float cosine){
return eH(aB(ior),sqrt(alpha)*31.0,cosine*31.0);
}
float aV(float ior,float alpha){
return eG(aB(ior),sqrt(alpha)*31.0);
}
float cc(float ior,float alpha){
return fi(aB(ior),sqrt(alpha)*31.0);
}

float aN(float alpha,float cosine){
float jD=clamp(sqrt(alpha)*31.0,0.0,31.0);
float bm=clamp(cosine*31.0,0.0,31.0);
int r0=int(floor(jD));
int c0=int(floor(bm));
int r1=min(r0+1,31);
int c1=min(c0+1,31);
return mix(
mix(F(c0, ${Oe} +r0),F(c1, ${Oe} +r0),fract(bm)),
mix(F(c0, ${Oe} +r1),F(c1, ${Oe} +r1),fract(bm)),
fract(jD));
}

float cF(float alpha){
float index=clamp(sqrt(alpha)*31.0,0.0,31.0);
int i0=int(floor(index));
return mix(F(i0, ${ut}),
F(min(i0+1,31), ${ut}),fract(index));
}

float aU(float value,float ior){
if(ior>2.5||ior<0.4){
float CY=bJ(2.5);
float progress=(bJ(ior)-CY)/(1.0-CY);
return(1.0-progress)*value;
}
return value;
}

float aq(
float ior,
float alpha,
float cosine
){
float value=gU(
aB(ior),
sqrt(alpha)*31.0,
cosine*31.0
);
return aU(value,ior);
}

float cu(float ior,float alpha){
float value=hx(
aB(ior),
sqrt(alpha)*31.0
);
return aU(value,ior);
}

vec3 openpbr_to_world(OpenPbrBasis basis,vec3 direction){
return direction.x*basis.tangent
+direction.y*basis.bitangent
+direction.z*basis.normal;
}

vec3 openpbr_to_local(OpenPbrBasis basis,vec3 direction){
return vec3(
dot(direction,basis.tangent),
dot(direction,basis.bitangent),
dot(direction,basis.normal)
);
}

OpenPbrBasis fX(
vec3 aQ,
vec3 normal,
float anisotropy
){
OpenPbrBasis basis;
basis.normal=normal;
basis.tangent=vec3(0.0);
#ifdef USE_TANGENT
basis.tangent=aQ;
#endif
if(dot(basis.tangent,basis.tangent)<0.001||anisotropy<=0.0){
sampling_orthonormal_basis(normal,basis.tangent,basis.bitangent);
}
else{
basis.bitangent=normalize(cross(normal,basis.tangent));
basis.tangent=normalize(cross(basis.bitangent,normal));
}
return basis;
}

float mi(
float av,
float ah,
float J,
float aa
){
return(av*J-ah*aa)
/(av*J+ah*aa);
}

float mh(
float av,
float ah,
float J,
float aa
){
return(ah*J-av*aa)
/(av*aa+ah*J);
}

float ie(
float av,
float ah,
float J,
float aa
){
return 2.0*av*J
/(av*J+ah*aa);
}

float hZ(
float av,
float ah,
float J,
float aa
){
return 2.0*av*J
/(av*aa+ah*J);
}

vec2 aR(vec2 a,vec2 b){
return vec2(a.x*b.x-a.y*b.y,a.x*b.y+a.y*b.x);
}

vec2 aY(vec2 a,vec2 b){
float denominator=max(dot(b,b),1e-9);
return vec2(
(a.x*b.x+a.y*b.y)/denominator,
(a.y*b.x-a.x*b.y)/denominator
);
}

vec2 jw(vec2 value){
float magnitude=length(value);
float AZ=sqrt(max(0.0,0.5*(magnitude+value.x)));
float fT=sqrt(max(0.0,0.5*(magnitude-value.x)));
return vec2(AZ,value.y>=0.0?fT:-fT);
}

vec2 bW(
float J,
float av,
vec2 ah,
bool wV
){
float sL=sqrt(max(0.0,1.0-J*J));
vec2 AA=aY(vec2(av,0.0),ah);
vec2 iJ=AA*sL;
vec2 aa=jw(
vec2(1.0,0.0)-aR(iJ,iJ)
);
if(aR(ah,aa).y<0.0){
aa=-aa;
}

vec2 gF=vec2(av*J,0.0);
vec2 eW=aR(ah,aa);
if(wV){
vec2 ci=ah*J;
vec2 bZ=aa*av;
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

float eP(
float ka,
float hE,
float reflection21,
float transmission21,
vec2 mo,
float phase
){
vec2 rr=vec2(cos(phase),sin(phase));
vec2 jB=aR(mo,rr);
vec2 jY=jB*(hE*transmission21);
vec2 denominator=vec2(1.0,0.0)-jB*reflection21;
vec2 iI=vec2(ka,0.0)
+aY(jY,denominator);
return dot(iI,iI);
}

float ao(
float J,
float wavelength,
float thickness,
float aJ,
float cj,
vec2 eR
){
J=clamp(abs(J),1e-5,1.0);
float iB=pow(aJ/cj,2.0)
*(1.0-J*J);
if(iB>=1.0){
return 1.0;
}
float dg=sqrt(1.0-iB);
float nU=mi(
aJ,cj,J,dg
);
float nT=mh(
aJ,cj,J,dg
);
float kS=ie(
aJ,cj,J,dg
);
float kR=hZ(
aJ,cj,J,dg
);
float hj=cj*dg
/max(aJ*J,1e-9);
vec2 BB=bW(
dg,cj,eR,false
);
vec2 BA=bW(
dg,cj,eR,true
);
float phase=2.0*PI*(2.0*cj*thickness*dg)/wavelength;
float Cv=eP(
nU,
kS,
-nU,
kS*hj,
BB,
phase
);
float Cu=eP(
nT,
kR,
-nT,
kR*hj,
BA,
phase
);
return clamp(0.5*(Cv+Cu),0.0,1.0);
}

vec3 iS(
float J,
float thickness,
float cj,
float eR,
float aJ
){
return vec3(
ao(
J,620.0,thickness,aJ,cj,vec2(eR,0.0)
),
ao(
J,540.0,thickness,aJ,cj,vec2(eR,0.0)
),
ao(
J,450.0,thickness,aJ,cj,vec2(eR,0.0)
)
);
}

vec3 openpbr_metal_fresnel(float cosine,vec3 f0,vec3 tint){
vec3 xZ=mix(f0,vec3(1.0),aE(cosine));
if(all(equal(tint,vec3(1.0)))){return xZ;}
float dH=1.0/7.0;
float pQ=1.0-dH;
vec3 gC=mix(f0,vec3(1.0),aE(dH));
float dF=1.0-cosine;
float correction=cosine*aE(cosine)*dF
/(dH*pow(pQ,6.0));
return clamp(xZ-correction*(gC-tint*gC),vec3(0.0),vec3(1.0));
}

vec2 cZ(float f0,float Cf){
float el=clamp(f0,0.0,0.99);
float hD=sqrt(el);
float wO=(1.0-el)/(1.0+el);
float wL=(1.0+hD)/max(1.0-hD,1e-9);
float ior=mix(wL,wO,clamp(Cf,0.0,1.0));
float lL=(
(ior+1.0)*(ior+1.0)*el
-(ior-1.0)*(ior-1.0)
)/max(1.0-el,1e-9);
return vec2(ior,sqrt(max(lL,0.0)));
}

vec3 kD(
float J,
float thickness,
float cj,
vec3 xP,
vec3 mb,
float aJ
){
return vec3(
ao(
J,
620.0,
thickness,
aJ,
cj,
cZ(xP.r,mb.r)
),
ao(
J,
540.0,
thickness,
aJ,
cj,
cZ(xP.g,mb.g)
),
ao(
J,
450.0,
thickness,
aJ,
cj,
cZ(xP.b,mb.b)
)
);
}

float bN(float thickness,float weight){
return clamp(weight,0.0,1.0)*smoothstep(1e-9,30.0,thickness);
}

vec3 bV(
vec3 eI,
float J,
float thickness,
float cj,
float eR,
float weight,
float aJ
){
vec3 un=iS(
J,
thickness,
cj,
eR,
aJ
);
return mix(
eI,
un,
bN(thickness,weight)
);
}

vec3 os(
vec3 eI,
float J,
float thickness,
float cj,
vec3 xP,
vec3 mb,
float weight,
float aJ
){
vec3 un=kD(
J,
thickness,
cj,
xP,
mb,
aJ
);
return mix(
eI,
un,
bN(thickness,weight)
);
}

vec3 br(
OpenPbrResolvedMaterial material,
vec3 color,
vec3 viewLocal,
vec3 lightLocal,
float ge,
out float pdf
){
pdf=0.0;
if(lightLocal.z<=0.0){
return vec3(0.0);
}

float roughness=material.diffuseRoughness;
float hR=0.5-2.0/(3.0*PI);
float sE=2.0/3.0-28.0/(15.0*PI);
float sV=lightLocal.z;
float qj=viewLocal.z;
float directional=dot(lightLocal,viewLocal)-sV*qj;
float hO=directional>0.0
?directional/max(max(sV,qj),1e-7)
:directional;
float jI=1.0/(1.0+hR*roughness);
vec3 rC=color*INVPI*jI
*(1.0+roughness*hO);

float dz=1.0-sV;
float outputComplement=1.0-qj;
float sM=dz*(
0.0571085289+dz*(
0.491881867+dz*(
-0.332181442+dz*0.0714429953
)
)
);
float outputGOverPi=outputComplement*(
0.0571085289+outputComplement*(
0.491881867+outputComplement*(
-0.332181442+outputComplement*0.0714429953
)
)
);
float ut=(1.0+roughness*sM)
/(1.0+hR*roughness);
float outputAlbedo=(1.0+roughness*outputGOverPi)
/(1.0+hR*roughness);
float gN=jI*(1.0+sE*roughness);
vec3 iR=color*color*gN
/max(vec3(1e-7),vec3(1.0)-color*(1.0-gN));
vec3 oI=iR*INVPI
*max(1e-7,1.0-outputAlbedo)
*max(1e-7,1.0-ut)
/max(1e-7,1.0-gN);
pdf=lightLocal.z*INVPI;
return(rC+oI)*ge;
}

float aM(float viewCosine,float roughness){
float x=clamp(viewCosine,0.0,1.0);
float y=clamp(roughness,0.01,1.0);
float scale=y*(0.0206607+1.58491*y)
/(0.0379424+y*(1.32227+y));
float mean=y*(-0.193854+y*(-1.14885+y*(1.7932-0.95943*y*y)))
/(0.046391+y);
float offset=y*(0.000654023+(-0.0207818+0.119681*y)*y)
/(1.26264+y*(-1.92021+y));
float gaussian=exp(-0.5*pow((x-mean)/scale,2.0))
/(scale*sqrt(2.0*PI));
return max(gaussian+offset,0.0);
}

vec3 mg(
OpenPbrResolvedMaterial material,
vec3 viewLocal,
vec3 lightLocal,
out float pdf
){
pdf=0.0;
if(viewLocal.z<=0.0||lightLocal.z<=0.0){
return vec3(0.0);
}
float albedo=aM(
viewLocal.z,
material.fuzzRoughness
);
pdf=lightLocal.z*INVPI;
return material.fuzzColor*albedo*INVPI;
}

vec3 ai(
OpenPbrResolvedMaterial material,
vec3 viewLocal,
vec3 lightLocal,
vec3 U,
vec3 fresnel,
out float pdf
){
pdf=0.0;
if(lightLocal.z<=0.0){
return vec3(0.0);
}

vec2 alpha=vec2(material.alphaX,material.alphaY);
float distribution=sampling_ggx_ndf(U,alpha);
float lZ=sampling_ggx_smith_g1(viewLocal,alpha);
float eE=lZ
*sampling_ggx_smith_g1(lightLocal,alpha);

pdf=lZ*distribution/(4.0*max(viewLocal.z,1e-8));
return fresnel*distribution*eE
/(4.0*max(lightLocal.z*viewLocal.z,1e-8));
}

vec3 dI(
OpenPbrResolvedMaterial material,
float relativeIor,
vec3 tint,
vec3 viewLocal,
vec3 lightLocal,
vec3 U,
vec3 fresnel,
out float pdf
){
pdf=0.0;
if(lightLocal.z>=0.0){
return vec3(0.0);
}

float lightHalf=dot(lightLocal,U);
float viewHalf=dot(viewLocal,U);

if(viewHalf<=0.0||lightHalf>=0.0){
return vec3(0.0);
}
vec2 alpha=vec2(material.alphaX,material.alphaY);
float distribution=sampling_ggx_ndf(U,alpha);
float lZ=sampling_ggx_smith_g1(viewLocal,alpha);
float eE=lZ
*sampling_ggx_smith_g1(lightLocal,alpha);
float denominator=lightHalf+viewHalf*relativeIor;
denominator*=denominator;
float uB=abs(lightHalf)/max(denominator,1e-8);
float ld=relativeIor*relativeIor;

pdf=lZ*max(0.0,viewHalf)*distribution*uB
/max(viewLocal.z,1e-8);
return tint*(vec3(1.0)-fresnel)*distribution*eE
*abs(viewHalf)*uB*ld
/max(abs(lightLocal.z*viewLocal.z),1e-8);
}

vec3 aW(OpenPbrResolvedMaterial material){
#ifdef HAS_MEDIUM
if(material.mediumType>0){
return vec3(1.0);
}
#endif
return material.transmissionColor;
}

float dc(float af){
return 2.0*af/(1.0+af);
}

vec3 ap(
vec3 af,
float transmissionWeight
){
vec3 windowFresnel=2.0*af
/(vec3(1.0)+af);
return mix(
af,
windowFresnel,
clamp(transmissionWeight,0.0,1.0)
);
}

vec3 bH(
OpenPbrResolvedMaterial material,
float J,
float bn
){
vec3 tint=aW(material);
if(!material.thinWalled){
return tint;
}
float kh=max(0.0,1.0-J*J);
float em=kh
/max(bn*bn,1e-9);
if(em>=1.0){
return vec3(0.0);
}
float aa=sqrt(1.0-em);
return pow(max(tint,vec3(0.0)),vec3(1.0/max(aa,1e-5)));
}

vec3 ek(
OpenPbrResolvedMaterial material,
vec3 viewLocal,
vec3 lightLocal,
out float pdf
){
pdf=0.0;
if(viewLocal.z<=0.0||lightLocal.z>=0.0){
return vec3(0.0);
}
float aa=-lightLocal.z;
float sB=sampling_dielectric_fresnel(
viewLocal.z,
material.relativeIor
);
pdf=aa*INVPI;
return vec3(1.0-sB)*INVPI;
}

void ev(inout OpenPbrPreparedBsdf prepared){
float total=prepared.probabilities[OPENPBR_LOBE_FUZZ];
for(int lobe=1;lobe<OPENPBR_LOBE_COUNT;lobe++){
total+=prepared.probabilities[lobe];
}
if(total<=1e-8){
for(int lobe=0;lobe<OPENPBR_LOBE_COUNT;lobe++){
prepared.probabilities[lobe]=0.0;
}
return;
}
float sO=1.0/total;
for(int lobe=0;lobe<OPENPBR_LOBE_COUNT;lobe++){
prepared.probabilities[lobe]*=sO;
}
}

float bL(float eta){
if(abs(eta-1.0)<1e-6){return 0.0;}
if(eta>1.0){return(eta-1.0)/(4.08567+1.00071*eta);}
return 0.997118+0.1014*eta-0.965241*eta*eta-0.130607*eta*eta*eta;
}

vec3 bO(vec3 f0,vec3 tint){
float dH=1.0/7.0;
vec3 gC=mix(f0,vec3(1.0),aE(dH));
vec3 b=gC*(vec3(1.0)-tint)/(dH*pow(1.0-dH,6.0));
return clamp(f0+(vec3(1.0)-f0)/21.0-b/126.0,vec3(0.0),vec3(1.0));
}

vec3 cP(OpenPbrResolvedMaterial material,float cosine){
if(cosine<=0.0){return vec3(1.0);}
float oL=sqrt(max(0.0,1.0-(1.0-cosine*cosine)/(material.coatIor*material.coatIor)));
vec3 Cp=pow(max(material.coatColor,vec3(0.0)),vec3(0.5/max(oL,1e-5)));
return mix(vec3(1.0),Cp,material.coatWeight);
}

float hh(OpenPbrResolvedMaterial material,float cosine){
if(material.coatRoughness<=ROUGHNESS_MIN){
return ae(cosine,1.0/material.coatIor);
}

return clamp(1.0-aq(material.coatIor,
material.coatRoughness*material.coatRoughness,cosine),0.0,1.0);
}

vec3 hY(OpenPbrPreparedBsdf prepared){
OpenPbrResolvedMaterial material=prepared.material;
float dielectric=1.0-material.baseMetalness;
float opaque=dielectric*(1.0-material.transmissionWeight)*(1.0-material.subsurfaceWeight);
float sss=dielectric*(1.0-material.transmissionWeight)*material.subsurfaceWeight;
float Dz=dielectric*material.transmissionWeight;
float gK=bL(prepared.specularEtaTOverEtaI);
float nK=bL(1.0/prepared.transmissionReflectionIor);
float uZ=clamp(opaque*gK+(sss+Dz)*nK+material.baseMetalness,0.0,1.0);
float kV=mix(1.0,material.specularRoughness,uZ);
float ks=bL(material.coatIor);
float kr=1.0-(1.0-ks)/(material.coatIor*material.coatIor);
float k=mix(ks,kr,kV);
vec3 eb=material.baseMetalness*material.specularWeight*bO(material.baseWeight*material.baseColor,material.specularColor)
+opaque*mix(material.baseWeight*material.baseColor,vec3(1.0),gK)
+sss*material.subsurfaceColor+vec3(Dz);
vec3 delta=vec3(1.0-k)/max(vec3(1.0)-eb*k,vec3(1e-6));
return mix(vec3(1.0),delta,material.coatWeight*material.coatDarkening);
}

vec3 cG(OpenPbrPreparedBsdf prepared,float oj){
if(prepared.material.coatWeight<=0.0){return vec3(1.0);}
if(prepared.material.inside){

return cP(prepared.material,-oj);
}

return prepared.coatBaseScale*cP(prepared.material,oj);
}

OpenPbrBasis bM(OpenPbrBasis fallback,vec3 tangent,vec3 bitangent,vec2 direction){
vec3 t=tangent-fallback.normal*dot(fallback.normal,tangent);
if(dot(t,t)<1e-8){t=fallback.tangent;}
t=normalize(t);
vec3 b=cross(fallback.normal,t)*(dot(cross(fallback.normal,t),bitangent)<0.0?-1.0:1.0);
t=t*direction.x+b*direction.y;
if(dot(t,t)<1e-8){return fallback;}
OpenPbrBasis basis=fallback;
basis.tangent=normalize(t);
basis.bitangent=normalize(cross(basis.normal,basis.tangent));
basis.tangent=normalize(cross(basis.bitangent,basis.normal));
return basis;
}

OpenPbrPreparedBsdf ce(
vec3 tangent,
OpenPbrResolvedMaterial material,
vec3 bF,
vec3 normal
){
OpenPbrPreparedBsdf prepared;
prepared.material=material;
prepared.basis=fX(
tangent,
normal,
max(material.specularAnisotropy,material.coatAnisotropy)
);
#ifdef USE_MATERIALX_NORMAL_MAPS
if((material.anisotropyDirectionEnabled&2)!=0&&max(material.specularAnisotropy,material.coatAnisotropy)>0.0){
prepared.basis=bM(prepared.basis,material.geometryTangent,material.geometryBitangent,vec2(1.0,0.0));
}
#endif
prepared.coatBasis=prepared.basis;
prepared.directionFrames=false;
#ifdef USE_COAT_NORMAL_FRAMES

if(material.coatNormalEnabled){
prepared.coatBasis=fX(material.geometryTangent,material.coatNormal,material.coatAnisotropy);
prepared.directionFrames=true;
}
#endif
if(material.specularAnisotropy>0.0&&(material.anisotropyDirectionEnabled&1)!=0){
prepared.basis=bM(prepared.basis,material.directionTangent,material.directionBitangent,material.anisotropyDirection);
prepared.directionFrames=true;
}
if(material.coatAnisotropy>0.0&&material.coatAnisotropyRotation!=0.0){
prepared.coatBasis=bM(prepared.coatBasis,material.geometryTangent,material.geometryBitangent,vec2(cos(material.coatAnisotropyRotation),sin(material.coatAnisotropyRotation)));
prepared.directionFrames=true;
}
prepared.viewLocal=openpbr_to_local(prepared.basis,bF);
#ifdef USE_COAT_NORMAL_FRAMES
prepared.coatViewLocal=openpbr_to_local(prepared.coatBasis,bF);
#endif
prepared.diffuseColor=material.baseColor;

float cN=1.0-material.baseMetalness;
float ej=cN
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
float weightedCoatIor=1.0;
if(!material.inside){weightedCoatIor=mix(1.0,material.coatIor,material.coatWeight);}
float weightedBaseIor=weightedCoatIor*aX(
material.specularIor/weightedCoatIor,material.specularWeight);
float eQ=weightedBaseIor/weightedCoatIor;
if(weightedCoatIor>weightedBaseIor&&weightedBaseIor>=1.0){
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
float viewCosine=abs(prepared.viewLocal.z);
float af=ae(
viewCosine,
1.0/prepared.specularEtaTOverEtaI
);
vec3 gp=material.specularColor*(
material.thinWalled
?mix(
af,
dc(af),
material.transmissionWeight
)
:af
);
vec3 jt=material.specularWeight*openpbr_metal_fresnel(
viewCosine,
material.baseWeight*material.baseColor,
material.specularColor
);
float fu=material.thinWalled
?dc(ae(viewCosine,prepared.transmissionReflectionIor))
:ae(viewCosine,prepared.transmissionReflectionIor);
vec3 hF=bH(
material,
viewCosine,
prepared.refractionEtaTOverEtaI
);
float jL=aq(
prepared.specularEtaTOverEtaI,
prepared.specularAlpha,
viewCosine
);
float hl=cu(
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
prepared.coatBaseScale=vec3(1.0);
if(material.coatWeight>0.0&&!material.inside){
#ifdef USE_COAT_NORMAL_FRAMES
float coatViewCosine=material.coatNormalEnabled?max(prepared.coatViewLocal.z,0.0):viewCosine;
float mW=hh(material,coatViewCosine);
#else
float mW=hh(material,viewCosine);
#endif
prepared.probabilities[OPENPBR_LOBE_COAT]=prepared.weights[OPENPBR_LOBE_COAT]*mW;
prepared.coatBaseScale=cP(material,
#ifdef USE_COAT_NORMAL_FRAMES
coatViewCosine
#else
viewCosine
#endif
)
*(1.0-prepared.weights[OPENPBR_LOBE_COAT]*mW)*hY(prepared);
}
prepared.probabilities[OPENPBR_LOBE_METAL]=prepared.weights[OPENPBR_LOBE_METAL]
*aA(jt);
prepared.metalMsScale=vec3(0.0);
prepared.metalMsFactor=0.0;
prepared.metalMsProbability=0.0;
if(material.specularRoughness>=0.04&&prepared.weights[OPENPBR_LOBE_METAL]>0.0){
vec3 je=bO(material.baseWeight*material.baseColor,material.specularColor);
prepared.metalMsScale=material.specularWeight*je*je;
float vh=aN(prepared.specularAlpha,viewCosine);
prepared.metalMsFactor=vh/max(cF(prepared.specularAlpha),1e-12);
float fV=prepared.weights[OPENPBR_LOBE_METAL]*aA(prepared.metalMsScale)*vh;
prepared.probabilities[OPENPBR_LOBE_METAL]+=fV;
prepared.metalMsProbability=fV/max(prepared.probabilities[OPENPBR_LOBE_METAL],1e-12);
}
prepared.probabilities[OPENPBR_LOBE_SPECULAR]=prepared.weights[OPENPBR_LOBE_SPECULAR]
*aA(gp);
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]=prepared.weights[OPENPBR_LOBE_TRANSMISSION]
*(1.0-fu)
*aA(hF);

prepared.dielectricMsReflectionScale=vec3(0.0);
prepared.dielectricMsTransmissionScale=vec3(0.0);
prepared.dielectricMsViewLoss=0.0;
prepared.dielectricMsReflectionRatio=0.0;
prepared.dielectricMsProbability=0.0;
if(!material.thinWalled&&material.transmissionWeight>0.0&&
prepared.specularAlpha>=0.0016&&prepared.weights[OPENPBR_LOBE_TRANSMISSION]>0.0&&
abs(prepared.refractionEtaTOverEtaI-1.0)>1e-6){
float oJ=prepared.weights[OPENPBR_LOBE_TRANSMISSION]+prepared.weights[OPENPBR_LOBE_SUBSURFACE];
prepared.dielectricMsReflectionScale=(material.inside?vec3(1.0):material.specularColor)*oJ;
prepared.dielectricMsTransmissionScale=hF*prepared.weights[OPENPBR_LOBE_TRANSMISSION]
+vec3(prepared.weights[OPENPBR_LOBE_SUBSURFACE]);
prepared.dielectricMsReflectionRatio=cc(prepared.refractionEtaTOverEtaI,prepared.specularAlpha);
prepared.dielectricMsViewLoss=aS(prepared.refractionEtaTOverEtaI,prepared.specularAlpha,viewCosine);
vec3 sl=mix(prepared.dielectricMsTransmissionScale,prepared.dielectricMsReflectionScale,prepared.dielectricMsReflectionRatio);
float fV=aA(sl)*prepared.dielectricMsViewLoss;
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

if(material.coatWeight>0.0&&material.thinFilmWeight>0.0){
float oe=0.02*bN(material.thinFilmThickness,material.thinFilmWeight);
prepared.probabilities[OPENPBR_LOBE_SPECULAR]=max(prepared.probabilities[OPENPBR_LOBE_SPECULAR],prepared.weights[OPENPBR_LOBE_SPECULAR]*oe);
prepared.probabilities[OPENPBR_LOBE_METAL]=max(prepared.probabilities[OPENPBR_LOBE_METAL],prepared.weights[OPENPBR_LOBE_METAL]*material.specularWeight*oe);
}
if(material.coatWeight>0.0&&!material.inside){
float hm=max(max(prepared.coatBaseScale.x,prepared.coatBaseScale.y),prepared.coatBaseScale.z);
prepared.probabilities[OPENPBR_LOBE_METAL]*=hm;
prepared.probabilities[OPENPBR_LOBE_SPECULAR]*=hm;
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*=hm;
prepared.probabilities[OPENPBR_LOBE_DIFFUSE]*=hm;
prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*=hm;
}
ev(prepared);
return prepared;
}

float da(OpenPbrPreparedBsdf prepared,float cosine,bool reflection){
if(prepared.material.coatWeight<=0.0){
return ae(cosine,prepared.material.relativeIor);
}
float mC=ae(cosine,prepared.transmissionReflectionIor);
if(!reflection){return mC;}
float rq=ae(cosine,1.0/prepared.specularEtaTOverEtaI);
float yJ=prepared.material.transmissionWeight+(1.0-prepared.material.transmissionWeight)*prepared.material.subsurfaceWeight;
return mix(rq,mC,yJ);
}

vec3 openpbr_eval_prepared(
OpenPbrPreparedBsdf prepared,
vec3 lightDirection,
out float pdf
){
OpenPbrResolvedMaterial material=prepared.material;
vec3 viewLocal=prepared.viewLocal;
vec3 lightLocal=openpbr_to_local(prepared.basis,lightDirection);
bool reflection=lightLocal.z*viewLocal.z>0.0;
#ifdef USE_COAT_NORMAL_FRAMES
bool independentCoat=material.coatNormalEnabled;
bool geometricReflection=dot(material.geometricNormal,lightDirection)>0.0;
float coatLightCosine=dot(prepared.coatBasis.normal,lightDirection);
bool coatReflection=geometricReflection&&prepared.coatViewLocal.z>0.0&&coatLightCosine>0.0;
#endif

vec3 U;
if(reflection){
U=normalize(lightLocal+viewLocal);
}
else{
U=normalize(lightLocal+viewLocal*material.relativeIor);
}
if(U.z<0.0){
U=-U;
}

vec3 response=vec3(0.0);
pdf=0.0;
float lobePdf=0.0;
float viewHalf=abs(dot(viewLocal,U));
float diffuseSpecularEnergyCompensation=
prepared.diffuseSpecularEnergyCompensation
*aq(
prepared.specularEtaTOverEtaI,
prepared.specularAlpha,
abs(lightLocal.z)
);

#ifdef USE_COAT_NORMAL_FRAMES
if(!independentCoat||(lightLocal.z!=0.0&&reflection==geometricReflection)){
#endif
if(reflection){
if(prepared.weights[OPENPBR_LOBE_DIFFUSE]>0.0){
response+=prepared.weights[OPENPBR_LOBE_DIFFUSE]*br(
material,
prepared.diffuseColor,
viewLocal,
lightLocal,
diffuseSpecularEnergyCompensation,
lobePdf
);
pdf+=prepared.probabilities[OPENPBR_LOBE_DIFFUSE]*lobePdf;
}

if(prepared.weights[OPENPBR_LOBE_SUBSURFACE]>0.0&&material.thinWalled){
response+=0.5*prepared.weights[OPENPBR_LOBE_SUBSURFACE]*br(
material,
material.subsurfaceColor,
viewLocal,
lightLocal,
diffuseSpecularEnergyCompensation,
lobePdf
);
pdf+=prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*0.5*lobePdf;
}

if(prepared.weights[OPENPBR_LOBE_SPECULAR]>0.0){
vec3 cB=vec3(da(prepared,viewHalf,true));
if(material.thinFilmWeight>0.0){
cB=bV(
cB,
viewHalf,
material.thinFilmThickness,
material.thinFilmIor,
prepared.thinFilmBaseIor,
material.thinFilmWeight,
prepared.thinFilmExteriorIor
);
}
if(material.thinWalled){
cB=ap(
cB,
material.transmissionWeight
);
}
vec3 fresnel=material.specularColor*cB;
response+=prepared.weights[OPENPBR_LOBE_SPECULAR]*ai(
material,
viewLocal,
lightLocal,
U,
fresnel,
lobePdf
);
pdf+=prepared.probabilities[OPENPBR_LOBE_SPECULAR]*lobePdf;
}

if(prepared.weights[OPENPBR_LOBE_METAL]>0.0){
vec3 fresnel=openpbr_metal_fresnel(
viewHalf,
material.baseWeight*material.baseColor,
material.specularColor
);
if(material.thinFilmWeight>0.0){
fresnel=os(
fresnel,
viewHalf,
material.thinFilmThickness,
material.thinFilmIor,
material.baseWeight*material.baseColor,
material.specularColor,
material.thinFilmWeight,
prepared.thinFilmExteriorIor
);
}
fresnel*=material.specularWeight;
response+=prepared.weights[OPENPBR_LOBE_METAL]*ai(
material,
viewLocal,
lightLocal,
U,
fresnel,
lobePdf
);
if(prepared.metalMsFactor>0.0){
float factor=min(prepared.metalMsFactor*aN(prepared.specularAlpha,lightLocal.z),1.0/max(lightLocal.z,1e-8));
response+=prepared.weights[OPENPBR_LOBE_METAL]*prepared.metalMsScale*factor*INVPI;
lobePdf=mix(lobePdf,0.5*INVPI,prepared.metalMsProbability);
}
pdf+=prepared.probabilities[OPENPBR_LOBE_METAL]*lobePdf;
}
}
else{
vec3 fresnel=vec3(da(prepared,viewHalf,false));
if(material.thinFilmWeight>0.0){
fresnel=bV(
fresnel,
viewHalf,
material.thinFilmThickness,
material.thinFilmIor,
prepared.thinFilmBaseIor,
material.thinFilmWeight,
prepared.thinFilmExteriorIor
);
}
if(prepared.weights[OPENPBR_LOBE_TRANSMISSION]>0.0){
if(material.thinWalled){
vec3 nQ=vec3(lightLocal.xy,-lightLocal.z);
vec3 thinWallHalf=normalize(nQ+viewLocal);
if(thinWallHalf.z<0.0){
thinWallHalf=-thinWallHalf;
}
float thinWallViewHalf=abs(dot(viewLocal,thinWallHalf));
vec3 oQ=vec3(da(prepared,thinWallViewHalf,false));
if(material.thinFilmWeight>0.0){
oQ=bV(
oQ,
thinWallViewHalf,
material.thinFilmThickness,
material.thinFilmIor,
prepared.thinFilmBaseIor,
material.thinFilmWeight,
prepared.thinFilmExteriorIor
);
}
vec3 windowFresnel=ap(
oQ,
1.0
);
vec3 tint=bH(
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
tint*(vec3(1.0)-windowFresnel),
lobePdf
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
lobePdf
);
}
if(prepared.dielectricMsProbability>0.0){
lobePdf*=1.0-prepared.dielectricMsProbability;
}
pdf+=prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*lobePdf;
}
if(prepared.weights[OPENPBR_LOBE_SUBSURFACE]>0.0){
if(material.thinWalled){
vec3 sD=vec3(lightLocal.xy,-lightLocal.z);
response+=0.5*prepared.weights[OPENPBR_LOBE_SUBSURFACE]
*br(
material,
material.subsurfaceColor,
viewLocal,
sD,
diffuseSpecularEnergyCompensation,
lobePdf
);
lobePdf*=0.5;
}
else{
response+=prepared.weights[OPENPBR_LOBE_SUBSURFACE]*ek(
material,
viewLocal,
lightLocal,
lobePdf
);
}
pdf+=prepared.probabilities[OPENPBR_LOBE_SUBSURFACE]*lobePdf;
}
}

if(prepared.dielectricMsProbability>0.0){
float cosine=abs(lightLocal.z);
if(cosine>0.0){
float ior=(reflection?prepared.refractionEtaTOverEtaI:1.0/prepared.refractionEtaTOverEtaI);
float ratio=(reflection?prepared.dielectricMsReflectionRatio:1.0-prepared.dielectricMsReflectionRatio);
float sC=prepared.dielectricMsViewLoss*aS(ior,prepared.specularAlpha,cosine)
/max(aV(ior,prepared.specularAlpha),1e-12);
float factor=min(sC*ratio,1.0/cosine);
vec3 scale=(reflection?prepared.dielectricMsReflectionScale:prepared.dielectricMsTransmissionScale);
response+=scale*factor*INVPI;
pdf+=prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]*prepared.dielectricMsProbability*ratio*0.5*INVPI;
}
}

#ifdef USE_COAT_NORMAL_FRAMES
} 
#endif
if(material.coatWeight>0.0){
response*=cG(prepared,
#ifdef USE_COAT_NORMAL_FRAMES
independentCoat?coatLightCosine:lightLocal.z
#else
lightLocal.z
#endif
);
}
#ifdef USE_COAT_NORMAL_FRAMES
if(independentCoat){response*=abs(lightLocal.z);}
#endif

if(
#ifdef USE_COAT_NORMAL_FRAMES
(independentCoat?coatReflection:reflection)
#else
reflection
#endif
&&prepared.weights[OPENPBR_LOBE_COAT]>0.0){
vec3 ec=viewLocal;
vec3 mY=lightLocal;
vec3 coatHalf=U;
float coatViewHalf=viewHalf;
if(prepared.directionFrames){
ec=openpbr_to_local(prepared.coatBasis,openpbr_to_world(prepared.basis,viewLocal));
#ifdef USE_COAT_NORMAL_FRAMES
if(independentCoat){ec=prepared.coatViewLocal;}
#endif
mY=openpbr_to_local(prepared.coatBasis,lightDirection);
coatHalf=normalize(mY+ec);
if(coatHalf.z<0.0){coatHalf=-coatHalf;}
coatViewHalf=abs(dot(ec,coatHalf));
}

vec3 oa=vec3(ae(
coatViewHalf,
1.0/material.coatIor
));
OpenPbrResolvedMaterial ea=material;
vec2 lh=aH(material.coatRoughness,material.coatAnisotropy);
ea.alphaX=lh.x;
ea.alphaY=lh.y;
response+=prepared.weights[OPENPBR_LOBE_COAT]
#ifdef USE_COAT_NORMAL_FRAMES
*(independentCoat?max(coatLightCosine,0.0):1.0)
#endif
*ai(
ea,
ec,
mY,
coatHalf,
oa,
lobePdf
);
pdf+=prepared.probabilities[OPENPBR_LOBE_COAT]*lobePdf;
}

if(
#ifdef USE_COAT_NORMAL_FRAMES
(independentCoat?geometricReflection:reflection)
#else
reflection
#endif
&&prepared.weights[OPENPBR_LOBE_FUZZ]>0.0){
float wC=aM(
abs(viewLocal.z),
material.fuzzRoughness
);
response*=max(
vec3(0.0),
vec3(1.0-prepared.weights[OPENPBR_LOBE_FUZZ]*wC)
);
response+=prepared.weights[OPENPBR_LOBE_FUZZ]
#ifdef USE_COAT_NORMAL_FRAMES
*(independentCoat?max(lightLocal.z,0.0):1.0)
#endif
*mg(
material,
viewLocal,
lightLocal,
lobePdf
);
pdf+=prepared.probabilities[OPENPBR_LOBE_FUZZ]*lobePdf;
}

#ifdef USE_COAT_NORMAL_FRAMES
if(independentCoat){return response;}
#endif
return response*abs(lightLocal.z);
}

vec3 xU(
vec3 tangent,
OpenPbrResolvedMaterial material,
vec3 bF,
vec3 normal,
vec3 lightDirection,
out float pdf
){
OpenPbrPreparedBsdf prepared=ce(
tangent,
material,
bF,
normal
);
return openpbr_eval_prepared(prepared,lightDirection,pdf);
}

float openpbr_pdf(
vec3 tangent,
OpenPbrResolvedMaterial material,
vec3 bF,
vec3 normal,
vec3 lightDirection
){
float pdf;
xU(
tangent,
material,
bF,
normal,
lightDirection,
pdf
);
return pdf;
}

vec3 openpbr_sample_prepared(
OpenPbrPreparedBsdf prepared,
vec3 cl,
out vec3 lightDirection,
out float pdf,
out bool isTransmissionEvent
){
OpenPbrResolvedMaterial material=prepared.material;
vec3 viewLocal=prepared.viewLocal;
float cI=cl.x;
float gj=cl.y;
float bi=cl.z;
pdf=0.0;
isTransmissionEvent=false;
lightDirection=prepared.basis.normal;

if(!prepared.material.thinWalled&&
abs(prepared.material.relativeIor-1.0)<=1e-6&&
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]>=1.0-1e-6){
lightDirection=openpbr_to_world(prepared.basis,-viewLocal);
pdf=1.0;
isTransmissionEvent=true;
return(aW(prepared.material)*cG(prepared,
#ifdef USE_COAT_NORMAL_FRAMES
prepared.material.coatNormalEnabled?dot(prepared.coatBasis.normal,lightDirection):-prepared.viewLocal.z
#else
-prepared.viewLocal.z
#endif
));
}

float cdf[OPENPBR_LOBE_COUNT];
cdf[OPENPBR_LOBE_FUZZ]=prepared.probabilities[OPENPBR_LOBE_FUZZ];
for(int lobe=1;lobe<OPENPBR_LOBE_COUNT;lobe++){
cdf[lobe]=cdf[lobe-1]+prepared.probabilities[lobe];
}
if(cdf[OPENPBR_LOBE_SUBSURFACE]<=0.0){
return vec3(0.0);
}

vec3 lightLocal;
if(bi<cdf[OPENPBR_LOBE_FUZZ]||(
bi>=cdf[OPENPBR_LOBE_TRANSMISSION]&&bi<cdf[OPENPBR_LOBE_DIFFUSE]
)){
lightLocal=aI(vec2(cI,gj));
}
else if(bi<cdf[OPENPBR_LOBE_COAT]){
vec3 ec=viewLocal;
if(prepared.directionFrames){ec=openpbr_to_local(prepared.coatBasis,openpbr_to_world(prepared.basis,viewLocal));}
#ifdef USE_COAT_NORMAL_FRAMES
if(material.coatNormalEnabled){ec=prepared.coatViewLocal;}
#endif
vec3 U=aw(
ec,

aH(material.coatRoughness,material.coatAnisotropy),
vec2(cI,gj)
);
if(U.z<0.0){
U=-U;
}
lightLocal=normalize(reflect(-ec,U));
#ifdef USE_COAT_NORMAL_FRAMES
if(material.coatNormalEnabled){
lightDirection=openpbr_to_world(prepared.coatBasis,lightLocal);
if(lightLocal.z<=0.0||dot(material.geometricNormal,lightDirection)<=0.0){return vec3(0.0);}
return openpbr_eval_prepared(prepared,lightDirection,pdf);
}
#endif
if(prepared.directionFrames){lightLocal=openpbr_to_local(prepared.basis,openpbr_to_world(prepared.coatBasis,lightLocal));}
}
else if(bi<cdf[OPENPBR_LOBE_SPECULAR]){
bool sP=bi<cdf[OPENPBR_LOBE_METAL];
float yG=(bi-cdf[OPENPBR_LOBE_COAT])/max(prepared.probabilities[OPENPBR_LOBE_METAL],1e-12);
if(sP&&yG<prepared.metalMsProbability){
float z=cI;
float dS=sqrt(max(0.0,1.0-z*z));
float azimuth=TWOPI*gj;
lightLocal=vec3(dS*cos(azimuth),dS*sin(azimuth),z);
}
else{
vec3 U=aw(
viewLocal,
vec2(material.alphaX,material.alphaY),
vec2(cI,gj)
);
if(U.z<0.0){
U=-U;
}
lightLocal=normalize(reflect(-viewLocal,U));
}
}
else if(bi<cdf[OPENPBR_LOBE_TRANSMISSION]){
isTransmissionEvent=true;

float DV=(bi-cdf[OPENPBR_LOBE_SPECULAR])/max(prepared.probabilities[OPENPBR_LOBE_TRANSMISSION],1e-12);
if(prepared.dielectricMsProbability>0.0&&DV<prepared.dielectricMsProbability){
float ratio=prepared.dielectricMsReflectionRatio;
bool pH=cI<ratio;
float z;
if(pH){z=min(cI/ratio,0.99999994);}
else{z=-min((cI-ratio)/(1.0-ratio),0.99999994);}
float dS=sqrt(max(0.0,1.0-z*z));
float azimuth=TWOPI*gj;
lightLocal=vec3(dS*cos(azimuth),dS*sin(azimuth),z);
isTransmissionEvent=!pH;
}
else{
vec3 U=aw(
viewLocal,
vec2(material.alphaX,material.alphaY),
vec2(cI,gj)
);
if(U.z<0.0){
U=-U;
}
float viewHalf=abs(dot(viewLocal,U));
vec3 fresnel=vec3(ae(
viewHalf,
prepared.material.relativeIor
));
if(material.thinFilmWeight>0.0){
fresnel=bV(
fresnel,
viewHalf,
material.thinFilmThickness,
material.thinFilmIor,
prepared.thinFilmBaseIor,
material.thinFilmWeight,
prepared.thinFilmExteriorIor
);
}
if(material.thinWalled){
vec3 jA=normalize(reflect(-viewLocal,U));
lightLocal=vec3(jA.xy,-jA.z);
}
else{
lightLocal=refract(
-viewLocal,
U,
prepared.material.relativeIor
);
if(dot(lightLocal,lightLocal)<=1e-8){
isTransmissionEvent=false;
return vec3(0.0);
}
lightLocal=normalize(lightLocal);
}
}
}
else{
isTransmissionEvent=true;
if(material.thinWalled){
float nl=cI;
bool ve=nl>=0.5;
cI=ve
?(nl-0.5)*2.0
:nl*2.0;
lightLocal=aI(vec2(cI,gj));
if(ve){
lightLocal.z=-lightLocal.z;
}
else{
isTransmissionEvent=false;
}
}
else{
lightLocal=aI(vec2(cI,gj));
lightLocal.z=-lightLocal.z;
}
}

lightDirection=openpbr_to_world(prepared.basis,lightLocal);

if(lightLocal.z==0.0||(lightLocal.z<0.0)!=isTransmissionEvent){
return vec3(0.0);
}
#ifdef USE_COAT_NORMAL_FRAMES
if(material.coatNormalEnabled&&
((dot(material.geometricNormal,lightDirection)<=0.0)!=isTransmissionEvent)){return vec3(0.0);}
#endif
return openpbr_eval_prepared(prepared,lightDirection,pdf);
}

vec3 AO(
vec3 tangent,
OpenPbrResolvedMaterial material,
vec3 cl,
vec3 bF,
vec3 normal,
out vec3 lightDirection,
out float pdf,
out bool isTransmissionEvent
){
OpenPbrPreparedBsdf prepared=ce(tangent,material,bF,normal);
return openpbr_sample_prepared(prepared,cl,lightDirection,pdf,isTransmissionEvent);
}`,at=b`
vec3 aw(vec3 view,vec2 alpha,vec2 samplePoint){
vec3 tk=vec3(alpha,1.0);
vec3 cn=normalize(tk*view);
float vj=min(cn.z,1.0);
float lD=1.0+vj;
float me=(1.0-samplePoint.y)*lD;
float yM=samplePoint.y*lD;
float AN=me+(1.0-vj);
float dS=sqrt(max(0.0,AN*yM));
float azimuth=TWOPI*samplePoint.x;
vec3 oO=vec3(
cn.x+dS*cos(azimuth),
cn.y+dS*sin(azimuth),
me
);
return normalize(tk*oO);
}

float sampling_ggx_ndf(vec3 sJ,vec2 alpha){
vec3 iw=vec3(
sJ.x/alpha.x,
sJ.y/alpha.y,
sJ.z
);
float denominator=dot(iw,iw);
return 1.0/(
PI*alpha.x*alpha.y*denominator*denominator
);
}

float sampling_ggx_smith_g1(vec3 direction,vec2 alpha){
float fh=abs(direction.z);
if(fh<=1e-8){
return 0.0;
}
vec2 jC=alpha*direction.xy;
float oP=dot(jC,jC)
/(fh*fh);
return 2.0/(1.0+sqrt(1.0+oP));
}

float aE(float cosine){
float dF=clamp(1.0-cosine,0.0,1.0);
return pow(dF,5.0);
}

float sampling_dielectric_fresnel(float J,float cU){
float jR=clamp(abs(J),0.0,1.0);
float mw=cU*cU
*max(0.0,1.0-jR*jR);
if(mw>=1.0){
return 1.0;
}

float pe=sqrt(max(0.0,1.0-mw));
float aZ=(jR-cU*pe)
/max(jR+cU*pe,1e-8);
float uN=(cU*jR-pe)
/max(cU*jR+pe,1e-8);
return 0.5*(
aZ*aZ+uN*uN
);
}

vec2 ha(vec2 samplePoint){
vec2 offset=2.0*samplePoint-vec2(1.0);
if(offset.x==0.0&&offset.y==0.0){
return vec2(0.0);
}

float radius;
float angle;
if(abs(offset.x)>abs(offset.y)){
radius=offset.x;
angle=0.25*PI*(offset.y/offset.x);
}
else{
radius=offset.y;
angle=0.5*PI-0.25*PI*(offset.x/offset.y);
}
return radius*vec2(cos(angle),sin(angle));
}

vec3 aI(vec2 samplePoint){
vec2 ng=ha(samplePoint);
return vec3(
ng,
sqrt(max(0.0,1.0-dot(ng,ng)))
);
}

float aC(float firstPdf,float secondPdf){
float scale=max(firstPdf,secondPdf);
if(scale<=0.0){
return 0.0;
}
vec2 normalized=vec2(firstPdf,secondPdf)/scale;
vec2 squared=normalized*normalized;
return squared.x/(squared.x+squared.y);
}

void sampling_orthonormal_basis(in vec3 normal,out vec3 tangent,out vec3 bitangent){
float jH=normal.z>=0.0?1.0:-1.0;
float factor=-1.0/(jH+normal.z);
float xy=normal.x*normal.y*factor;
tangent=vec3(
1.0+jH*normal.x*normal.x*factor,
jH*xy,
-jH*normal.x
);
bitangent=vec3(
xy,
jH+normal.y*normal.y*factor,
-normal.y
);
}

vec3 sampling_spectral_rgb_filter(vec3 rgb,int channel){
if(channel==0){
return rgb;
}
vec3 yZ=vec3(0.0);
yZ[channel-1]=1.0;
return rgb*yZ;
}

float sampling_cauchy_ior(
float wavelength,
float ig,
float iv,
float wk
){
if(wavelength==0.0||iv<=0.0){
return ig;
}

const float FRAUNHOFER_C=656.3;
const float FRAUNHOFER_D=587.6;
const float FRAUNHOFER_F=486.1;
float lQ=1.0/(
1.0/(FRAUNHOFER_F*FRAUNHOFER_F)
-1.0/(FRAUNHOFER_C*FRAUNHOFER_C)
);
float rj=max(wk/iv,1e-6);
float xr=(ig-1.0)*lQ/rj;
float BY=ig
-xr/(FRAUNHOFER_D*FRAUNHOFER_D);
return BY+xr/(wavelength*wavelength);
}

vec3 gb(
vec3 ht,
float anisotropy,
vec2 samplePoint
){
float cosine;
if(abs(anisotropy)<0.001){
cosine=1.0-2.0*samplePoint.y;
}
else{
float ratio=(1.0-anisotropy*anisotropy)
/(1.0+anisotropy-2.0*anisotropy*samplePoint.y);
cosine=(
ratio*ratio-1.0-anisotropy*anisotropy
)/(2.0*anisotropy);
}

float BD=sqrt(max(0.0,1.0-cosine*cosine));
float azimuth=TWOPI*samplePoint.x;
vec3 tangent;
vec3 bitangent;
sampling_orthonormal_basis(ht,tangent,bitangent);
return tangent*(BD*cos(azimuth))
+bitangent*(BD*sin(azimuth))
+ht*cosine;
}

float bB(float cosine,float anisotropy){
float denominator=1.0+anisotropy*anisotropy
+2.0*anisotropy*cosine;
return INV4PI*(1.0-anisotropy*anisotropy)
/(denominator*sqrt(denominator));
}
`,pr=`
const vec4 hV[128]=vec4[128](
vec4(-0.971247852,-0.202764958,0.999698818,0.0245412290),
vec4(-0.808660269,0.547487736,0.997290432,0.0735645667),
vec4(-0.942509234,0.187289074,0.992479563,0.122410677),
vec4(-0.763038993,-0.558020830,0.985277653,0.170961902),
vec4(-0.929654300,-0.00785388052,0.975702107,0.219101235),
vec4(-0.656618595,0.740912974,0.963776052,0.266712785),
vec4(-0.817265987,0.373183846,0.949528158,0.313681751),
vec4(-0.793490529,-0.386950523,0.932992816,0.359895051),
vec4(-0.860713601,-0.105764769,0.914209723,0.405241340),
vec4(-0.604139447,0.619064212,0.893224299,0.449611336),
vec4(-0.787263036,0.281084418,0.870086968,0.492898226),
vec4(-0.673318744,-0.468566477,0.844853580,0.534997642),
vec4(-0.799623907,0.0901312605,0.817584813,0.575808227),
vec4(-0.570307195,-0.676738262,0.788346410,0.615231633),
vec4(-0.627450705,0.452229142,0.757208824,0.653172851),
vec4(-0.698281944,-0.294418186,0.724247098,0.689540565),
vec4(-0.726036906,-0.153989345,0.689540505,0.724247098),
vec4(-0.523753047,0.608020604,0.653172791,0.757208884),
vec4(-0.671607554,0.233185455,0.615231574,0.788346410),
vec4(-0.491990626,-0.494420350,0.575808167,0.817584813),
vec4(-0.678437173,0.0412081257,0.534997642,0.844853580),
vec4(-0.495611340,-0.807542920,0.492898196,0.870086968),
vec4(-0.508582473,0.402262419,0.449611306,0.893224299),
vec4(-0.537693322,-0.333672792,0.405241281,0.914209783),
vec4(-0.614562631,-0.0568606183,0.359894961,0.932992816),
vec4(-0.452296555,0.809743226,0.313681662,0.949528217),
vec4(-0.492342144,0.317682207,0.266712755,0.963776052),
vec4(-0.403601944,-0.406031638,0.219101220,0.975702107),
vec4(-0.537260950,0.137945175,0.170961857,0.985277653),
vec4(-0.404928178,-0.715918541,0.122410625,0.992479563),
vec4(-0.386338592,0.556550741,0.0735644922,0.997290432),
vec4(-0.445942074,-0.242918074,0.0245411359,0.999698818),
vec4(-0.459759980,-0.175696611,-0.0245412234,0.999698818),
vec4(-0.359771132,0.682195961,-0.0735645741,0.997290432),
vec4(-0.412575692,0.205535084,-0.122410707,0.992479503),
vec4(-0.336475104,-0.646421731,-0.170961946,0.985277653),
vec4(-0.429363400,0.0166855231,-0.219101310,0.975702107),
vec4(-0.319253087,-0.925218344,-0.266712844,0.963776052),
vec4(-0.294470191,0.430103362,-0.313681722,0.949528158),
vec4(-0.281283021,-0.387403429,-0.359895051,0.932992816),
vec4(-0.358183086,-0.0808178857,-0.405241340,0.914209723),
vec4(-0.271769434,0.854052365,-0.449611366,0.893224299),
vec4(-0.244775921,0.311606824,-0.492898166,0.870087028),
vec4(-0.244355842,-0.552090824,-0.534997702,0.844853520),
vec4(-0.283291280,0.112162955,-0.575808167,0.817584813),
vec4(-0.224362880,-0.823741674,-0.615231693,0.788346350),
vec4(-0.210826442,0.610893846,-0.653172851,0.757208824),
vec4(-0.191608176,-0.297364026,-0.689540684,0.724246979),
vec4(-0.207833603,-0.124338157,-0.724247158,0.689540505),
vec4(-0.176593989,0.814833522,-0.757208824,0.653172851),
vec4(-0.158949688,0.293469012,-0.788346469,0.615231514),
vec4(-0.152046368,-0.648668587,-0.817584813,0.575808167),
vec4(-0.167782038,0.0643178672,-0.844853640,0.534997463),
vec4(-0.128430068,-0.907204390,-0.870087028,0.492898136),
vec4(-0.115809105,0.572147131,-0.893224299,0.449611366),
vec4(-0.103222348,-0.403248310,-0.914209783,0.405241221),
vec4(-0.112737618,-0.0319865458,-0.932992816,0.359895051),
vec4(-0.0796749964,0.955433667,-0.949528217,0.313681602),
vec4(-0.0672519580,0.453793734,-0.963776052,0.266712725),
vec4(-0.0551275201,-0.538435221,-0.975702167,0.219101071),
vec4(-0.0426490456,0.204346836,-0.985277653,0.170961812),
vec4(-0.0306719355,-0.790655255,-0.992479503,0.122410700),
vec4(-0.0184057076,0.708510995,-0.997290492,0.0735644475),
vec4(-0.00613544276,-0.291185349,-0.999698818,0.0245412104),
vec4(0.00613530306,-0.244297966,-0.999698818,-0.0245413855),
vec4(0.0184059385,0.755400777,-0.997290432,-0.0735646188),
vec4(0.0306059923,0.253786176,-0.992479503,-0.122410871),
vec4(0.0429276451,-0.743136168,-0.985277653,-0.170961991),
vec4(0.0701737553,0.00441496586,-0.975702107,-0.219101235),
vec4(0.0674433559,-0.992085159,-0.963776052,-0.266712904),
vec4(0.0794365108,0.499346048,-0.949528158,-0.313681781),
vec4(0.0915081054,-0.485832185,-0.932992756,-0.359895200),
vec4(0.101071075,-0.0861614645,-0.914209723,-0.405241400),
vec4(0.116242222,0.872919321,-0.893224180,-0.449611515),
vec4(0.126407236,0.359021723,-0.870086908,-0.492898285),
vec4(0.139908314,-0.603366435,-0.844853580,-0.534997642),
vec4(0.168981716,0.0979395211,-0.817584693,-0.575808346),
vec4(0.164669126,-0.853637457,-0.788346410,-0.615231633),
vec4(0.175589874,0.605686426,-0.757208705,-0.653172970),
vec4(0.181917489,-0.321471483,-0.724247038,-0.689540625),
vec4(0.219242185,-0.135647133,-0.689540565,-0.724247098),
vec4(0.212299466,0.790099680,-0.653172910,-0.757208765),
vec4(0.208243251,0.240495890,-0.615231574,-0.788346469),
vec4(0.234419063,-0.640313387,-0.575808048,-0.817584932),
vec4(0.315854102,0.0532567836,-0.534997344,-0.844853759),
vec4(0.260333687,-0.894772291,-0.492898196,-0.870086968),
vec4(0.265374005,0.502337217,-0.449611217,-0.893224359),
vec4(0.267429054,-0.339113116,-0.405241072,-0.914209843),
vec4(0.380209267,-0.0445682108,-0.359895110,-0.932992756),
vec4(0.307221651,0.891683638,-0.313681692,-0.949528217),
vec4(0.296788067,0.329054117,-0.266712576,-0.963776112),
vec4(0.317195147,-0.457708418,-0.219100907,-0.975702226),
vec4(0.419729054,0.148764044,-0.170961887,-0.985277653),
vec4(0.349995196,-0.727014899,-0.122410536,-0.992479563),
vec4(0.356363803,0.594497383,-0.0735642835,-0.997290492),
vec4(0.434345096,-0.231501341,-0.0245412868,-0.999698818),
vec4(0.480473697,-0.164373189,0.0245413091,-0.999698818),
vec4(0.392657876,0.681903303,0.0735647827,-0.997290432),
vec4(0.492657542,0.218807966,0.122411035,-0.992479503),
vec4(0.409054011,-0.584142148,0.170961916,-0.985277653),
vec4(0.569577277,0.0289491210,0.219101399,-0.975702107),
vec4(0.442882210,-0.855257273,0.266713053,-0.963775992),
vec4(0.459734946,0.387970626,0.313681692,-0.949528217),
vec4(0.513070345,-0.343044043,0.359895140,-0.932992756),
vec4(0.629031241,-0.0690753013,0.405241549,-0.914209664),
vec4(0.483215511,0.773316741,0.449611664,-0.893224120),
vec4(0.586818159,0.310843110,0.492898226,-0.870086968),
vec4(0.528679490,-0.427168757,0.534997761,-0.844853461),
vec4(0.683721542,0.126429096,0.575808465,-0.817584634),
vec4(0.517971814,-0.658907175,0.615231574,-0.788346410),
vec4(0.548397303,0.476606160,0.653172910,-0.757208765),
vec4(0.695181608,-0.259932309,0.689540744,-0.724246919),
vec4(0.748597383,-0.117820688,0.724247038,-0.689540625),
vec4(0.556980729,0.641256869,0.757208884,-0.653172791),
vec4(0.741829991,0.268901259,0.788346529,-0.615231454),
vec4(0.647817433,-0.477341115,0.817584991,-0.575807929),
vec4(0.816602290,0.0779312477,0.844853580,-0.534997642),
vec4(0.599919200,-0.671730816,0.870087087,-0.492898077),
vec4(0.724726558,0.447135508,0.893224418,-0.449611068),
vec4(0.810727239,-0.307791352,0.914209723,-0.405241370),
vec4(0.882583082,-0.0201240778,0.932992816,-0.359894961),
vec4(0.645550549,0.729843259,0.949528277,-0.313681543),
vec4(0.839177251,0.362342149,0.963776171,-0.266712397),
vec4(0.839526892,-0.399391353,0.975702107,-0.219101220),
vec4(0.928934336,0.175204813,0.985277653,-0.170961723),
vec4(0.774228692,-0.569184363,0.992479563,-0.122410372),
vec4(0.815476179,0.537282884,0.997290432,-0.0735645965),
vec4(0.968665719,-0.214761987,0.999698818,-0.0245411228)
);
`,hr=pr+`
void aovReflectance(OpenPbrPreparedBsdf prepared,bool wantDiffuse,bool wantSpecular,out vec3 diffuse,out vec3 specular){
diffuse=vec3(0.0);specular=vec3(0.0);
vec3 view=prepared.viewLocal;
if(view.z<=1e-6){return;}
OpenPbrResolvedMaterial material=prepared.material;
vec2 alpha=vec2(material.alphaX,material.alphaY);
float oA=sampling_ggx_smith_g1(view,alpha);
float kv=prepared.weights[OPENPBR_LOBE_DIFFUSE];
float gH=prepared.weights[OPENPBR_LOBE_METAL];
float specularWeight=prepared.weights[OPENPBR_LOBE_SPECULAR];
float ex=1.0;
if(wantSpecular&&prepared.dielectricMsProbability>0.0){
ex=max(aV(prepared.refractionEtaTOverEtaI,prepared.specularAlpha),1e-12);
}
vec3 cn=normalize(vec3(alpha,1.0)*view);
float vj=min(cn.z,1.0);
float lD=1.0+vj;
uint count=256u;
for(uint i=0u;i<uint(NO_UNROLL(256));i++){
uint pair=i/2u;
vec2 u=vec2((float(pair)+0.5)/float(count/2u),
fract(float(reverseBits(pair))*2.3283064365386963e-10+0.37));
vec4 proposal=hV[pair];

bool iH=prepared.specularAlpha<0.001;
vec3 light=vec3(proposal.xy,sqrt(max(0.0,1.0-dot(proposal.xy,proposal.xy))));
if(iH){light=aI(u);}
if((i&1u)!=0u){
float me=(1.0-u.y)*lD;
float dS=sqrt(max(0.0,(me+(1.0-vj))*(u.y*lD)));
vec3 U=normalize(vec3(alpha,1.0)*vec3(cn.xy+dS*proposal.zw,me));
if(iH){U=aw(view,alpha,u);}
light=reflect(-view,U);
}

if(light.z<=0.0){continue;}
vec3 U=normalize(view+light);
float specularPdf=oA*sampling_ggx_ndf(U,alpha)/(4.0*view.z);
float pdf=0.5*(light.z*INVPI+specularPdf);

vec3 au=openpbr_to_local(prepared.basis,openpbr_to_world(prepared.basis,light));
if(au.z<=0.0){continue;}
float scale=abs(au.z)/(pdf*float(count));
if(wantDiffuse&&kv>0.0){
float compensation=prepared.diffuseSpecularEnergyCompensation*aq(
prepared.specularEtaTOverEtaI,prepared.specularAlpha,abs(au.z));
float unusedPdf=0.0;
diffuse+=kv*br(material,prepared.diffuseColor,
view,au,compensation,unusedPdf)*scale;
}
if(wantSpecular){
vec3 evaluatedHalf=normalize(view+au);
float viewHalf=abs(dot(view,evaluatedHalf));
vec3 fresnel=vec3(0.0);
if(specularWeight>0.0){
vec3 dielectric=vec3(ae(viewHalf,material.relativeIor));
if(material.thinWalled){dielectric=ap(dielectric,material.transmissionWeight);}
fresnel+=specularWeight*material.specularColor*dielectric;
}
if(gH>0.0){
fresnel+=gH*material.specularWeight*openpbr_metal_fresnel(viewHalf,
material.baseWeight*material.baseColor,material.specularColor);
}
float wN=sampling_ggx_ndf(evaluatedHalf,alpha)*oA
*sampling_ggx_smith_g1(au,alpha)/(4.0*max(au.z*view.z,1e-8));
vec3 reflection=fresnel*wN;
if(gH>0.0&&prepared.metalMsFactor>0.0){
float factor=min(prepared.metalMsFactor*aN(prepared.specularAlpha,au.z),1.0/max(au.z,1e-8));
reflection+=gH*prepared.metalMsScale*factor*INVPI;
}
if(prepared.dielectricMsProbability>0.0){
float sC=prepared.dielectricMsViewLoss*aS(
prepared.refractionEtaTOverEtaI,prepared.specularAlpha,abs(au.z))/ex;
float factor=min(sC*prepared.dielectricMsReflectionRatio,1.0/abs(au.z));
reflection+=prepared.dielectricMsReflectionScale*factor*INVPI;
}
specular+=reflection*scale;
}
}
return;
}
`,De=b`
#define PI 3.14159265359
#define TWOPI 6.28318530718
#define INVPI 0.31830988618
#define INVPI2 0.10132118364
#define EPS 0.0005
#define INF 1.0e999
#define INV4PI 0.07957747154594766

#define ROUGHNESS_MIN 0.001

float rayRoundoff(vec3 position,float distance){
vec3 p=abs(position);
return max(max(p.x,max(p.y,p.z)),abs(distance))*4.7683716e-7;
}

float surfaceRayRoundoff(vec3 position,vec3 aF){
return rayRoundoff(max(abs(position),abs(aF)),0.0);
}

vec3 offsetSurfaceRay(vec3 position,vec3 geometricNormal,vec3 direction,vec3 aF){
vec3 normal=dot(geometricNormal,direction)>=0.0?geometricNormal:-geometricNormal;
return position+normal*surfaceRayRoundoff(position,aF);
}

vec3 gn(vec3 position,vec3 direction,vec3 aF){
float sc=surfaceRayRoundoff(position,aF);
bool Cl=distance(aF,position)<=2.0*sc;
return position+(Cl?sc:-sc)*direction;
}

`;function Vt(o={}){return xe({uniforms:{lightsTex:n.uniform("sampler2D"),iesProfileData:n.uniform("sampler2D"),iesProfileColumns:n.uniform("int",1),pixelSize:n.uniform("vec2"),jitter:n.uniform("vec2"),sampleCount:n.uniform("int"),envLightSelectionPmf:n.uniform("float",0)},defines:{STANDARD:0,UNLIT:va,SHADOW_CATCHER:ha,SPOT_LIGHT:pa},main:b`
const vec3 luminance=vec3(0.2126,0.7152,0.0722);
const int FZ=8;

#define RAY_MAX_DISTANCE 9999.0

#define NO_UNROLL(X) (X + min(0, sampleCount))
#define NO_UNROLLU(X) (X + uint(min(0, sampleCount)))

bool bI(int materialType,bool fromEye){
return materialType==STANDARD||materialType==UNLIT||(!fromEye&&materialType==SHADOW_CATCHER);
}

struct Ray{
vec3 o;
vec3 d;
float tMin;
int minOrder;
};

struct SurfaceInteraction{
bool hit;
float rayT;
int sourceOrder;
vec3 position;
vec3 normal; 
#ifdef USE_COAT_NORMAL_FRAMES
vec3 coatNormal;
#endif
vec3 vertexNormal; 
vec3 shadowOffset; 

vec2 uv;
vec2 uv1;
vec3 vertexColor;

#ifdef USE_TANGENT
vec3 tangent;
#endif
vec3 directionTangent;
vec3 directionBitangent;
vec3 geometryTangent;
vec3 geometryBitangent;
vec3 faceNormal; 

bool isTransparency;

bool albedoSampled;

int triangleIndex;
int instanceIndex;
int materialIndex;
#ifdef AOV_TRACE
vec2 barycentrics;
#endif

int mediumType;
vec3 mediumExtinction;
vec3 mediumScattering;
float mediumAnisotropy;
};

struct OpenPbrResolvedMaterial{
int materialType;

float specularRoughness;${o.core0??""}
float baseMetalness;
vec3 baseColor;
float specularIor;
vec3 emission;
float transmissionWeight;
bool thinWalled;
float specularAnisotropy;
float alpha;

float transmissionDispersionScale;
float dispersionAbbeNumber;
float thinFilmThickness;
float thinFilmIor;
float thinFilmWeight;

int mediumType;
vec3 mediumExtinction;
vec3 mediumScattering;
float mediumAnisotropy;

float baseWeight;
float diffuseRoughness;
float specularWeight;
vec3 specularColor;
float subsurfaceWeight;
vec3 subsurfaceColor;
vec3 transmissionColor;
float fuzzWeight;
vec3 fuzzColor;
float fuzzRoughness;
float coatWeight;
vec3 coatColor;
float coatRoughness;
float coatAnisotropy;
vec2 anisotropyDirection;
int anisotropyDirectionEnabled;
float coatAnisotropyRotation;
vec3 directionTangent;
vec3 directionBitangent;
vec3 geometryTangent;
vec3 geometryBitangent;
#ifdef USE_COAT_NORMAL_FRAMES
vec3 coatNormal;
bool coatNormalEnabled;
vec3 geometricNormal;
#endif
float coatIor;
float coatDarkening;

float bevel;

float relativeIor;
bool inside;
float alphaX;
float alphaY;
};

struct Light{
vec3 position;
vec3 emission;
vec3 u;
vec3 v;
float radius;
float area;
float type;
int textureIndex;
float spread;
float selectionPmf;
float selectionCdf;
vec3 iesReference;
};

void initRay(inout Ray ray,vec3 origin,vec3 direction){
ray.o=origin;
ray.d=direction;
ray.tMin=0.0;
ray.minOrder=-1;
}

ivec2 zF(int i,int lj){
ivec2 u;
u.y=i>>lj; 
u.x=i-(u.y<<lj); 
return u;
}

vec4 fetchData(sampler2D s,int i,int lj){
return texelFetch(s,zF(i,lj),0);
}

ivec4 fetchData(highp isampler2D s,int i,int lj){
return texelFetch(s,zF(i,lj),0);
}

struct Path{

bool scatteringMediumEntered;
bool hitLight;
Ray ray;
vec3 li;
float alpha;
vec3 beta;
bool fromEye;
bool abort;
float scatteringPdf;
bool scatteringIsDelta;
bool isNextRefraction;${o.core1??""}
};

void ck(inout Ray ray,SurfaceInteraction si){
ray.tMin=si.rayT;
ray.minOrder=si.sourceOrder;
}

struct LightSampleRec{
vec3 normal;
vec3 emission;
vec3 direction;
float dist;
float pdf;
bool isDelta;
int sourceType;
int sourceIndex;
};

Light fetchLight(int i){
int firstTexel=i*6;
vec4 positionAndPmf=texelFetch(
lightsTex,
ivec2(firstTexel,0),
0
);
vec4 emissionAndCdf=texelFetch(
lightsTex,
ivec2(firstTexel+1,0),
0
);
vec4 se=texelFetch(
lightsTex,
ivec2(firstTexel+2,0),
0
);
vec4 oS=texelFetch(
lightsTex,
ivec2(firstTexel+3,0),
0
);
vec4 shape=texelFetch(
lightsTex,
ivec2(firstTexel+4,0),
0
);
return Light(
positionAndPmf.xyz,
emissionAndCdf.xyz,
se.xyz,
oS.xyz,
shape.x,
shape.y,
shape.z,
int(oS.w),
se.w,
positionAndPmf.w,
emissionAndCdf.w,
texelFetch(lightsTex,ivec2(firstTexel+5,0),0).xyz
);
}

float cV(int eA,int ov){
int jJ=eA+ov/4;
vec4 packed=texelFetch(
iesProfileData,
ivec2(jJ%iesProfileColumns,jJ/iesProfileColumns),
0
);
return packed[ov%4];
}

float nG(int eA,vec2 uv){
if(eA<0)return 1.0;
vec2 pixel=fract(uv)*128.0-0.5;
ivec2 p0=ivec2(floor(pixel));
vec2 f=fract(pixel);
int xa=p0.x<0?127:p0.x;
int xb=p0.x>=127?0:p0.x+1;
int ya=p0.y<0?127:p0.y;
int yb=p0.y>=127?0:p0.y+1;
float a=cV(eA,ya*128+xa);
float b=cV(eA,ya*128+xb);
float c=cV(eA,yb*128+xa);
float d=cV(eA,yb*128+xb);
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}

float evaluateSpotEmissionMultiplier(Light light,vec3 ei){
vec3 axis=normalize(light.u);
float cL=dot(axis,ei);
float CK=light.v.y>light.v.x+1e-6
?smoothstep(light.v.x,light.v.y,cL)
:step(light.v.x,cL);
if(CK<=0.0||light.textureIndex<0)return CK;
vec3 oC=light.iesReference;
vec3 qE=cross(axis,oC);
float vertical=acos(clamp(cL,-1.0,1.0));
float horizontal=atan(dot(ei,qE),dot(ei,oC));
return CK*nG(light.textureIndex,vec2(vertical/PI,horizontal/TWOPI+0.5));
}
`})}const fe=Vt();function jt(o={}){return xe({uniforms:{materialBuffer:n.uniform("sampler2D"),materialBufferColumns:n.uniform("int",1),mapInfo:n.arrayUniform("vec4","NUM_MAPS"),mapTransform:n.arrayUniform("vec4","NUM_MAPS"),mapUvChannel:n.arrayUniform("float","NUM_MAPS"),mapColorLinear:n.arrayUniform("float","NUM_MAPS"),mapWrap:n.arrayUniform("vec2","NUM_MAPS"),map:n.uniform("sampler2DArray")},defines:{NUM_MATERIALS:1},main:b`
${ga()}
#ifdef HAS_GLTF_ANISOTROPY
vec2 eg(float roughness,float strength){
if(strength==0.0){return vec2(roughness,0.0);}
float u=roughness*roughness;
float a=u+(1.0-u)*strength*strength;
if(a==0.0){return vec2(0.0);}
return vec2(pow((a*a+u*u)*0.5,0.25),clamp(1.0-u/a,0.0,1.0));
}

#endif

vec3 pm(vec3 c){
return mix(pow(c*0.9478672986+0.0521327014,vec3(2.4)),c*0.0773993808,vec3(lessThan(c,vec3(0.04045))));
}
vec4 fetchMatData(int i){
return fetchData(materialBuffer,i,materialBufferColumns);
}

float ou(float alpha,int alphaMode,float alphaCutoff){
if(alphaMode== ${mt.opaque}){
return 1.0;
}
if(alphaMode== ${mt.mask}){
return alpha>=alphaCutoff?1.0:0.0;
}
return alpha;
}

float DK(int idx){
return fetchMatData(idx*MAT_DATA_SIZE+MAT_ROW_COLOR).w;
}

vec2 ad(int val){
return vec2(float(val>>8),float(val&0xff)/255.0);
}

#ifdef NUM_MAPS
vec3 decodeMapColor(int index,vec3 c){
if(int(round(mapColorLinear[index]))%2==1){return c;}
return pm(c);
}
bool iO(int index){
#ifdef NUM_UDIM_MAPS
return mapColorLinear[index]>1.5;
#else
return false;
#endif
}

vec2 getMapSize(int index){
return mapInfo[index].xy;
}

float getMapLayer(int index){
return floor(mapInfo[index].z);
}

vec2 getMapOffset(int index){
return vec2(fract(mapInfo[index].z),mapInfo[index].w);
}

float wrapMapCoordinate(float value,float mode){
if(mode<0.5)return fract(value);
if(mode<1.5)return clamp(value,0.0,1.0);
return 1.0-abs(1.0-(value-2.0*floor(value*0.5)));
}

vec2 wrappedMapUv(int index,vec2 uv){
vec4 transform=mapTransform[index];
vec2 value=uv*transform.xy+transform.zw;
if(iO(index))return value/10.0;
return vec2(wrapMapCoordinate(value.x,mapWrap[index].x),wrapMapCoordinate(value.y,mapWrap[index].y));
}

vec2 getMapUV(int index,vec2 uv){
vec2 ih=wrappedMapUv(index,uv);
vec2 hL=1.0/vec2(textureSize(map,0).xy);
vec2 eD=getMapOffset(index);
vec2 ik=getMapSize(index)+hL;
if(iO(index)){
vec2 fL=0.5*hL/ik;
vec2 cell=floor(ih*10.0);
ih=(cell+clamp(fract(ih*10.0),fL*10.0,1.0-fL*10.0))/10.0;
}
vec2 th=eD-0.5*hL;
vec2 oG=eD+ik-hL;
return clamp(
th+ih*ik,
eD,
oG
);
}

vec2 getMapUvSet(int index,vec2 uv,vec2 uv1){
return mapUvChannel[index]>0.5?uv1:uv;
}

vec4 fC(int index,ivec2 coordinate,ivec2 size,ivec2 origin,vec2 modes){
ivec2 p=clamp(coordinate,ivec2(0),size-1);
if(modes.x<0.5)p.x=((coordinate.x%size.x)+size.x)%size.x;
if(modes.y<0.5)p.y=((coordinate.y%size.y)+size.y)%size.y;
return texelFetch(map,ivec3(origin+p,int(getMapLayer(index))),0);
}

vec4 sampleMap(int index,vec2 uv){
vec2 transformed=uv*mapTransform[index].xy+mapTransform[index].zw;
if(iO(index)&&(transformed.x<0.0||transformed.y<0.0||transformed.x>=10.0||transformed.y>=10.0))return vec4(0.0);
ivec2 size=ivec2(round(getMapSize(index)*vec2(textureSize(map,0).xy)+1.0));
vec2 texel=wrappedMapUv(index,uv)*vec2(size)-0.5;
vec2 modes=mapWrap[index];
if(!iO(index)&&((size.x>1&&modes.x<0.5&&(texel.x<0.0||texel.x>float(size.x-1)))||
(size.y>1&&modes.y<0.5&&(texel.y<0.0||texel.y>float(size.y-1))))){
ivec2 base=ivec2(floor(texel));
vec2 weight=fract(texel);
ivec2 origin=ivec2(round(getMapOffset(index)*vec2(textureSize(map,0).xy)-0.5));
return mix(
mix(fC(index,base,size,origin,modes),fC(index,base+ivec2(1,0),size,origin,modes),weight.x),
mix(fC(index,base+ivec2(0,1),size,origin,modes),fC(index,base+ivec2(1,1),size,origin,modes),weight.x),weight.y);
}
return texture(map,vec3(getMapUV(index,uv),getMapLayer(index)));
}
#endif

vec2 aH(float roughness,float anisotropy){
float alpha=roughness*roughness;
float uc=ROUGHNESS_MIN*ROUGHNESS_MIN;
if(anisotropy==0.0){return vec2(max(uc,alpha));}
float dF=1.0-anisotropy;
float zT=alpha*sqrt(2.0/(1.0+dF*dF));
return max(vec2(uc),vec2(zT,dF*zT));
}

vec4 fetchIns(int i);
vec3 nk(int instanceIndex){
if(instanceIndex<0)return vec3(1.0);
return fetchIns(instanceIndex* ${P+""} +9).rgb;
}

void getMaterial(
inout OpenPbrResolvedMaterial mat,
int materialIndex,
vec2 uv,
vec2 uv1,
int instanceIndex,
vec3 vertexColor
){
int i=materialIndex*MAT_DATA_SIZE;
vec4 tD=fetchMatData(i+MAT_ROW_COLOR);
vec4 roughnessAndNormal=fetchMatData(i+MAT_ROW_ROUGHNESS_NORMAL);
vec4 hg=fetchMatData(i+MAT_ROW_METALLIC_MAPS);
vec4 iU=fetchMatData(i+MAT_ROW_EMISSION);
vec4 hT=fetchMatData(i+MAT_ROW_IOR_TRANSMISSION);
vec4 misc=fetchMatData(i+MAT_ROW_MISC);
vec4 rI=fetchMatData(i+MAT_ROW_ALPHA_FILM);
vec4 pa=fetchMatData(i+MAT_ROW_BASE_CONTROLS);
vec4 tQ=fetchMatData(i+MAT_ROW_SPECULAR_FUZZ);
vec4 subsurface=fetchMatData(i+MAT_ROW_SUBSURFACE);
vec4 Hg=fetchMatData(i+MAT_ROW_FUZZ);
vec4 coat=fetchMatData(i+MAT_ROW_COAT);
vec4 pd=fetchMatData(i+MAT_ROW_COAT_CONTROLS);
vec4 qM=fetchMatData(i+MAT_ROW_FILM_DISPERSION);
vec4 rE=fetchMatData(i+MAT_ROW_STANDALONE_MAPS);
int mapAlphaUsage=int(misc.a);

mat.baseColor=tD.rgb;
mat.materialType=int(tD.w);
mat.specularRoughness=roughnessAndNormal.x;
mat.baseMetalness=hg.x;
mat.specularAnisotropy=clamp(hg.y,0.0,1.0);
mat.emission=iU.rgb;
mat.inside=false;
mat.specularIor=hT.x;
mat.transmissionWeight=hT.y;
#ifdef HAS_MEDIUM
mat.mediumType=int(hT.z);
#else
mat.mediumType=0;
#endif
mat.thinWalled=hT.w>0.5;
mat.bevel=misc.r;
mat.transmissionDispersionScale=misc.g;
mat.dispersionAbbeNumber=max(qM.y,1e-6);
mat.thinFilmThickness=misc.b;
mat.thinFilmIor=rI.b;
mat.thinFilmWeight=clamp(qM.x,0.0,1.0);

mat.thinFilmThickness*=1000.0;
mat.baseWeight=clamp(pa.x,0.0,1.0);
mat.diffuseRoughness=clamp(pa.y,0.0,1.0);
mat.specularWeight=max(0.0,pa.z);
mat.subsurfaceWeight=clamp(pa.w,0.0,1.0);
mat.specularColor=max(tQ.rgb,vec3(0.0));
mat.fuzzWeight=clamp(tQ.w,0.0,1.0);
mat.subsurfaceColor=max(subsurface.rgb,vec3(0.0));
mat.transmissionColor=max(fetchMatData(i+MAT_ROW_TRANSMISSION_COLOR).rgb,vec3(0.0));
mat.fuzzColor=max(Hg.rgb,vec3(0.0));
mat.fuzzRoughness=clamp(Hg.w,0.0,1.0);
mat.coatColor=max(coat.rgb,vec3(0.0));
mat.coatWeight=clamp(coat.w,0.0,1.0);
mat.coatRoughness=clamp(pd.x,ROUGHNESS_MIN,1.0);
mat.coatAnisotropy=clamp(pd.y,0.0,1.0);
mat.coatIor=max(pd.z,1.0);
mat.coatDarkening=clamp(pd.w,0.0,1.0);

#ifdef HAS_MEDIUM
mat.mediumExtinction=max(fetchMatData(i+MAT_ROW_MEDIUM_EXTINCTION).rgb,vec3(0.0));
mat.mediumAnisotropy=clamp(fetchMatData(i+MAT_ROW_MEDIUM_EXTINCTION).a,-1.0,1.0);
mat.mediumScattering=max(fetchMatData(i+MAT_ROW_MEDIUM_SCATTERING).rgb,vec3(0.0));
mat.mediumType=max(max(mat.mediumExtinction.x,mat.mediumExtinction.y),mat.mediumExtinction.z)>0.0?1:0;
#endif

#ifdef HAS_ALPHA
mat.alpha=rI.r;
#else
mat.alpha=1.0;
#endif

#ifdef NUM_DIFFUSE_MAPS
int diffuseMapIndex=int(hg.z);
if(diffuseMapIndex>=0){
vec4 diffuse=sampleMap(
diffuseMapIndex,getMapUvSet(diffuseMapIndex,uv,uv1)
);

mat.baseColor*=decodeMapColor(diffuseMapIndex,diffuse.rgb);

if(mapAlphaUsage== ${Qe.transmission+""}){
mat.transmissionWeight=1.0-diffuse.a;
}
else if(mapAlphaUsage== ${Qe.alpha+""}){
mat.alpha*=diffuse.a;
}
}
#endif

${V("alphaMap","glsl")}

mat.alpha=ou(
mat.alpha,int(fetchMatData(i+MAT_ROW_ALPHA).w),rE.w
);

${V("transmissionMap","glsl")}

#ifdef NUM_METALLIC_ROUGHNESS_MAPS
int metallicRoughnessMapIndex=int(hg.w);
if(metallicRoughnessMapIndex>=0){
vec4 gI=sampleMap(
metallicRoughnessMapIndex,
getMapUvSet(metallicRoughnessMapIndex,uv,uv1)
);
mat.baseMetalness*=gI.b;
mat.specularRoughness*=gI.g;
}
#endif

${V("roughnessMap","glsl")}

${V("metalnessMap","glsl")}

#ifdef NUM_EMISSIVE_MAPS
int emissiveMapIndex=int(iU.w);
if(emissiveMapIndex>=0){
vec3 emissive=sampleMap(
emissiveMapIndex,getMapUvSet(emissiveMapIndex,uv,uv1)
).rgb;
mat.emission*=decodeMapColor(emissiveMapIndex,emissive);
}
#endif

#ifdef NUM_COAT_WEIGHT_MAPS
int jl=int(fetchMatData(i+MAT_ROW_LAYER_MAPS).x);
if(jl>=0&&mat.materialType==0){
float wB=clamp(coat.w,0.0,1.0)*sampleMap(
jl,getMapUvSet(jl,uv,uv1)
).r;
mat.emission*=mix(vec3(1.0),sqrt(max(coat.rgb,vec3(0.0))),wB);
}
#endif

${_a("glsl")}

${V("coatWeightMap","glsl")}
#ifdef USE_COAT_NORMAL_FRAMES

mat.coatNormalEnabled=mat.coatWeight>0.0&&(roughnessAndNormal.y>=0.0||fetchMatData(i+MAT_ROW_LAYER_MAPS).z>=0.0);
#endif

${V("coatRoughnessMap","glsl")}

${V("fuzzColorMap","glsl")}

${V("fuzzRoughnessMap","glsl")}

${V("specularWeightMap","glsl")}

${V("specularColorMap","glsl")}

vec4 nN=fetchMatData(i+MAT_ROW_DIRECTION_NORMAL);
mat.anisotropyDirection=vec2(1.0,0.0);
mat.anisotropyDirectionEnabled=nN.y!=0.0?1:0;
#ifdef USE_MATERIALX_NORMAL_MAPS
if(fract(roughnessAndNormal.y)>0.25)mat.anisotropyDirectionEnabled|=2;
#endif
mat.coatAnisotropyRotation=fetchMatData(i+MAT_ROW_FILM_TEXTURE).x;
#ifdef NUM_ANISOTROPY_MAPS
if(nN.x>=0.0){
int index=int(nN.x);
vec4 texel=sampleMap(index,getMapUvSet(index,uv,uv1));
mat.specularAnisotropy*=texel.b;
vec2 direction=texel.rg*2.0-1.0;
if(dot(direction,direction)>1e-4)mat.anisotropyDirection=normalize(direction);
mat.anisotropyDirectionEnabled|=1;
}
#endif
#ifdef HAS_GLTF_ANISOTROPY
if(fetchMatData(i+MAT_ROW_FILM_TEXTURE).y>0.5&&mat.specularAnisotropy>0.0){
vec2 native=eg(clamp(mat.specularRoughness,0.0,1.0),mat.specularAnisotropy);
mat.specularRoughness=native.x;
mat.specularAnisotropy=native.y;
}
#endif
if((mat.anisotropyDirectionEnabled&1)!=0){
float theta=nN.y;
vec2 d=mat.anisotropyDirection;
mat.anisotropyDirection=vec2(cos(theta)*d.x-sin(theta)*d.y,sin(theta)*d.x+cos(theta)*d.y);
}

if(mat.coatWeight>0.0&&mat.coatRoughness>0.0){
float jf=mat.specularRoughness*mat.specularRoughness;
float jh=mat.coatRoughness*mat.coatRoughness;
mat.specularRoughness=mix(mat.specularRoughness,
pow(min(1.0,jf*jf+2.0*jh*jh),0.25),mat.coatWeight);
}
vec3 color=nk(instanceIndex)*vertexColor;
mat.baseColor*=color;
if(mat.materialType==UNLIT)mat.emission*=color;

${o.material0??""}  mat.specularRoughness=clamp(mat.specularRoughness,ROUGHNESS_MIN,1.0);
mat.baseMetalness=clamp(mat.baseMetalness,0.0,1.0);
vec2 specularAlpha=aH(mat.specularRoughness,mat.specularAnisotropy);
mat.alphaX=specularAlpha.x;
mat.alphaY=specularAlpha.y;
}

#if defined(NUM_NORMAL_MAPS)
vec3 sG(int materialIndex,vec2 uv,vec3 normal,vec3 dp1,vec3 dp2,vec2 duv1,vec2 sA){
int i=materialIndex*MAT_DATA_SIZE;
vec4 roughnessAndNormal=fetchMatData(i+MAT_ROW_ROUGHNESS_NORMAL);
int normalMapIndex=int(roughnessAndNormal.y);
if(normalMapIndex>=0
#ifdef USE_MATERIALX_NORMAL_MAPS
&&fract(roughnessAndNormal.y)<0.25
#endif
){

vec3 xC=cross(dp2,normal);
vec3 xB=cross(normal,dp1);
vec3 dpdu=xC*duv1.x+xB*sA.x;
vec3 Ak=xC*duv1.y+xB*sA.y;
float ez=max(dot(dpdu,dpdu),dot(Ak,Ak));
if(ez>1e-12){
float Az=inversesqrt(ez);
dpdu*=Az;
Ak*=Az;
}
else{

vec3 rv=abs(normal.z)<0.999
?vec3(0.0,0.0,1.0)
:vec3(0.0,1.0,0.0);
dpdu=normalize(cross(rv,normal));
Ak=cross(normal,dpdu);
}

vec3 n=2.0*sampleMap(normalMapIndex,uv).rgb-1.0;
n.xy*=roughnessAndNormal.zw;
n=normalize(n);

mat3 tbn=mat3(dpdu,Ak,normal);

return normalize(tbn*n);
}else{
return normal;
}
}
#endif

#ifdef USE_MATERIALX_NORMAL_MAPS
void materialx_normal(inout SurfaceInteraction si){
vec4 m=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_ROUGHNESS_NORMAL);
if(fract(m.y)<0.25)return;
int index=int(m.y);
vec3 value=sampleMap(index,getMapUvSet(index,si.uv,si.uv1)).rgb;
vec3 d=value*2.0-1.0;
if(dot(value,value)==0.0)d=vec3(0.0,0.0,1.0);
si.normal=normalize(normalize(si.geometryTangent)*d.x*m.z+normalize(si.geometryBitangent)*d.y*m.w+si.vertexNormal*d.z);
}
#endif

`})}const de=jt();function $e(o,e="",t="RAY_MAX_DISTANCE",a=!0,i="resolveCoincident"){const r=b`
ivec3 vertexOffset=ivec3(floatBitsToInt(fetchIns(insIdx* ${P}).y));
for(int k=0;k<primitiveCount;k++){
int triangleIndex=primitiveOffset+k;
${e}
vec4 r3=fetchBVH(triangleIndex);
ivec3 index=floatBitsToInt(r3.xyz)+vertexOffset;
fO tri=fO(fetchData(positionBuffer,index.x,vertexColumns).xyz,
fetchData(positionBuffer,index.y,vertexColumns).xyz,
fetchData(positionBuffer,index.z,vertexColumns).xyz);
fa hit=gG(o,d,tri,eu,he,eX);

if(hit.t>0.0&&hit.t<=eX){
vec3 e1=tri.p1-tri.p0;
vec3 e2=tri.p2-tri.p0;
vec3 faceNormal=normalize(cross(e1,e2));
int iZ=int(ad(
floatBitsToInt(fetchIns(insIdx* ${P}).z)
).x);
bool ki=fetchMatData(
iZ*MAT_DATA_SIZE+MAT_ROW_ALPHA
).z>0.5;

if(!doubleSided&&!ki&&dot(faceNormal,d)>0.0){
continue;
}

${a?b`
if(hit.t<ray.tMin||(hit.t==ray.tMin&&
!gd(ray.minOrder,sourceTriangle,node.z,triangleIndex)))continue;
if(eS==0){
bool earlier=gd(node.z,triangleIndex,bk,bQ);
if(oi&&hit.t>=nearest&&(${i} ||!earlier)){
Ei= ${i};
continue;
}
Ei= ${i} &&oi&&nearest<=hit.t+rayRoundoff(ray.o,hit.t);
nearest=hit.t;
bk=node.z;bQ=triangleIndex;
eX= ${i} ?min(fm,nearest+rayRoundoff(ray.o,nearest)):nearest;
}else{
if(hit.t<nearest){
nearest=hit.t;
eX=min(fm,nearest+rayRoundoff(ray.o,nearest));
}
if(hit.t>vc)continue;
uint Fi=hashedCounter;
int material=oy(iZ,index,hit.barycentric);
hashedCounter=Fi;
bool catcher=int(DK(material))==SHADOW_CATCHER;
bool yO=catcher!=jg?!catcher:gd(node.z,triangleIndex,bk,bQ);
if(oi&&!yO)continue;
jg=catcher;
bk=node.z;
bQ=triangleIndex;
}
ak=insIdx;
`:""}
${o}
}
}
`;return b`
ivec3 stack[STACK_SIZE];
float eX= ${t};

bool oi=false;
vec3 iN;
vec3 hitBarycentric;
ivec3 fS;

fO kZ;
${a?b`
float fm=eX;
float vc=fm;
bool Ei=false;
int ak=-1;
bool jg=false;
int bk=-1;
int bQ=-1;
for(int eS=0;eS<2;eS++){
float nearest=fm;
eX=fm;
oi=false;
`:""}
int top=-1;
int AW=-1;
vec3 o=ray.o;
vec3 d=ray.d;

top=0;
stack[0]=ivec3(0,-1,-1);

int Hh=0;
while(top>=0&&Hh<5000){
Hh++;
ivec3 node=stack[top--];

int insIdx=node.y;

if(insIdx!=AW){
if(insIdx<0){
o=ray.o;
d=ray.d;
}
else{
mat4 w2l=mat4(
fetchIns(insIdx* ${P} +1),
fetchIns(insIdx* ${P} +2),
fetchIns(insIdx* ${P} +3),
fetchIns(insIdx* ${P} +4)
);
o=(w2l*vec4(ray.o,1.0)).xyz;
d=(w2l*vec4(ray.d,0.0)).xyz;
}
eu=maxDimension(abs(d));
he=qd(d,eu);
AW=insIdx;
}

int bufferOff=insIdx<0?0:blasOffset;
uint gE=insIdx<0?0u:floatBitsToUint(fetchIns(insIdx* ${P}).x);
int hM=int(gE>>30u);
int fE=int(gE&0x3fffffffu);
int primitiveCount=0;
int primitiveOffset=0;

if(hM==3){
uint ju=uint(node.x);
if((ju&0x80000000u)!=0u){
primitiveCount=int((ju>>23u)&0xffu);
primitiveOffset=bufferOff+fE+int(ju&0x007fffffu);
}
else{
int i=node.x+bufferOff;
vec4 lk=fetchBVH(i);
vec4 compressed1=fetchBVH(i+1);
vec4 qI=fetchBVH(i+2);
vec4 qJ=fetchBVH(i+3);
vec4 qK=fetchBVH(i+4);
uint header=floatBitsToUint(lk.w);
int yu=int(header<<24u)>>24;
int yv=int((header>>8u)<<24u)>>24;
int yw=int((header>>16u)<<24u)>>24;
vec3 iX=vec3(
uintBitsToFloat(uint(yu+127)<<23u),
uintBitsToFloat(uint(yv+127)<<23u),
uintBitsToFloat(uint(yw+127)<<23u)
);
uint childBase=floatBitsToUint(compressed1.x);
uint tp=floatBitsToUint(compressed1.y);
uint internalMask=header>>24u;
uint DZ=(d.x<0.0?4u:0u)|
(d.y<0.0?2u:0u)|
(d.z<0.0?1u:0u);
uint hB[12]=uint[12](
floatBitsToUint(qI.x),floatBitsToUint(qI.y),
floatBitsToUint(qI.z),floatBitsToUint(qI.w),
floatBitsToUint(qJ.x),floatBitsToUint(qJ.y),
floatBitsToUint(qJ.z),floatBitsToUint(qJ.w),
floatBitsToUint(qK.x),floatBitsToUint(qK.y),
floatBitsToUint(qK.z),floatBitsToUint(qK.w)
);

for(int order=7;order>=0;order--){
uint slot=uint(order)^DZ;
uint AG=slot>=4u
?floatBitsToUint(compressed1.w)
:floatBitsToUint(compressed1.z);
uint meta=(AG>>((slot&3u)*8u))&0xffu;
if(meta==0u)continue;
uint pv=(slot&3u)*8u;
uint wordOffset=slot>>2u;
vec3 Ct=vec3(
float((hB[wordOffset]>>pv)&0xffu),
float((hB[2u+wordOffset]>>pv)&0xffu),
float((hB[4u+wordOffset]>>pv)&0xffu)
);
vec3 Cs=vec3(
float((hB[6u+wordOffset]>>pv)&0xffu),
float((hB[8u+wordOffset]>>pv)&0xffu),
float((hB[10u+wordOffset]>>pv)&0xffu)
);
vec3 Fs=lk.xyz+Ct*iX;
vec3 Fr=lk.xyz+Cs*iX;
if(bU(o,d,Fs,Fr,eX)<=0.0)continue;
uint lm=meta&0x1fu;
if(lm>=24u){
uint rt=internalMask&((1u<<slot)-1u);
uint Bv=childBase+xu(rt);
stack[++top]=ivec3(
fE+int(Bv*5u),insIdx,node.z
);
}
else{
uint triangleCount=xu(meta>>5u);
uint yQ=tp+lm;
uint FM=0x80000000u|
(triangleCount<<23u)|
(yQ&0x007fffffu);
stack[++top]=ivec3(int(FM),insIdx,node.z);
}
}
}
}
else if(hM==2){
int i=node.x+bufferOff;
vec4 FB=fetchBVH(i);
vec4 gpu1=fetchBVH(i+1);
vec4 FC=fetchBVH(i+2);
vec4 FD=fetchBVH(i+3);
primitiveCount=int(floatBitsToUint(FC.w));
if(primitiveCount>0){
primitiveOffset=bufferOff+fE+int(floatBitsToUint(FD.w));
}
else{
int left=fE+int(floatBitsToUint(FB.w)*4u);
int right=fE+int(floatBitsToUint(gpu1.w)*4u);
float d0=bU(o,d,FB.xyz,gpu1.xyz,eX);
float d1=bU(o,d,FC.xyz,FD.xyz,eX);
if(d0>d1){
if(d0>0.0)stack[++top]=ivec3(left,insIdx,node.z);
if(d1>0.0)stack[++top]=ivec3(right,insIdx,node.z);
}
else{
if(d1>0.0)stack[++top]=ivec3(right,insIdx,node.z);
if(d0>0.0)stack[++top]=ivec3(left,insIdx,node.z);
}
}
}
else if(hM==1){
uint ju=uint(node.x);
if((ju&0x80000000u)!=0u){
primitiveCount=int((ju>>23u)&0xffu);
primitiveOffset=bufferOff+fE+int(ju&0x007fffffu);
}
else{
int i=node.x+bufferOff;
vec4 wide0=fetchBVH(i);
vec4 wide1=fetchBVH(i+1);
vec4 wide2=fetchBVH(i+2);
vec4 wide3=fetchBVH(i+3);
vec3 nodeMin=wide0.xyz;
vec3 eF=vec3(wide0.w,wide1.x,wide1.y);
uint pM[4]=uint[4](
floatBitsToUint(wide1.z),floatBitsToUint(wide1.w),
floatBitsToUint(wide2.x),floatBitsToUint(wide2.y)
);
vec4 EM=fN(floatBitsToUint(wide2.z));
vec4 EN=fN(floatBitsToUint(wide2.w));
vec4 EO=fN(floatBitsToUint(wide3.x));
vec4 EJ=fN(floatBitsToUint(wide3.y));
vec4 EK=fN(floatBitsToUint(wide3.z));
vec4 EL=fN(floatBitsToUint(wide3.w));
vec3 invD=traversalInverse(d);
vec3 padding=fK(invD,o);
vec4 tx0=(nodeMin.x+EM*eF.x-o.x)*invD.x;
vec4 tx1=(nodeMin.x+EJ*eF.x-o.x)*invD.x;
vec4 ty0=(nodeMin.y+EN*eF.y-o.y)*invD.y;
vec4 ty1=(nodeMin.y+EK*eF.y-o.y)*invD.y;
vec4 tz0=(nodeMin.z+EO*eF.z-o.z)*invD.z;
vec4 tz1=(nodeMin.z+EL*eF.z-o.z)*invD.z;
vec4 qB=max(max((min(tx0,tx1)-vec4(padding.x)),(min(ty0,ty1)-vec4(padding.y))),(min(tz0,tz1)-vec4(padding.z)));
vec4 yW=min(min((max(tx0,tx1)+vec4(padding.x)),(max(ty0,ty1)+vec4(padding.y))),(max(tz0,tz1)+vec4(padding.z)));
vec4 distance=mix(yW,qB,greaterThan(qB,vec4(0.0)));
distance=mix(distance,vec4(-1.0),greaterThan(qB,min(yW,vec4(eX))));
float fP[4]=float[4](distance.x,distance.y,distance.z,distance.w);

for(int order=0;order<4;order++){
float eB=-1.0;
int eM=-1;
for(int child=0;child<4;child++){
if(pM[child]!=0u&&fP[child]>eB){
eB=fP[child];
eM=child;
}
}
if(eM>=0&&eB>0.0){
uint rJ=pM[eM];
int lE=int(rJ);
if((rJ&0x80000000u)==0u){
lE+=fE;
}
stack[++top]=ivec3(lE,insIdx,node.z);
fP[eM]=-1.0;
}
}
}
}
else{
int i=node.x+bufferOff;
vec4 r1=fetchBVH(i);
int bb=floatBitsToInt(r1.w);

if(bb>=0){
int left=node.x+2;
int right=bb+fE;

float d0=bU(o,d,fetchBVH(left+bufferOff).xyz,fetchBVH(left+1+bufferOff).xyz,eX);
float d1=bU(o,d,fetchBVH(right+bufferOff).xyz,fetchBVH(right+1+bufferOff).xyz,eX);
if(d0>d1){
if(d0>0.0){
stack[++top]=ivec3(left,insIdx,node.z);
}
if(d1>0.0){
stack[++top]=ivec3(right,insIdx,node.z);
}
}
else{
if(d1>0.0){
stack[++top]=ivec3(right,insIdx,node.z);
}
if(d0>0.0){
stack[++top]=ivec3(left,insIdx,node.z);
}
}
}
else{
if(insIdx<0){
for(int k=0;k<-bb;k++){
vec4 r3=fetchBVH(i+2+k);
int box=floatBitsToInt(r3.w);
if(bU(ray.o,ray.d,fetchBVH(box).xyz,fetchBVH(box+1).xyz,eX)>0.0){
stack[++top]=floatBitsToInt(r3.yxz);
}
}
}
else{
primitiveCount=-bb;
primitiveOffset=i+2;
}
}
}
if(primitiveCount>0){
${r}
}
}
${a?b`
if(!Ei||eS==1)break;
vc=eX;
}
`:""}
`}const te=xe({defines:{VERTEX_ATTRIBUTE_STRIDE:2},uniforms:{positionBuffer:n.uniform("sampler2D"),vertexAttributes:n.uniform("sampler2D"),bvhBuffer:n.uniform("sampler2D"),bvhColumns:n.uniform("int",1),vertexColumns:n.uniform("int",1),vertexAttributeColumns:n.uniform("int",1),instancesOffset:n.uniform("int",0),blasOffset:n.uniform("int"),isEmptyScene:n.uniform("bool")},main:b`
struct fO{
vec3 p0;
vec3 p1;
vec3 p2;
};
#ifdef NUM_LIGHTS
float iE(float rad,vec3 pos,Ray r){
vec3 op=pos-r.o;
float eps=0.001;
float b=dot(op,r.d);
float det=b*b-dot(op,op)+rad*rad;
if(det<0.0)
return INF;

det=sqrt(det);
float t1=b-det;
if(t1>eps)
return t1;

float t2=b+det;
if(t2>eps)
return t2;

return INF;
}

float rm(vec3 pos,vec3 u,vec3 v,vec3 n,Ray r){
float dt=dot(r.d,n);
float t=(dot(n,pos)-dot(n,r.o))/dt;

if(t>EPS){
vec3 p=r.o+r.d*t;
vec3 vi=p-pos;
float a1=dot(u/dot(u,u),vi);
if(a1>=0.0&&a1<=1.0){
float a2=dot(v/dot(v,v),vi);
if(a2>=0.0&&a2<=1.0){
return t;
}
}
}

return INF;
}

float sphereSolidAnglePdf(vec3 origin,vec3 center,float radius){
float aj=distance(origin,center);
if(aj<=radius)return INV4PI;
float sinThetaMaxSquared=min(1.0,radius*radius/(aj*aj));
float cosThetaMax=sqrt(max(0.0,1.0-sinThetaMaxSquared));

float oneMinusCosThetaMax=sinThetaMaxSquared/(1.0+cosThetaMax);
return 1.0/max(TWOPI*oneMinusCosThetaMax,1e-8);
}

float qg(Ray r,Light light,out LightSampleRec lightSample){

float d=INF;
vec3 u=light.u;
vec3 v=light.v;
int type=int(light.type);

#ifdef HAS_RECT_LIGHTS
if(type==RECT_LIGHT){

vec3 pos=light.position-u*0.5-v*0.5;
vec3 normal=normalize(cross(u,v));
if(dot(normal,r.d)>0.) 
return INF;

d=rm(pos,u,v,normal,r);
if(d<0.){
d=INF;
}
else{
float cL=dot(-r.d,normal);
float spread=light.spread;
if(cL>=cos(spread*PI/2.0)){
lightSample.pdf=(d*d)/(light.area*cL);
lightSample.emission=light.emission;
}
}
}
#endif
#ifdef HAS_DISK_LIGHTS
if(type==5){vec3 normal=normalize(cross(u,v));if(dot(normal,r.d)>=0.0)return INF;
d=dot(light.position-r.o,normal)/dot(normal,r.d);vec3 hit=r.o+r.d*d-light.position;float radius=max(length(u),1e-8);
if(d<=EPS||dot(hit,hit)>radius*radius)return INF;float cosine=dot(-r.d,normal);
lightSample.direction=r.d;lightSample.normal=normal;lightSample.dist=d;lightSample.pdf=d*d/max(light.area*cosine,1e-8);lightSample.emission=light.emission;}
#endif
#ifdef HAS_CYLINDER_LIGHTS
if(type==6){vec3 axis=normalize(u),oc=r.o-light.position,rd=r.d-axis*dot(r.d,axis),od=oc-axis*dot(oc,axis);
float a=dot(rd,rd),b=dot(od,rd),c=dot(od,od)-light.radius*light.radius,disc=b*b-a*c;if(a<=1e-12||disc<0.0)return INF;
float root=sqrt(disc),near=(-b-root)/a,far=(-b+root)/a;d=near>EPS?near:far;float CD=dot(oc+r.d*d,axis);
if(d<=EPS||abs(CD)>.5*length(u))return INF;vec3 hit=r.o+r.d*d,normal=normalize(hit-light.position-axis*CD);float cosine=dot(-r.d,normal);
if(cosine<=0.0)return INF;lightSample.direction=r.d;lightSample.normal=normal;lightSample.dist=d;lightSample.pdf=d*d/max(light.area*cosine,1e-8);lightSample.emission=light.emission;}
#endif
#ifdef HAS_SPHERE_LIGHTS
if(type==SPHERE_LIGHT){
if(light.radius<=0.0){
vec3 mB=light.position-r.o;
float projection=dot(mB,r.d);
vec3 aZ=mB-projection*r.d;
if(projection<=EPS||dot(aZ,aZ)>1e-8)return INF;
d=projection;
lightSample.direction=r.d;
lightSample.normal=-r.d;
lightSample.dist=d;
lightSample.pdf=1.0;
lightSample.isDelta=true;
}else{
d=iE(light.radius,light.position,r);
lightSample.isDelta=false;
}
if(d<0.){
d=INF;
}
else{
if(light.radius>0.0){
lightSample.pdf=sphereSolidAnglePdf(r.o,light.position,light.radius);
}
lightSample.emission=light.radius<=0.0
?light.emission/max(d*d,1e-8)
:light.emission;
}
}
#endif
#ifdef HAS_SPOT_LIGHTS
if(type==SPOT_LIGHT){
if(light.radius<=0.0){
vec3 mB=light.position-r.o;
float projection=dot(mB,r.d);
vec3 aZ=mB-projection*r.d;
if(projection<=EPS||dot(aZ,aZ)>1e-8)return INF;
d=projection;
lightSample.direction=r.d;
lightSample.normal=-r.d;
lightSample.dist=d;
lightSample.pdf=1.0;
lightSample.isDelta=true;
}else{
d=iE(light.radius,light.position,r);
lightSample.isDelta=false;
}
if(d!=INF){
vec3 FG=r.o+d*r.d;
float qk=evaluateSpotEmissionMultiplier(light,normalize(r.o-FG));
if(qk<=0.0)return INF;
if(light.radius>0.0){
lightSample.pdf=sphereSolidAnglePdf(r.o,light.position,light.radius);
}
lightSample.emission=light.emission*qk*(light.radius<=0.0
?1.0/max(d*d,1e-8)
:1.0);
}
}
#endif

return d;
}
#endif

int fZ(ivec4 m0,ivec4 m1,ivec4 m2,vec3 bary){
vec2 m00=ad(m0.x);
vec2 m01=ad(m0.y);
vec2 m02=ad(m0.z);
vec2 m10=ad(m1.x);
vec2 m11=ad(m1.y);
vec2 m12=ad(m1.z);
vec2 m20=ad(m2.x);
vec2 m21=ad(m2.y);
vec2 m22=ad(m2.z);
float w00=m00.y*bary.x;
float w01=m01.y*bary.x;
float w02=m02.y*bary.x;
float w10=m10.y*bary.y;
float w11=m11.y*bary.y;
float w12=m12.y*bary.y;
float w20=m20.y*bary.z;
float w21=m21.y*bary.z;
float w22=m22.y*bary.z;

float wTotal=w00+w01+w02+w10+w11+w12+w20+w21+w22;

w00=w00/wTotal;
w01=w01/wTotal+w00;
w02=w02/wTotal+w01;
w10=w10/wTotal+w02;
w11=w11/wTotal+w10;
w12=w12/wTotal+w11;
w20=w20/wTotal+w12;
w21=w21/wTotal+w20;
w22=w22/wTotal+w21;

float rand=cC(0u);
float rn;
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
return int(rn);
}

vec4 fetchIns(int i);

vec4 bo(int vertex,int slot){
return fetchData(vertexAttributes,vertex*VERTEX_ATTRIBUTE_STRIDE+slot,vertexAttributeColumns);
}
vec3 fetchVertexNormal(int vertex){return bo(vertex,0).xyz;}
vec2 eN(int vertex){return bo(vertex,1).xy;}
ivec4 ep(int vertex){
return ivec4(bo(vertex,0).w,bo(vertex,1).zw,0.0);
}
vec2 fetchVertexUv1(int vertex){
#ifdef USE_UV1
return bo(vertex,VERTEX_UV1_SLOT).xy;
#else
return vec2(0.0);
#endif
}
#ifdef USE_TANGENT
vec4 eC(int vertex){return bo(vertex,VERTEX_TANGENT_SLOT);}
#endif

mat2x3 fe(vec3 normal,vec3 dp1,vec3 dp2,vec2 duv1,vec2 sA,vec4 aQ){
float determinant=duv1.x*sA.y-duv1.y*sA.x;
vec3 t=aQ.xyz;
vec3 b=vec3(0.0);

float wG=abs(aQ.w)>1.5?0.0:aQ.w;
if(abs(determinant)>1e-12){
vec3 dt=(dp1*sA.y-dp2*duv1.y)/determinant;
vec3 db=(dp2*duv1.x-dp1*sA.x)/determinant;
if(dot(t,t)<1e-8){t=dt;}
if(wG==0.0){wG=(dot(cross(normal,dt),db)<0.0?-1.0:1.0);}
}
t-=normal*dot(normal,t);
if(dot(t,t)<1e-8){
float jH=(normal.z>=0.0?1.0:-1.0);
float factor=-1.0/(jH+normal.z);
float xy=normal.x*normal.y*factor;
t=vec3(1.0+jH*normal.x*normal.x*factor,jH*xy,-jH*normal.x);
b=vec3(xy,jH+normal.y*normal.y*factor,-normal.y);
}
else{t=normalize(t);b=normalize(cross(normal,t));}
return mat2x3(t,b*(wG<0.0?-1.0:1.0));
}

bool gd(int instance,int triangle,int bk,int bQ){
return instance<bk||(instance==bk&&triangle<bQ);
}

int oy(int fallback,ivec3 index,vec3 barycentric){
ivec4 m0=ep(index.x);
ivec4 m1=ep(index.y);
ivec4 m2=ep(index.z);
if(m0.x>0||m1.x>0||m2.x>0)return fZ(m0,m1,m2,barycentric);
return fallback;
}

void iA(inout SurfaceInteraction si,fO tri,vec3 barycentric,ivec3 index){
si.hit=true;
si.position=barycentric.x*tri.p0+barycentric.y*tri.p1+barycentric.z*tri.p2;
si.vertexColor=vec3(1.0);
#ifdef USE_VERTEX_COLOR
si.vertexColor=barycentric.x*bo(index.x,VERTEX_COLOR_SLOT).rgb
+barycentric.y*bo(index.y,VERTEX_COLOR_SLOT).rgb
+barycentric.z*bo(index.z,VERTEX_COLOR_SLOT).rgb;
#endif

vec3 n0=fetchVertexNormal(index.x);
vec3 n1=fetchVertexNormal(index.y);
vec3 n2=fetchVertexNormal(index.z);
vec3 normal=normalize(barycentric.x*n0+barycentric.y*n1+barycentric.z*n2);
si.vertexNormal=normal;

vec3 geometricNormal=normalize(cross(tri.p1-tri.p0,tri.p2-tri.p0));
vec3 my=barycentric.x*n0+barycentric.y*n1+barycentric.z*n2;
float a=dot(n2-n0,tri.p0-tri.p2);
float b=dot(n2-n1,tri.p1-tri.p2);
float c=dot(n1-n0,tri.p1-tri.p0);
float h=a*barycentric.x*(barycentric.x-1.0)
+(a+b+c)*barycentric.x*barycentric.y
+b*barycentric.y*(barycentric.y-1.0);
if(dot(my,geometricNormal)>0.0){
float h0=max(max(dot(tri.p1-tri.p0,n0),dot(tri.p2-tri.p0,n0)),0.0);
float h1=max(max(dot(tri.p0-tri.p1,n1),dot(tri.p2-tri.p1,n1)),0.0);
float h2=max(max(dot(tri.p0-tri.p2,n2),dot(tri.p1-tri.p2,n2)),0.0);
h0=max(dot(tri.p0-si.position,n0)+h0,0.0);
h1=max(dot(tri.p1-si.position,n1)+h1,0.0);
h2=max(dot(tri.p2-si.position,n2)+h2,0.0);
h=max(min(min(h0,h1),h2),h*0.5);
}
else{
float h0=max(max(dot(tri.p0-tri.p1,n0),dot(tri.p0-tri.p2,n0)),0.0);
float h1=max(max(dot(tri.p1-tri.p0,n1),dot(tri.p1-tri.p2,n1)),0.0);
float h2=max(max(dot(tri.p2-tri.p0,n2),dot(tri.p2-tri.p1,n2)),0.0);
h0=max(dot(si.position-tri.p0,n0)+h0,0.0);
h1=max(dot(si.position-tri.p1,n1)+h1,0.0);
h2=max(dot(si.position-tri.p2,n2)+h2,0.0);
h=min(-min(min(h0,h1),h2),h*0.5);
}
si.shadowOffset=my*h;

si.materialIndex=oy(si.materialIndex,index,barycentric);

vec2 uv0=eN(index.x);
vec2 uv1=eN(index.y);
vec2 uv2=eN(index.z);
#if defined(NUM_DIFFUSE_MAPS) || defined(NUM_NORMAL_MAPS) || defined(NUM_METALLIC_ROUGHNESS_MAPS) || defined(NUM_ROUGHNESS_MAPS) || defined(NUM_METALNESS_MAPS) || defined(NUM_EMISSIVE_MAPS) || defined(NUM_THIN_FILM_MAPS) || defined(NUM_ANISOTROPY_MAPS) || defined(NUM_COAT_NORMAL_MAPS)
vec2 uv=barycentric.x*uv0+barycentric.y*uv1+barycentric.z*uv2;
vec2 secondaryUv0=fetchVertexUv1(index.x);
vec2 secondaryUv1=fetchVertexUv1(index.y);
vec2 secondaryUv2=fetchVertexUv1(index.z);
vec2 cS=barycentric.x*secondaryUv0
+barycentric.y*secondaryUv1
+barycentric.z*secondaryUv2;

vec4 uvInfo=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_UV);
int uvProjection=int(uvInfo.r);
if(uvProjection>0){
uv=hA(uvProjection,si.position,normal,uvInfo.zw);
cS=uv;
}else{
uv*=uvInfo.zw;
cS*=uvInfo.zw;
}
#else
vec2 uv=vec2(0.0);
vec2 cS=vec2(0.0);
#endif

#ifdef USE_COAT_NORMAL_FRAMES
si.coatNormal=normal;
#ifdef NUM_COAT_NORMAL_MAPS
float tC=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_LAYER_MAPS).z;
#endif
#endif
vec4 directionMaterial=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_DIRECTION_NORMAL);
float Ca=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_FILM_TEXTURE).x;
if(
#ifdef USE_MATERIALX_NORMAL_MAPS
fract(fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_ROUGHNESS_NORMAL).y)>0.25||
#endif
directionMaterial.x>=0.0||directionMaterial.y!=0.0||Ca!=0.0
#ifdef USE_COAT_NORMAL_FRAMES
||fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_COAT).w>0.0
#endif
){
vec3 dp1=tri.p0-tri.p2;
vec3 dp2=tri.p1-tri.p2;
vec4 aQ=vec4(0.0);
#ifdef USE_TANGENT
aQ=barycentric.x*eC(index.x)
+barycentric.y*eC(index.y)
+barycentric.z*eC(index.z);
#endif
mat2x3 fA=fe(normal,dp1,dp2,uv0-uv2,uv1-uv2,aQ);
si.geometryTangent=fA[0];
si.geometryBitangent=fA[1];
mat2x3 gQ=fA;
#ifdef NUM_ANISOTROPY_MAPS
if(
#ifdef USE_MATERIALX_NORMAL_MAPS
fract(fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_ROUGHNESS_NORMAL).y)>0.25||
#endif
directionMaterial.x>=0.0&&mapUvChannel[int(directionMaterial.x)]>0.5){
vec2 a=fetchVertexUv1(index.x);
vec2 b=fetchVertexUv1(index.y);
vec2 c=fetchVertexUv1(index.z);
gQ=fe(normal,dp1,dp2,a-c,b-c,(aQ.w==0.0?vec4(0.0):aQ));
}
#endif
si.directionTangent=gQ[0];
si.directionBitangent=gQ[1];
#if defined(USE_COAT_NORMAL_FRAMES) && defined(NUM_COAT_NORMAL_MAPS)
if(tC>=0.0){
int mX=int(tC);
mat2x3 pN=fA;
if(mapUvChannel[mX]>0.5){
vec2 a=fetchVertexUv1(index.x);
vec2 b=fetchVertexUv1(index.y);
vec2 c=fetchVertexUv1(index.z);
pN=fe(normal,dp1,dp2,a-c,b-c,
aQ.w==0.0?vec4(0.0):aQ);
}
vec3 decoded=sampleMap(mX,getMapUvSet(mX,uv,cS)).rgb*2.0-1.0;
vec3 mapped=pN[0]*decoded.x*directionMaterial.z
+pN[1]*decoded.y*directionMaterial.w+normal*decoded.z;
if(dot(mapped,mapped)>1e-12){si.coatNormal=normalize(mapped);}
}
#endif
}

si.uv=uv;
si.uv1=cS;

#ifdef USE_TANGENT
vec3 t0=eC(index.x).xyz;
vec3 t1=eC(index.y).xyz;
vec3 t2=eC(index.z).xyz;
si.tangent=normalize(barycentric.x*t0+barycentric.y*t1+barycentric.z*t2);
#endif
#if defined(NUM_NORMAL_MAPS)
vec3 dp1=tri.p0-tri.p2;
vec3 dp2=tri.p1-tri.p2;
vec2 duv1=uv0-uv2;
vec2 sA=uv1-uv2;
si.normal=sG(
si.materialIndex,uv,normal,dp1,dp2,duv1,sA
);
#else
si.normal=normal;
#endif
}

struct fa{
float t;
vec3 barycentric;
};

vec4 fetchBVH(int i){
return fetchData(bvhBuffer,i,bvhColumns);
}

vec4 fetchIns(int i){
return fetchData(bvhBuffer,instancesOffset+i,bvhColumns);
}

uint xu(uint value){
value-=(value>>1u)&0x55555555u;
value=(value&0x33333333u)+((value>>2u)&0x33333333u);
value=(value+(value>>4u))&0x0f0f0f0fu;
return(value*0x01010101u)>>24u;
}

vec4 fN(uint pk){
return vec4(
float(pk&0xffu),
float((pk>>8u)&0xffu),
float((pk>>16u)&0xffu),
float(pk>>24u)
)/255.0;
}

fa gG(vec3 o,vec3 d,fO tri,int eu,vec3 he,float eX){
fa ti;

vec3 p0t=tri.p0-o;
vec3 p1t=tri.p1-o;
vec3 p2t=tri.p2-o;

if(eu==0){
p0t=p0t.yzx;
p1t=p1t.yzx;
p2t=p2t.yzx;
}else if(eu==1){
p0t=p0t.zxy;
p1t=p1t.zxy;
p2t=p2t.zxy;
}

p0t.xy+=he.xy*p0t.z;
p1t.xy+=he.xy*p1t.z;
p2t.xy+=he.xy*p2t.z;

vec3 e=vec3(
p1t.x*p2t.y-p1t.y*p2t.x,
p2t.x*p0t.y-p2t.y*p0t.x,
p0t.x*p1t.y-p0t.y*p1t.x
);

#ifdef DEPTH_QUERY_MODE
vec3 ys=abs(vec3(p1t.x*p2t.y,p2t.x*p0t.y,p0t.x*p1t.y))
+abs(vec3(p1t.y*p2t.x,p2t.y*p0t.x,p0t.y*p1t.x));
e=mix(e,vec3(0.0),lessThanEqual(abs(e),ys*1e-6));
#endif

if(any(lessThan(e,vec3(0)))&&any(greaterThan(e,vec3(0)))){
return ti;
}

float det=e.x+e.y+e.z;
#ifdef DEPTH_QUERY_MODE
if(det==0.0)return ti;
#endif

p0t.z*=he.z;
p1t.z*=he.z;
p2t.z*=he.z;
float yl=(e.x*p0t.z+e.y*p1t.z+e.z*p2t.z);

if(abs(yl)>abs(eX*det)){
return ti;
}

float Ay=1./det;
ti.t=yl*Ay;
ti.barycentric=e*Ay;

return ti;
}

struct Box{
vec3 min;
vec3 max;
};

vec3 traversalInverse(vec3 d){
#ifdef DEPTH_QUERY_MODE
vec3 denominator=mix(d,mix(vec3(1e-20),vec3(-1e-20),lessThan(d,vec3(0.0))),lessThan(abs(d),vec3(1e-20)));
return 1.0/denominator;
#else
return 1.0/d;
#endif
}

vec3 fK(vec3 invD,vec3 o){
#ifdef DEPTH_QUERY_MODE
return abs(invD)*max(vec3(1.0),abs(o))*1e-6;
#else
return vec3(0.0);
#endif
}

float bU(vec3 o,vec3 d,vec3 Gg,vec3 Gf,float eX){
#ifdef DEPTH_QUERY_MODE
vec3 invD=traversalInverse(d);
vec3 Fk=(Gg-o)*invD;
vec3 Fl=(Gf-o)*invD;
vec3 padding=fK(invD,o);
#else
vec3 Fk=(Gg-o)/d;
vec3 Fl=(Gf-o)/d;
vec3 padding=vec3(0.0);
#endif
vec3 qB=min(Fk,Fl)-padding;
vec3 yW=max(Fk,Fl)+padding;
float t0=max(qB.x,max(qB.y,qB.z));
float t1=min(yW.x,min(yW.y,yW.z));

return(t0>t1||t0>eX)?-1.0:(t0>0.0?t0:t1);
}

int maxDimension(vec3 v){
return v.x>v.y?(v.x>v.z?0:2):(v.y>v.z?1:2);
}

vec3 qd(vec3 d,int eu){

if(eu==0){
return vec3(-d.y,-d.z,1.0)/d.x;
}else if(eu==1){
return vec3(-d.z,-d.x,1.0)/d.y;
}else{
return vec3(-d.x,-d.y,1.0)/d.z;
}
}

void intersectScene(in Ray ray,inout SurfaceInteraction si,bool doubleSided,bool resolveCoincident){
si.hit=false;

if(isEmptyScene)return;

int eu=maxDimension(abs(ray.d));
vec3 he=qd(ray.d,eu);
int sourceTriangle=si.triangleIndex;
int sourceInstance=si.instanceIndex;

${$e(b`
si.rayT=hit.t;si.sourceOrder=node.z;
si.triangleIndex=triangleIndex;
kZ=tri;
iN=faceNormal;
hitBarycentric=hit.barycentric;
fS=index;
oi=true;
`,"if (triangleIndex == sourceTriangle && insIdx == sourceInstance) continue;")}

if(oi){
si.instanceIndex=ak;
#ifdef AOV_TRACE
si.barycentrics=hitBarycentric.xy;
#endif
si.materialIndex=int(ad(floatBitsToInt(fetchIns(ak* ${P}).z)).x);

iA(si,kZ,hitBarycentric,fS);
mat4 l2w=mat4(
fetchIns(ak* ${P} +5),
fetchIns(ak* ${P} +6),
fetchIns(ak* ${P} +7),
fetchIns(ak* ${P} +8)
);
mat4 w2l=mat4(
fetchIns(ak* ${P} +1),
fetchIns(ak* ${P} +2),
fetchIns(ak* ${P} +3),
fetchIns(ak* ${P} +4)
);
mat3 aD=transpose(mat3(w2l));
si.faceNormal=normalize(aD*iN);
si.vertexNormal=normalize(aD*si.vertexNormal);
si.normal=normalize(aD*si.normal);
#ifdef USE_COAT_NORMAL_FRAMES
si.coatNormal=normalize(aD*si.coatNormal);
#endif
#ifdef USE_TANGENT
if(dot(si.tangent,si.tangent)>0.0){
si.tangent=normalize(mat3(l2w)*si.tangent);
}
#endif
si.shadowOffset=(l2w*vec4(si.shadowOffset,0.0)).xyz;
si.directionTangent=mat3(l2w)*si.directionTangent;
si.directionBitangent=mat3(l2w)*si.directionBitangent;
si.geometryTangent=mat3(l2w)*si.geometryTangent;
si.geometryBitangent=mat3(l2w)*si.geometryBitangent;
si.position=(l2w*vec4(si.position,1.0)).xyz;
#ifdef USE_MATERIALX_NORMAL_MAPS
materialx_normal(si);
#endif
}
}

void intersectSceneBevel(in Ray ray,inout SurfaceInteraction si,int instanceIndex,float maxDistance){
si.hit=false;

if(isEmptyScene)return;

bool doubleSided=true;
int sourceTriangle=-1;
int eu=maxDimension(abs(ray.d));
vec3 he=qd(ray.d,eu);

${$e(b`
si.rayT=hit.t;si.sourceOrder=node.z;
si.triangleIndex=triangleIndex;
kZ=tri;
iN=faceNormal;
hitBarycentric=hit.barycentric;
fS=index;
oi=true;
`,b`
if(insIdx!=instanceIndex)continue;
`,"maxDistance",!0,"false")}

if(oi){
si.instanceIndex=ak;
si.materialIndex=int(ad(floatBitsToInt(fetchIns(ak* ${P}).z)).x);
iA(si,kZ,hitBarycentric,fS);
mat4 l2w=mat4(
fetchIns(ak* ${P} +5),
fetchIns(ak* ${P} +6),
fetchIns(ak* ${P} +7),
fetchIns(ak* ${P} +8)
);
mat4 w2l=mat4(
fetchIns(ak* ${P} +1),
fetchIns(ak* ${P} +2),
fetchIns(ak* ${P} +3),
fetchIns(ak* ${P} +4)
);
mat3 aD=transpose(mat3(w2l));
si.faceNormal=normalize(aD*iN);
si.vertexNormal=normalize(aD*si.vertexNormal);
si.normal=normalize(aD*si.normal);
#ifdef USE_COAT_NORMAL_FRAMES
si.coatNormal=normalize(aD*si.coatNormal);
#endif
#ifdef USE_TANGENT
if(dot(si.tangent,si.tangent)>0.0){
si.tangent=normalize(mat3(l2w)*si.tangent);
}
#endif
si.shadowOffset=(l2w*vec4(si.shadowOffset,0.0)).xyz;
si.directionTangent=mat3(l2w)*si.directionTangent;
si.directionBitangent=mat3(l2w)*si.directionBitangent;
si.geometryTangent=mat3(l2w)*si.geometryTangent;
si.geometryBitangent=mat3(l2w)*si.geometryBitangent;
si.position=(l2w*vec4(si.position,1.0)).xyz;
#ifdef USE_MATERIALX_NORMAL_MAPS
materialx_normal(si);
#endif
}
}

bool intersectSceneShadow(in Ray ray,float lightDistance,int lI,int lH){

if(isEmptyScene){
return false;
}

bool doubleSided=true;
int eu=maxDimension(abs(ray.d));
vec3 he=qd(ray.d,eu);

${$e(b`
bool la=true;
vec3 barycentric=hit.barycentric;
vec3 position=barycentric.x*tri.p0+barycentric.y*tri.p1+barycentric.z*tri.p2;

if(la){
#ifdef HAS_ALPHA
int materialIndex=int(ad(floatBitsToInt(fetchIns(insIdx* ${P}).z)).x);
ivec4 m0=ep(index.x);
ivec4 m1=ep(index.y);
ivec4 m2=ep(index.z);

if(m0.x>0||m1.x>0||m2.x>0){
materialIndex=fZ(m0,m1,m2,barycentric);
}

int ii=materialIndex*MAT_DATA_SIZE;
int mapAlphaUsage=int(fetchMatData(ii+MAT_ROW_MISC).a);
float alpha=fetchMatData(ii+MAT_ROW_ALPHA_FILM).r;
#ifdef NUM_DIFFUSE_MAPS
if(mapAlphaUsage== ${Qe.alpha+""}){
int diffuseMapIndex=int(fetchMatData(ii+MAT_ROW_METALLIC_MAPS).z);
if(diffuseMapIndex>=0){
vec2 uv0=eN(index.x);
vec2 uv1=eN(index.y);
vec2 uv2=eN(index.z);
vec2 uv=barycentric.x*uv0+barycentric.y*uv1+barycentric.z*uv2;
vec4 uvInfo=fetchMatData(ii+MAT_ROW_UV);
int uvProjection=int(uvInfo.r);
if(uvProjection>0){
uv=hA(uvProjection,position,iN,uvInfo.zw);
}else{
uv*=uvInfo.zw;
}

alpha*=sampleMap(diffuseMapIndex,uv).a;
}
}
#endif
#ifdef NUM_ALPHA_MAPS
int alphaMapIndex=int(fetchMatData(ii+MAT_ROW_STANDALONE_MAPS).z);
if(alphaMapIndex>=0){
vec2 uv0=eN(index.x);
vec2 uv1=eN(index.y);
vec2 uv2=eN(index.z);
vec2 uv=barycentric.x*uv0+barycentric.y*uv1+barycentric.z*uv2;
vec4 uvInfo=fetchMatData(ii+MAT_ROW_UV);
int uvProjection=int(uvInfo.r);
if(uvProjection>0){
uv=hA(uvProjection,position,iN,uvInfo.zw);
}else{
uv*=uvInfo.zw;
}
alpha*=sampleMap(alphaMapIndex,uv).g;
}
#endif
float alphaCutoff=fetchMatData(ii+MAT_ROW_STANDALONE_MAPS).a;
alpha=ou(
alpha,int(fetchMatData(ii+MAT_ROW_ALPHA).w),alphaCutoff
);
if(cC(0u)>=alpha){
la=false;
}
#endif
}
if(la){
return true;
}
`,b`
if(triangleIndex==lI&&insIdx==lH){
continue;
}
`,"min(max(lightDistance, 0.0), RAY_MAX_DISTANCE)",!1)}
return false;
}
`}),ze=b`
vec2 sphericalProjection(vec3 pos){
vec3 n=normalize(pos);
float theta=atan(n.x,n.z)/(2.0*PI)+0.5;
float phi=acos(n.y)/PI;
return vec2(theta,1.0-phi);
}

vec2 ko(vec3 pos,vec3 normal,vec2 uvScale){
vec3 dL=abs(normal);
vec2 uv=vec2(0.0);
if(dL.x>dL.y&&dL.x>dL.z){
uv=pos.yz;
}else if(dL.y>dL.x&&dL.y>dL.z){
uv=pos.xz;
}else{
uv=pos.xy;
}
return fract(uv*uvScale);
}

vec2 iP(vec3 pos,vec3 normal){
float theta=atan(pos.z,pos.x)/(2.0*PI)+0.5;
return vec2(theta,pos.y);
}

vec2 hA(int fY,vec3 pos,vec3 normal,vec2 uvScale){
if(fY== ${He.triplanar+""}){
return ko(pos,normal,uvScale);
}else if(fY== ${He.spherical+""}){
return sphericalProjection(pos)*uvScale;
}else if(fY== ${He.cylindrical+""}){
return iP(pos,normal)*uvScale;
}
return vec2(0.0);
}
`,vr=`
uint reverseBits(uint x){
x=((x&0x55555555u)<<1u)|((x>>1u)&0x55555555u);
x=((x&0x33333333u)<<2u)|((x>>2u)&0x33333333u);
x=((x&0x0f0f0f0fu)<<4u)|((x>>4u)&0x0f0f0f0fu);
x=((x&0x00ff00ffu)<<8u)|((x>>8u)&0x00ff00ffu);
return(x<<16u)|(x>>16u);
}

const uint CAMERA_PIXEL=0u;
const uint CAMERA_LENS=1u;
const uint CAMERA_WAVELENGTH=2u;
const uint CAMERA_BEVEL_BASE=3u;
const uint LIGHT_SELECT=0u;
const uint LIGHT_POSITION=1u;
const uint BSDF_LOBE=2u;
const uint BSDF_DIRECTION=3u;
const uint MEDIUM_CHANNEL=4u;
const uint MEDIUM_DISTANCE=5u;
const uint PHASE_DIRECTION=6u;
const uint RUSSIAN_ROULETTE=7u;
const uint BOUNCE_STRIDE=64u;
const float ONE_MINUS_EPS=1.0-1.0/16777216.0;

uvec2 ar;
uint am;
uint samplingBounce=0u;
uint hashedCounter=0u;
uint cw(uint mE){
uint x=mE;
x^=x>>16u;x*=0x7feb352du;
x^=x>>15u;x*=0x846ca68bu;
return x^(x>>16u);
}
uint ag(uint a,uint b){
return cw(a^cw(b+0x9e3779b9u));
}
uint jV(uint mE,uint seed){
uint x=mE+seed;
x^=x*0x6c50b47cu;x^=x*0xb82f1e52u;
x^=x*0xc7afe638u;x^=x*0x8d22f6e6u;
return x;
}
uint AT(uint x,uint seed){
return reverseBits(jV(reverseBits(x),seed));
}

uint sobolD1(uint mE){
uint r=reverseBits(mE);
${xa.map(([o,e])=>`r^=(r<< ${o}u)&0x${e.toString(16)}u;`).join(`
  `)}
return r;
}
vec2 Gt(uint index,uint seed){
uint i=AT(index,ag(seed,0u));
uint x=reverseBits(jV(i,ag(seed,1u)));
uint y=AT(sobolD1(i),ag(seed,2u));
return vec2(float(x>>8u),float(y>>8u))*(1.0/16777216.0);
}
uint Cj(uvec2 p){
uvec2 v=p&uvec2(255u);
v=(v|(v<<uvec2(4u)))&uvec2(0x0f0fu);
v=(v|(v<<uvec2(2u)))&uvec2(0x3333u);
v=(v|(v<<uvec2(1u)))&uvec2(0x5555u);
return v.x|(v.y<<1u);
}
${ba.map((o,e)=>`const uint Z_PERM_${e} = ${o}u;`).join(`
`)}
uint mI(uint Cq){
uint group=Cq>>2u;
uint word=Z_PERM_5;
${[0,1,2,3,4].map(o=>`word=group== ${o}u?Z_PERM_${o} :word;`).join(`
  `)}
return(word>>((Cq&3u)*8u))&255u;
}
uint vl(uint nr,uint dim,uint logSPP){
uint odd=logSPP&1u;
uint wu=8u+((logSPP+1u)>>1u);
uint result=0u;
for(int digit=int(wu)-1;digit>=int(odd);digit--){
uint shift=2u*uint(digit)-odd;

uint Av=0u;
if(shift<30u){Av=nr>>(shift+2u);}
uint Cq=(cw(Av^(0x55555555u*dim))>>24u)%24u;
uint d=(nr>>shift)&3u;
result|=((mI(Cq)>>(2u*d))&3u)<<shift;
}
if(odd!=0u){
result|=(nr&1u)^(cw((nr>>1u)^(0x55555555u*dim))&1u);
}
return result;
}

uint bf(uint slot){
return CAMERA_BEVEL_BASE+uint(BEVEL_SAMPLES)+samplingBounce*BOUNCE_STRIDE+slot;
}

uvec4 iq;
uint iu;
bool gs=false;
bool dE=false;
uint dX;
uint hp;
vec2 fv;
void dR(uint dim){

uint ml=ar.x+ar.y*uint(round(1.0/pixelSize.x));
uvec4 key=uvec4(dim,am,ml,uint(sequenceSeed));
if(gs&&all(equal(iq,key))&&iu==uint(zSobolLogSPP)){return;}
iq=key;iu=uint(zSobolLogSPP);
gs=true;dE=false;
uint seed=ag(ag(ml,dim),uint(sequenceSeed));
uint index=am;
if(samplingPattern==1){
uint logSPP=uint(zSobolLogSPP);
if(index==0u){logSPP=0u;}
else{index-=1u;}

uint kH=index>>logSPP;
uint mask=(1u<<logSPP)-1u;
uint nr=(Cj(ar)<<logSPP)|(index&mask);
index=vl(nr,dim,logSPP);
uvec2 tile=ar>>uvec2(8u);
seed=ag(ag(dim,uint(sequenceSeed)),ag(tile.x,tile.y));

if(am!=0u){kH+=1u;}
seed=ag(seed,kH);
}
dX=AT(index,ag(seed,0u));
hp=seed;
uint x=reverseBits(jV(dX,ag(seed,1u)));
fv.x=float(x>>8u)*(1.0/16777216.0);
}
vec2 nI(uint dim){
dR(dim);
if(!dE){
uint y=AT(sobolD1(dX),ag(hp,2u));
fv.y=float(y>>8u)*(1.0/16777216.0);
dE=true;
}
return fv;
}
float sample1D(uint dim){
if(samplingPattern==2){return min(rand(),ONE_MINUS_EPS);}
dR(dim);
return fv.x;
}
vec2 sample2D(uint dim){
if(samplingPattern==2){
float x=sample1D(dim);float y=sample1D(dim);
return vec2(x,y);
}
return nI(dim);
}

float cC(uint slot){
uint dim=ag(ag(samplingBounce,slot),hashedCounter)|0x80000000u;
hashedCounter+=1u;
if(samplingPattern==2){return min(rand(),ONE_MINUS_EPS);}

uint ml=ar.x+ar.y*uint(round(1.0/pixelSize.x));
uint seed=ag(ag(ml,dim),uint(sequenceSeed));
uint i=AT(am,ag(seed,0u));
uint x=reverseBits(jV(i,ag(seed,1u)));
return float(x>>8u)*(1.0/16777216.0);
}
`,ae=xe({uniforms:{samplingPattern:n.uniform("int",0),sequenceSeed:n.uniform("int",0),zSobolLogSPP:n.uniform("int",0)},main:b`
${vr}

void wJ(){
ar=uvec2(v_Texcoord/pixelSize);
am=uint(sampleCount);
samplingBounce=0u;hashedCounter=0u;
}

vec2 zl(){
if(samplingPattern==0||samplingPattern==1){
return(sample2D(CAMERA_PIXEL)-0.5)*pixelSize;
}
return jitter;
}
`}),qt=`
Ray dr(vec2 coord){
vec4 origin=projectionInv*vec4(coord*2.0-1.0,-1.0,1.0);
vec4 center=projectionInv*vec4(coord*2.0-1.0,1.0,1.0);
vec3 direction=center.xyz*origin.w-origin.xyz*center.w;
Ray cam;
initRay(cam,(viewInv*vec4(origin.xyz/origin.w,1.0)).xyz,
normalize((viewInv*vec4(direction,0.0)).xyz));
return cam;
}
`,it=`
${qt}
vec2 mr(vec2 p){
p=2.0*p-1.0;
bool greater=abs(p.x)>abs(p.y);
float r=greater?p.x:p.y;
float theta=greater?0.25*PI*p.y/p.x:PI*(0.5-0.25*p.x/p.y);
return r*vec2(cos(theta),sin(theta));
}

Ray rW(){
Ray cam=dr(v_Texcoord+zl());
if(cameraApertureRadius>0.0){

vec3 eye=viewInv[3].xyz;
vec3 forward=-normalize(viewInv[2].xyz);
vec3 kW=eye+cam.d*(cameraFocusDistance/dot(cam.d,forward));
vec2 yE=cameraApertureRadius*mr(sample2D(CAMERA_LENS));
vec3 origin=vec3(viewInv*vec4(yE,0.0,1.0));
initRay(cam,origin,normalize(kW-origin));
}
return cam;
}
`,Ue=b`
uvec4 s0;

void ga(vec2 p,int frame){

s0=uvec4(p,uint(frame),uint(p.x)+uint(p.y));
}

void FS(inout uvec4 v){
v=v*1664525u+1013904223u;
v.x+=v.y*v.w;v.y+=v.z*v.x;v.z+=v.x*v.y;v.w+=v.y*v.z;
v=v^(v>>16u);
v.x+=v.y*v.w;v.y+=v.z*v.x;v.z+=v.x*v.y;v.w+=v.y*v.z;
}

float rand(){
FS(s0);return float(s0.x)/float(0xffffffffu);
}

`,gr=`
uint gh(int index){ivec2 size=textureSize(aovScene,0);uvec4 v=texelFetch(aovScene,ivec2((index/4)%size.x,(index/4)/size.x),0);return v[index%4];}
vec3 fJ(int offset){return vec3(uintBitsToFloat(gh(offset)),uintBitsToFloat(gh(offset+1)),uintBitsToFloat(gh(offset+2)));}
mat4 hk(int offset){mat4 m;for(int i=0;i<4;i++)for(int j=0;j<4;j++)m[i][j]=uintBitsToFloat(gh(offset+i*4+j));return m;}
vec3 dW(uint offset,uint vertex){uint word=offset+vertex*3u;return vec3(uintBitsToFloat(gh(int(word))),uintBitsToFloat(gh(int(word+1u))),uintBitsToFloat(gh(int(word+2u))));}

vec4 cq(vec3 world,mat4 transform,mat4 bA,vec2 size){
vec4 fW=transform*vec4(world,1.0);
vec4 rK=bA*fW;
float w=1.0/rK.w;
return vec4((rK.xy*w*0.5+0.5)*size,w,dot(fW.xyz-fJ(44),fJ(48))*w);
}

float eT(vec3 world,vec3 normal,mat4 transform,mat4 bA,vec2 size,float scale,vec4 origin){
vec3 helper=abs(normal.x)>0.9?vec3(0.0,1.0,0.0):vec3(1.0,0.0,0.0);
vec3 t1=normalize(cross(normal,helper));vec3 t2=cross(normal,t1);
vec4 a=cq(world+t1*scale,transform,bA,size)-origin;
vec4 b=cq(world+t2*scale,transform,bA,size)-origin;
float det=a.x*b.y-a.y*b.x;
if(abs(det)<1e-6)return-1.0;
vec2 d=floor(origin.xy)+0.5-origin.xy;
float s=(d.x*b.y-d.y*b.x)/det,t=(a.x*d.y-a.y*d.x)/det;
vec2 reciprocal=origin.zw+s*a.zw+t*b.zw;
if(reciprocal.x<=0.0)return-1.0;
return reciprocal.y/reciprocal.x;
}
Ray Fo(vec2 uv){
return dr(uv);
}
bool jd(Ray FK,out SurfaceInteraction si,out OpenPbrResolvedMaterial material){
Ray ray=FK;si.triangleIndex=-1;si.instanceIndex=-1;
for(int layer=0;layer<32;layer++){
intersectScene(ray,si,false,layer==0);if(!si.hit)return false;
getMaterial(material,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
if(material.materialType!=SHADOW_CATCHER&&material.alpha>=0.5)return true;
ck(ray,si);
}
return false;
}
`;function Xe(o,e=!1){const t=new N({name:o?"AOV center":"AOV accumulation",outputs:o?e?["id","motion","normalDepth","centerPosition"]:["id","motion"]:["geometry","position","diffuse","specular"],outputTypes:o?{id:"uvec4"}:{},defines:{DEPTH_QUERY_MODE:!0,AOV_TRACE:!0},includes:[fe,de,te,ae],uniforms:{viewProjectionInv:n.uniform("mat4"),projectionInv:n.uniform("mat4"),viewInv:n.uniform("mat4"),cameraApertureRadius:n.uniform("float",0),cameraFocusDistance:n.uniform("float",10),viewportSize:n.uniform("vec2"),aovScene:n.uniform("usampler2D"),previousId:n.uniform("usampler2D"),previousMotion:n.uniform("sampler2D"),previousGeometry:n.uniform("sampler2D"),previousPosition:n.uniform("sampler2D"),previousDiffuse:n.uniform("sampler2D"),previousSpecular:n.uniform("sampler2D"),openPbrEnergyLut:n.uniform("sampler2D"),aovMask:n.uniform("int",0),aovSample:n.uniform("int",0)},main:`
${De}
${Ue}
${ae.main}
${fe.main}
${ze}
${de.main}
${te.main}
${it}
${o?"":at+Gt+hr}
${gr}
void main(){
${o?`
out_id=uvec4(0xffffffffu);out_motion=vec4(0.0);
${e?"out_normalDepth=vec4(0.0); out_centerPosition=vec4(0.0);":""}
Ray ray=Fo((floor(gl_FragCoord.xy)+0.5)/viewportSize);
SurfaceInteraction si;OpenPbrResolvedMaterial material;
if(!jd(ray,si,material))return;
${e?`out_normalDepth=vec4(si.normal,max(dot(si.position-viewInv[3].xyz,-normalize(viewInv[2].xyz)),0.0));
out_centerPosition=vec4(si.position,1.0);`:""}
int offset=52+si.instanceIndex*24;
out_id=uvec4(gh(offset),gh(offset+1),gh(int(gh(16))+si.materialIndex),gh(int(gh(17))+si.triangleIndex));

out_motion.z=dot(si.position-fJ(36),fJ(40));
if(gh(offset+2)==0u)return;
mat4 transform=hk(offset+4),di=transform,bA=hk(0);
vec4 fW=transform*vec4(si.position,1.0);vec3 fl=si.position,xT=si.faceNormal;
if(gh(offset+3)!=0u){
ivec3 indices=floatBitsToInt(fetchBVH(si.triangleIndex).xyz);
vec3 p0=dW(gh(offset+3),uint(indices.x)),p1=dW(gh(offset+3),uint(indices.y)),p2=dW(gh(offset+3),uint(indices.z));
vec3 bary=vec3(si.barycentrics,1.0-si.barycentrics.x-si.barycentrics.y);
vec3 AL=(transform*vec4(p0,1.0)).xyz,oldP1=(transform*vec4(p1,1.0)).xyz,De=(transform*vec4(p2,1.0)).xyz;
fW=vec4(AL*bary.x+oldP1*bary.y+De*bary.z,1.0);fl=fW.xyz;xT=normalize(cross(oldP1-AL,De-AL));
di=mat4(1.0);
}
vec4 sY=bA*fW;
if(sY.w<=0.0)return;
vec3 AK=sY.xyz/sY.w;vec2 jv=(AK.xy*0.5+0.5)*viewportSize;
if(any(lessThan(jv,vec2(0.0)))||any(greaterThanEqual(jv,viewportSize))||abs(AK.z)>1.0)return;
uvec4 identity=texelFetch(previousId,ivec2(jv),0);float FO=texelFetch(previousMotion,ivec2(jv),0).z;
if(any(notEqual(identity.xy,out_id.xy)))return;
vec4 origin=cq(fl,di,bA,viewportSize);
float lc=eT(fl,xT,di,bA,viewportSize,max(out_motion.z,1e-3)*1e-2,origin);
if(lc<=0.0||abs(FO-lc)>max(1e-4,lc*1e-3))return;
float previousDepth=dot(fW.xyz-fJ(44),fJ(48));
out_motion=vec4((jv-gl_FragCoord.xy)*vec2(1.0,-1.0),out_motion.z,previousDepth);
`:`
ivec2 coord=ivec2(gl_FragCoord.xy);
out_geometry=aovSample==0?vec4(0.0):texelFetch(previousGeometry,coord,0);
out_position=aovSample==0?vec4(0.0):texelFetch(previousPosition,coord,0);
out_diffuse=aovSample==0?vec4(0.0):texelFetch(previousDiffuse,coord,0);
out_specular=aovSample==0?vec4(0.0):texelFetch(previousSpecular,coord,0);
wJ();ar=uvec2(floor(gl_FragCoord.xy));
ga(floor(gl_FragCoord.xy),int(am^cw(uint(sequenceSeed))));
Ray ray=Fo((floor(gl_FragCoord.xy)+sample2D(CAMERA_PIXEL))/viewportSize);
if(cameraApertureRadius>0.0){
vec3 eye=viewInv[3].xyz,forward=-normalize(viewInv[2].xyz);
vec3 kW=eye+ray.d*(cameraFocusDistance/dot(ray.d,forward));
vec2 lens=cameraApertureRadius*mr(sample2D(CAMERA_LENS));
vec3 origin=(viewInv*vec4(lens,0.0,1.0)).xyz;
initRay(ray,origin,normalize(kW-origin));
}
SurfaceInteraction si;OpenPbrResolvedMaterial material;
if(!jd(ray,si,material))return;
float depth=max(dot(si.position-viewInv[3].xyz,-normalize(viewInv[2].xyz)),0.0);
bool unsupported=material.materialType!=STANDARD||material.alpha<1.0||material.coatWeight>0.0||material.fuzzWeight>0.0||material.specularAnisotropy>0.0||material.subsurfaceWeight>0.0||dot(material.mediumScattering,material.mediumScattering)>0.0||material.bevel>0.0||material.thinFilmWeight>0.0||material.transmissionDispersionScale>0.0;
out_geometry+=vec4(depth,material.specularRoughness,material.baseMetalness,unsupported?1.0:0.0);
#ifdef AOV_REFLECTANCE
if((aovMask&24)!=0&&!unsupported){
vec3 normal=si.normal,face=si.faceNormal;float cosine=-dot(normal,ray.d),fQ=-dot(face,ray.d);
if(material.thinWalled&&(material.transmissionWeight>0.0||material.subsurfaceWeight>0.0)){
if(cosine<0.0){normal=-normal;cosine=-cosine;}if(fQ<0.0){face=-face;fQ=-fQ;}
}
if(fQ>=0.0&&cosine<0.0){normal=face;cosine=fQ;}
if(cosine<0.0)normal=-normal;
material.inside=cosine<=0.0&&!material.thinWalled;material.relativeIor=cosine>0.0?1.0/material.specularIor:material.specularIor;
vec3 tangent=vec3(0.0);
#ifdef USE_TANGENT
tangent=si.tangent;
#endif
OpenPbrPreparedBsdf prepared=ce(tangent,material,-ray.d,normal);
vec3 diffuse,specular;aovReflectance(prepared,(aovMask&8)!=0,(aovMask&16)!=0,diffuse,specular);
if((aovMask&8)!=0)out_diffuse+=vec4(diffuse,1.0);
if((aovMask&16)!=0)out_specular+=vec4(specular,1.0);
}
#endif

if((aovMask&384)!=0&&material.materialType==STANDARD&&material.alpha>=1.0&&material.transmissionWeight<=0.0&&dot(material.mediumScattering,material.mediumScattering)<=0.0){
float metal=clamp(material.baseMetalness,0.0,1.0);
vec3 base=material.baseWeight*material.baseColor;
vec3 layer=mix(vec3(1.0),material.coatColor,clamp(material.coatWeight,0.0,1.0));
float f=(material.specularIor-1.0)/(material.specularIor+1.0);
if((aovMask&128)!=0)out_diffuse+=vec4(layer*base*(1.0-metal),1.0);
if((aovMask&256)!=0)out_specular+=vec4(layer*(metal*base+(1.0-metal)*material.specularWeight*material.specularColor*f*f),1.0);
}
out_position+=vec4(si.position,1.0);
`}
}
`});return t.parallelCompile=!0,t}const et=[256,64],$t=[32,1],tt=[96,192],be=`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
out vec4 color;
const float PI=3.14159265358979;
const float R_GROUND=6360.0;
const float R_TOP=6460.0;
const float CAMERA_ALTITUDE=0.2;
const vec3 RAYLEIGH=vec3(5.802e-3,13.558e-3,33.1e-3);
const float MIE_SCATTERING=3.996e-3;
const float MIE_EXTINCTION=4.44e-3;
const float MIE_G=0.8;
const vec3 OZONE=vec3(0.65e-3,1.881e-3,0.085e-3);
const ivec2 T_SIZE=ivec2(${et[0]}, ${et[1]});
const int MS_ALTITUDES= ${$t[0]};
const ivec2 SV_SIZE=ivec2(${tt[0]}, ${tt[1]});
uniform vec3 uSun; 
uniform float uTurbidity;
uniform vec3 uAlbedo;

float aO(float r,float mu,float radius){return(radius-r)*(radius+r)+r*r*mu*mu;}
bool qe(float r,float mu){return mu<0.0&&aO(r,mu,R_GROUND)>=0.0;}
float nh(float r,float mu){return max(-r*mu-sqrt(max(aO(r,mu,R_GROUND),0.0)),0.0);}
float kw(float r,float mu){return max(-r*mu+sqrt(max(aO(r,mu,R_TOP),0.0)),0.0);}

vec3 rM(float r){
float h=max(r-R_GROUND,0.0);
return vec3(exp(-h/8.0),exp(-h/1.2)*uTurbidity,max(0.0,1.0-abs(h-25.0)/15.0));
}
vec3 extinction(vec3 d){return RAYLEIGH*d.x+MIE_EXTINCTION*d.y+OZONE*d.z;}

float pJ(float x){return x*x*(R_TOP-R_GROUND);}
float iK(float h){return sqrt(clamp(h/(R_TOP-R_GROUND),0.0,1.0));}

vec3 fG(sampler2D table,vec2 p){
ivec2 size=textureSize(table,0);
vec2 q=clamp(p,vec2(0.0),vec2(size-1));
ivec2 i=min(ivec2(floor(q)),max(size-2,ivec2(0)));
vec2 f=clamp(q-vec2(i),0.0,1.0);
ivec2 j=min(i+1,size-1);
vec3 a=texelFetch(table,i,0).rgb,b=texelFetch(table,ivec2(j.x,i.y),0).rgb;
vec3 c=texelFetch(table,ivec2(i.x,j.y),0).rgb,d=texelFetch(table,j,0).rgb;
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
`,Xt=`
uniform sampler2D uTransmittance;
uniform sampler2D uMultiple;
uniform bool uFull;
uniform vec3 uSkyIrradiance;

vec3 gr(float r,float mu){
return fG(uTransmittance,vec2((clamp(mu,-1.0,1.0)+1.0)*0.5*float(T_SIZE.x-1),
iK(r-R_GROUND)*float(T_SIZE.y-1)));
}

float pO(float nu){
float g2=MIE_G*MIE_G;
return 3.0/(8.0*PI)*((1.0-g2)*(1.0+nu*nu))/((2.0+g2)*pow(1.0+g2-2.0*MIE_G*nu,1.5));
}

void CX(vec3 origin,vec3 dir,int steps,out vec3 radiance,out vec3 throughput){
float r=length(origin);
float mu=dot(origin,dir)/r;
bool ground=qe(r,mu);
float len=ground?nh(r,mu):kw(r,mu);
float nu=dot(dir,uSun);
float kF=uFull?3.0/(16.0*PI)*(1.0+nu*nu):1.0/(4.0*PI);
float xQ=uFull?pO(nu):1.0/(4.0*PI);
radiance=vec3(0.0);
throughput=vec3(0.0);
vec3 view=vec3(1.0);
float previous=0.0;
for(int i=0;i<steps;i++){

float s=float(i+1)/float(steps);
float next=len*s*s;
float dt=next-previous;
vec3 p=origin+dir*(0.5*(previous+next));
previous=next;
float pr=length(p);
vec3 d=rM(pr);
vec3 e=extinction(d);
vec3 Cz=gr(pr,dot(p,uSun)/pr);
vec3 qv=RAYLEIGH*d.x;
float qu=MIE_SCATTERING*d.y;
vec3 ms=vec3(0.0);
if(uFull){
float x=iK(pr-R_GROUND)*float(MS_ALTITUDES-1);
ms=fG(uMultiple,vec2(x,0.0));
}
vec3 source=Cz*(qv*kF+qu*xQ)+(qv+qu)*ms;

vec3 segment=exp(-e*dt);
vec3 weight=(1.0-segment)/max(e,vec3(1e-9));
radiance+=view*source*weight;
throughput+=view*(qv+qu)*weight;
view*=segment;
}
if(ground){
vec3 p=origin+dir*len;
float pr=length(p);
float Ad=dot(p,uSun)/pr;
vec3 irradiance=gr(pr,Ad)*max(Ad,0.0)+uSkyIrradiance;
radiance+=view*uAlbedo/PI*irradiance;
}
}
`,_r=be+`
void main(){
ivec2 p=ivec2(gl_FragCoord.xy);
float mu=float(p.x)/float(T_SIZE.x-1)*2.0-1.0;
float r=R_GROUND+pJ(float(p.y)/float(T_SIZE.y-1));
if(qe(r,mu)){color=vec4(0.0,0.0,0.0,1.0);return;}
float len=kw(r,mu);
vec3 depth=vec3(0.0);
const int STEPS=48;
for(int i=0;i<STEPS;i++){
float t=(float(i)+0.5)/float(STEPS)*len;
depth+=extinction(rM(sqrt(t*t+2.0*r*mu*t+r*r)))*(len/float(STEPS));
}
color=vec4(exp(-depth),1.0);
}
`,xr=be+Xt+`
void main(){
float r=R_GROUND+pJ(floor(gl_FragCoord.x)/float(MS_ALTITUDES-1));
const int DIRECTIONS=64;
vec3 second=vec3(0.0),vd=vec3(0.0);
for(int i=0;i<DIRECTIONS;i++){

float mu=1.0-2.0*(float(i)+0.5)/float(DIRECTIONS);
float phi=float(i)*PI*(3.0-sqrt(5.0));
float s=sqrt(1.0-mu*mu);
vec3 radiance,throughput;
CX(vec3(0.0,r,0.0),vec3(s*cos(phi),mu,s*sin(phi)),20,radiance,throughput);
second+=radiance/float(DIRECTIONS);
vd+=throughput/float(DIRECTIONS);
}
color=vec4(second/(1.0-vd),1.0);
}
`,rt=`
float ul(float row){
float x=row/float(SV_SIZE.y-1)*2.0-1.0;
return sign(x)*x*x*(PI/2.0);
}
float jk(float e){
float x=sign(e)*sqrt(abs(e)/(PI/2.0));
return clamp((x+1.0)*0.5,0.0,1.0)*float(SV_SIZE.y-1);
}
`,br=be+Xt+rt+`
void main(){
ivec2 p=ivec2(gl_FragCoord.xy);
float e=ul(float(p.y));
float phi=float(p.x)/float(SV_SIZE.x-1)*PI;
vec3 radiance,throughput;
CX(vec3(0.0,R_GROUND+CAMERA_ALTITUDE,0.0),vec3(cos(e)*cos(phi),sin(e),cos(e)*sin(phi)),40,radiance,throughput);
color=vec4(radiance,1.0);
}
`,yr=be+rt+`
uniform sampler2D uTransmittance;
uniform sampler2D uSkyView;
void main(){
vec3 sky=vec3(0.0);
const int ROWS=128,COLUMNS=48;
for(int i=0;i<ROWS;i++){
float e=(float(i)+0.5)/float(ROWS)*(PI/2.0);

float weight=2.0*sin(e)*cos(e)*(PI/2.0/float(ROWS))*(PI/float(COLUMNS));
for(int j=0;j<COLUMNS;j++){
float phi=(float(j)+0.5)/float(COLUMNS)*PI;
sky+=fG(uSkyView,vec2(phi/PI*float(SV_SIZE.x-1),jk(e)))*weight;
}
}
if(int(gl_FragCoord.x)==0){color=vec4(sky,1.0);return;}
float r=R_GROUND+CAMERA_ALTITUDE;
vec3 Cz=fG(uTransmittance,vec2((uSun.y+1.0)*0.5*float(T_SIZE.x-1),iK(CAMERA_ALTITUDE)*float(T_SIZE.y-1)));
vec3 hG=vec3(0.2126,0.7152,0.0722);
float horizontal=dot(sky,hG)+dot(Cz,hG)*max(uSun.y,0.0);

const float REFERENCE= ${ir};
float scale= ${rr} /sqrt(max(horizontal,REFERENCE*1e-3)*REFERENCE);
color=vec4(Cz,scale);
}
`,Sr=be+rt+`
uniform sampler2D uSkyView;
uniform sampler2D uIrradiance;
uniform vec2 uSize;
uniform float uAzimuth;
uniform vec3 uSunWorld;
uniform float uSunRadius;

vec3 hU(vec2 texel){
float theta=texel.y/uSize.y*PI;
float phi=texel.x/uSize.x*2.0*PI;
return vec3(-sin(theta)*cos(phi),cos(theta),-sin(theta)*sin(phi));
}

void main(){
vec3 dir=hU(gl_FragCoord.xy);
float relative=abs(atan(dir.z,dir.x)-uAzimuth);
relative=min(mod(relative,2.0*PI),2.0*PI-mod(relative,2.0*PI));
float e=asin(clamp(dir.y,-1.0,1.0));
vec3 radiance=fG(uSkyView,vec2(relative/PI*float(SV_SIZE.x-1),jk(e)));
vec4 sun=texelFetch(uIrradiance,ivec2(1,0),0);

float xe=PI/uSize.y;
if(acos(clamp(dot(dir,uSunWorld),-1.0,1.0))<uSunRadius+3.0*xe/max(sqrt(1.0-dir.y*dir.y),0.05)){
const int N=6;
const float LIMB=0.6;
float coverage=0.0;
for(int y=0;y<N;y++)for(int x=0;x<N;x++){
vec3 d=hU(gl_FragCoord.xy-0.5+(vec2(x,y)+0.5)/float(N));

float angle=2.0*asin(min(length(d-uSunWorld)*0.5,1.0));
float t=angle/uSunRadius;
if(t<1.0)coverage+=1.0-LIMB*(1.0-sqrt(1.0-t*t));
}
float wZ=2.0*PI*(1.0-cos(uSunRadius));
radiance+=coverage/float(N*N)/(wZ*(1.0-LIMB/3.0))*sun.rgb;
}
color=vec4(radiance*sun.a,1.0);
}
`,Er=`#version 300 es
void main(){
vec2 p=vec2(gl_VertexID==1?3.0:-1.0,gl_VertexID==2?3.0:-1.0);
gl_Position=vec4(p,0.0,1.0);
}
`;class Ar{gl;programs;targets;map;constructor(){const t=(typeof OffscreenCanvas<"u"?new OffscreenCanvas(1,1):document.createElement("canvas")).getContext("webgl2",{antialias:!1,depth:!1,stencil:!1,alpha:!1});if(!t)throw new Error("The procedural sky needs WebGL 2.");if(!t.getExtension("EXT_color_buffer_float"))throw new Error("The procedural sky needs float render targets (EXT_color_buffer_float).");this.gl=t,t.bindVertexArray(t.createVertexArray()),this.programs={transmittance:this.program(_r),multiple:this.program(xr),skyView:this.program(br),irradiance:this.program(yr),map:this.program(Sr)},this.targets={transmittance:this.target(...et),multiple:this.target(...$t),skyView:this.target(...tt),irradiance:this.target(2,1)}}bake(e,t=2048,a=1024){const i=this.gl;if(i.isContextLost())throw new Error("The procedural sky lost its WebGL context.");const{elevation:r,azimuth:l}=ya(e),c=Ze(r),s=Ze(l),m=E=>(i.useProgram(E),this.uniform(E,"uSun",y=>i.uniform3f(y,Math.cos(c),Math.sin(c),0)),this.uniform(E,"uTurbidity",y=>i.uniform1f(y,tr)),this.uniform(E,"uAlbedo",y=>i.uniform3fv(y,ar)),E),{transmittance:u,multiple:f,skyView:p,irradiance:x}=this.targets,S=(E,y,T)=>{m(E),this.bind(E,"uTransmittance",0,u),this.bind(E,"uMultiple",1,y?f:x),this.uniform(E,"uFull",z=>i.uniform1i(z,y?1:0)),this.uniform(E,"uSkyIrradiance",z=>i.uniform3fv(z,T))};this.draw(m(this.programs.transmittance),u),S(this.programs.multiple,!1,[0,0,0]),this.draw(this.programs.multiple,f),S(this.programs.skyView,!0,[0,0,0]),this.draw(this.programs.skyView,p),m(this.programs.irradiance),this.bind(this.programs.irradiance,"uTransmittance",0,u),this.bind(this.programs.irradiance,"uSkyView",1,p),this.draw(this.programs.irradiance,x);const v=this.read(x).subarray(0,3);S(this.programs.skyView,!0,Array.from(v)),this.draw(this.programs.skyView,p),(!this.map||this.map.width!==t||this.map.height!==a)&&(this.map&&this.release(this.map),this.map=this.target(t,a));const g=m(this.programs.map);return this.bind(g,"uSkyView",0,p),this.bind(g,"uIrradiance",1,x),this.uniform(g,"uSize",E=>i.uniform2f(E,t,a)),this.uniform(g,"uAzimuth",E=>i.uniform1f(E,s)),this.uniform(g,"uSunWorld",E=>i.uniform3f(E,Math.cos(c)*Math.cos(s),Math.sin(c),Math.cos(c)*Math.sin(s))),this.uniform(g,"uSunRadius",E=>i.uniform1f(E,Ze(or))),this.draw(g,this.map),{data:this.read(this.map),width:t,height:a}}dispose(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}program(e){const t=this.gl,a=(r,l)=>{const c=t.createShader(r);if(t.shaderSource(c,l),t.compileShader(c),!t.getShaderParameter(c,t.COMPILE_STATUS))throw new Error(`Sky shader: ${t.getShaderInfoLog(c)}`);return c},i=t.createProgram();if(t.attachShader(i,a(t.VERTEX_SHADER,Er)),t.attachShader(i,a(t.FRAGMENT_SHADER,e)),t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw new Error(`Sky program: ${t.getProgramInfoLog(i)}`);return i}target(e,t){const a=this.gl,i=a.createTexture();a.bindTexture(a.TEXTURE_2D,i),a.texStorage2D(a.TEXTURE_2D,1,a.RGBA32F,e,t),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MAG_FILTER,a.NEAREST);const r=a.createFramebuffer();if(a.bindFramebuffer(a.FRAMEBUFFER,r),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,i,0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw new Error("The procedural sky cannot render to float textures.");return{texture:i,framebuffer:r,width:e,height:t}}release(e){this.gl.deleteFramebuffer(e.framebuffer),this.gl.deleteTexture(e.texture)}uniform(e,t,a){const i=this.gl.getUniformLocation(e,t);i&&a(i)}bind(e,t,a,i){const r=this.gl;r.activeTexture(r.TEXTURE0+a),r.bindTexture(r.TEXTURE_2D,i.texture),this.uniform(e,t,l=>r.uniform1i(l,a))}draw(e,t){const a=this.gl;a.useProgram(e),a.bindFramebuffer(a.FRAMEBUFFER,t.framebuffer),a.viewport(0,0,t.width,t.height),a.drawArrays(a.TRIANGLES,0,3)}read(e){const t=this.gl,a=new Float32Array(e.width*e.height*4);return t.bindFramebuffer(t.FRAMEBUFFER,e.framebuffer),t.readPixels(0,0,e.width,e.height,t.RGBA,t.FLOAT,a),a}}function Ze(o){return o*Math.PI/180}class Tr{baker;images=new WeakMap;sky;resolve(e){if(!e||!("sky"in e))return e;const t=this.images.get(e);if(t)return t;const{width:a,height:i,sky:{time:r},intensity:l,ambient:c}=e;this.baker??=new Ar,(!this.sky||this.sky.time!==r||this.sky.width!==a||this.sky.height!==i)&&(this.sky={time:r,...this.baker.bake(r,a,i)});let s=this.sky.data;(l!==1||c.some(u=>u!==0))&&(s=s.map((u,f)=>f%4===3?u:u*l+c[f%4]));const m={width:a,height:i,data:s};return this.images.set(e,m),m}dispose(){this.baker?.dispose(),this.baker=void 0,this.sky=void 0}}const Pr=new N({name:"depthQuery",outputs:["depth"],defines:{DEPTH_QUERY_MODE:!0},includes:[fe,de,te,ae],uniforms:{depthArea:n.uniform("vec4"),viewProjectionInv:n.uniform("mat4"),projectionInv:n.uniform("mat4"),viewInv:n.uniform("mat4")},main:`
${De}
${Ue}
${ae.main}
${fe.main}
${ze}
${de.main}
${te.main}
${qt}

void main(){
bool picking=depthArea.z<0.0;
if(picking&&any(greaterThan(gl_FragCoord.xy,vec2(1.0)))){out_depth=vec4(0.0);return;}
vec2 offset=floor(gl_FragCoord.xy)/ ${ve-1}.0*2.0-1.0;
vec2 uv=picking?depthArea.xy:depthArea.xy+depthArea.zw*offset*vec2(1.0,-1.0);
out_depth=vec4(0.0);
if(any(lessThan(uv,vec2(0.0)))||any(greaterThan(uv,vec2(1.0))))return;
Ray ray=dr(uv);
vec3 eye=viewInv[3].xyz;
vec3 forward=-normalize(viewInv[2].xyz);
SurfaceInteraction si;
si.triangleIndex=-1;
si.instanceIndex=-1;
for(int layer=0;layer<32;layer++){
intersectScene(ray,si,false,true);
if(!si.hit)return;
OpenPbrResolvedMaterial material;
getMaterial(material,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
if(material.materialType!=SHADOW_CATCHER&&material.alpha>0.0){
if(picking){
uint instance=uint(si.instanceIndex)+1u,materialIndex=uint(si.materialIndex)+1u;
out_depth=vec4(float(instance&65535u),float(instance>>16u),
float(materialIndex&65535u),float(materialIndex>>16u));
}else out_depth.r=max(dot(si.position-eye,forward),0.0);
return;
}
ck(ray,si);
}
}
`}),Mr=`
struct eZ{
bool ready;vec4 result;RayTraceAuxiliary aux;
uvec4 rng;uint counter;uint bounce;
};
eZ fI[2];
bool ch=true;
int spChannel;
int uX=0;
int il=-1;
struct tw{
SurfaceInteraction si;OpenPbrResolvedMaterial mat;RayTraceAuxiliary aux;
uvec4 rng;uint counter;uint bounce;
};
tw nH;
bool hI(OpenPbrResolvedMaterial mat){
return mat.transmissionDispersionScale>0.0&&mat.specularIor!=1.0;
}
void uY(inout Path path){
ch=false;pathChannel=spChannel;
path.li=sampling_spectral_rgb_filter(path.li,spChannel);
}
vec4 yg(int slot,inout RayTraceAuxiliary aux){
eZ qt=fI[slot];
aux=qt.aux;s0=qt.rng;hashedCounter=qt.counter;samplingBounce=qt.bounce;
return vec4(sampling_spectral_rgb_filter(qt.result.rgb,spChannel),qt.result.a);
}
vec4 spFinish(int slot,vec4 result,RayTraceAuxiliary aux){
if(!ch)return result;
if(spChannel==1)fI[slot]=eZ(true,result,aux,s0,hashedCounter,samplingBounce);
return vec4(sampling_spectral_rgb_filter(result.rgb,spChannel),result.a);
}
`,Rr={rng:["uvec4","s0"],counter:["uint","hashedCounter"],bounce:["uint","samplingBounce"]};function Ir(o,e){return`struct ${o}State{
${Object.entries(e).map(([t,[a]])=>`  ${a} ${t};`).join(`
`)}
};
${o}State ${o};
`}function Or(o,e){return Object.entries(e).map(([t,[,a]])=>`${o}.${t} = ${a};`).join(`
`)}function wr(o,e){return Object.entries(e).map(([t,[,a]])=>`${a} = ${o}.${t};`).join(`
`)}const Zt=b`
vec4 textureLinear(sampler2D map,vec2 uv){
#ifdef OES_texture_float_linear
return texture(map,uv);
#else
vec2 size=vec2(textureSize(map,0));
vec2 vu=1.0/size;

uv=uv*size-0.5;
vec2 f=fract(uv);
uv=floor(uv)+0.5;

vec4 s1=texture(map,(uv+vec2(0,0))*vu);
vec4 s2=texture(map,(uv+vec2(1,0))*vu);
vec4 s3=texture(map,(uv+vec2(0,1))*vu);
vec4 s4=texture(map,(uv+vec2(1,1))*vu);

return mix(mix(s1,s2,f.x),mix(s3,s4,f.x),f.y);
#endif
}
`,Ne=xe({uniforms:{environmentRotation:n.uniform("mat3",[1,0,0,0,1,0,0,0,1]),envMap:n.uniform("sampler2D"),envMapDistribution:n.uniform("sampler2D"),backgroundMap:n.uniform("sampler2D"),backgroundMapTransform:n.uniform("vec4",[1,0,1,0]),backgroundMapRotation:n.uniform("mat3",[1,0,0,0,1,0,0,0,1]),groundedBackgroundParams:n.uniform("vec4"),groundedBackgroundCenter:n.uniform("vec2")},main:b`
vec2 fo(vec3 gY){
float phi=mod(atan(-gY.z,-gY.x),TWOPI);
float theta=acos(clamp(gY.y,-1.0,1.0));
return vec2(phi*0.5*INVPI,theta*INVPI);
}

vec2 dm(vec3 worldDirection){
return fo(transpose(environmentRotation)*worldDirection);
}

float wF(float u,out int vOffset,out float pdf){
ivec2 size=textureSize(envMap,0);

int left=0;
int right=size.y+1; 
while(left<right){
int mid=(left+right)>>1;
float s=texelFetch(envMapDistribution,ivec2(0,mid),0).x;
if(s<=u){
left=mid+1;
}else{
right=mid;
}
}
vOffset=left-1;

vec2 s0=texelFetch(envMapDistribution,ivec2(0,vOffset),0).xy;
vec2 s1=texelFetch(envMapDistribution,ivec2(0,vOffset+1),0).xy;

pdf=s0.y;

return(float(vOffset)+(u-s0.x)/(s1.x-s0.x))/float(size.y);
}

float wE(float u,int vOffset,out float pdf){
ivec2 size=textureSize(envMap,0);

int left=0;
int right=size.x+1; 
while(left<right){
int mid=(left+right)>>1;
float s=texelFetch(envMapDistribution,ivec2(1+mid,vOffset),0).x;
if(s<=u){
left=mid+1;
}else{
right=mid;
}
}
int tu=left-1;

vec2 s0=texelFetch(envMapDistribution,ivec2(1+tu,vOffset),0).xy;
vec2 s1=texelFetch(envMapDistribution,ivec2(1+tu+1,vOffset),0).xy;

pdf=s0.y;

return(float(tu)+(u-s0.x)/(s1.x-s0.x))/float(size.x);
}

float envMapSolidAnglePdf(vec2 partialPdf,float v){
if(!(v>0.0&&v<1.0)){return 0.0;}
float sinTheta=sin(min(v,1.0-v)*PI);
return partialPdf.x*partialPdf.y*INVPI2/(2.0*sinTheta);
}

vec3 tg(vec2 random,out vec2 uv,out float pdf){
vec2 partialPdf;
int vOffset;

uv.y=wF(random.x,vOffset,partialPdf.y);
uv.x=wE(random.y,vOffset,partialPdf.x);

float phi=uv.x*TWOPI;
float theta=uv.y*PI;
float cL=cos(theta);
float sinTheta=sin(theta);
float DD=cos(phi);
float Ee=sin(phi);

vec3 dir=vec3(-sinTheta*DD,cL,-sinTheta*Ee);

pdf=envMapSolidAnglePdf(partialPdf,uv.y);

return environmentRotation*dir;
}

float envMapPdf(vec2 uv){
vec2 size=vec2(textureSize(envMap,0));

ivec2 pixel=clamp(ivec2(uv*size),ivec2(0),ivec2(size)-ivec2(1));

float AU=texelFetch(envMapDistribution,ivec2(1+pixel.x,pixel.y),0).y;
float AV=texelFetch(envMapDistribution,ivec2(0,pixel.y),0).y;

return envMapSolidAnglePdf(vec2(AU,AV),uv.y);
}

float dO(vec3 point,float height,float radius){
float gL=length(point);
if(gL<0.00001){
return-radius;
}

float jZ=radius*point.y/gL;
float jK=-1.5*height;
float surfaceRadius;
if(jZ>=0.0){
surfaceRadius=radius;
}else if(jZ<jK){
surfaceRadius=-height*gL/point.y;
}else{
float factor=1.0
-jZ*jZ/(3.0*jK*jK);
surfaceRadius=radius*factor;
}
return gL-surfaceRadius;
}

vec3 fB(vec3 origin,vec3 d){
#ifdef USE_GROUNDED_BACKGROUND
float height=groundedBackgroundParams.x;
float radius=groundedBackgroundParams.y;
float Go=groundedBackgroundParams.z;
vec3 bX=normalize(d);
vec3 bq=origin-vec3(
groundedBackgroundCenter.x,
Go+height,
groundedBackgroundCenter.y
);

float fk=dot(bq,bX);
float aO=fk*fk
-dot(bq,bq)+radius*radius;
if(aO>0.0){
float cO=-fk+sqrt(aO);
if(
cO>0.0
&&dO(bq,height,radius)<=0.0
){
vec3 sb=bq+bX*cO;
if(sb.y>=0.0){
return normalize(sb);
}

if(bX.y<-0.00001&&radius>1.5*height){
float jq=(-height-bq.y)/bX.y;
vec3 rS=bq+bX*jq;
float sH=(2.0/3.0)
*sqrt(radius*radius-2.25*height*height);
if(jq>0.0&&length(rS.xz)<=sH){
return normalize(rS);
}
}

float cX=0.0;
for(int i=0;i<14;i++){
float fU=(cX+cO)*0.5;
vec3 uJ=bq+bX*fU;
if(dO(uJ,height,radius)>0.0){
cO=fU;
}else{
cX=fU;
}
}
vec3 hit=bq+bX*((cX+cO)*0.5);
return normalize(hit);
}
}
#endif
return d;
}

vec4 cH(vec3 origin,vec3 d){
d=fB(origin,d);
#ifdef USE_BACKGROUND
vec4 t=backgroundMapTransform;
d=vec3(t.x*d.x-t.y*d.z,d.y,t.y*d.x+t.x*d.z);
vec4 aT=textureLinear(backgroundMap,fo(transpose(backgroundMapRotation)*d));
return vec4(aT.rgb*t.z,aT.a);
#else
return textureLinear(backgroundMap,dm(d));
#endif
}`});function Jt(o={},e=!1){return b`
float emissiveHitMisWeight(SurfaceInteraction si,Path path){

float GS=dot(si.faceNormal,-path.ray.d);
if(GS<=0.0&&fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_ALPHA).z<0.5)return 0.0;
#ifdef HAS_EMISSIVE_LIGHTS
if(!path.fromEye&&emissiveWeightTotal>0.0){
vec3 emission=fetchMatData(si.materialIndex*MAT_DATA_SIZE+MAT_ROW_EMISSION).rgb;
float value=dot(emission,vec3(.2126,.7152,.0722)),cosine=dot(si.faceNormal,-path.ray.d);
if(value>0.0&&cosine>0.0){float d=distance(si.position,path.ray.o);return aC(path.scatteringPdf,value/emissiveWeightTotal*d*d/cosine);}
}
#endif
return 1.0;
}

vec3 yX(SurfaceInteraction si,OpenPbrResolvedMaterial mat,OpenPbrPreparedBsdf prepared,inout Path path,vec3 ffnormal,bool isSurface){
float occluded=1.0;
vec3 qh=vec3(sample2D(bf(LIGHT_POSITION)),sample1D(bf(LIGHT_SELECT)));

LightSampleRec lightSample;
sampleLight(si.position,qh,lightSample,false);${o.sample0??""}
${e?`  if(dispersionWavelengths==1){
lightSample.emission=sampling_spectral_rgb_filter(lightSample.emission,pathChannel);
}`:"  lightSample.emission=sampling_spectral_rgb_filter(lightSample.emission,pathChannel);"}

vec3 lightDir=lightSample.direction;
vec3 vw=-path.ray.d;
float lightPdf=lightSample.pdf;

float cosThetaL=dot(ffnormal,lightDir);
#ifdef USE_COAT_NORMAL_FRAMES
if(isSurface&&mat.coatNormalEnabled){cosThetaL=dot(mat.geometricNormal,lightDir);}
#endif

if(lightPdf<=0.0||max(max(lightSample.emission.x,lightSample.emission.y),lightSample.emission.z)<=0.0){
return vec3(0.0);
}

${e?`  
if(dispersionWavelengths!=1){
lightSample.emission=sampling_spectral_rgb_filter(lightSample.emission,pathChannel);
}
`:""}  float scatteringPdf=0.0;
vec3 f=vec3(0.0);
if(isSurface){
if(cosThetaL<=0.0&&mat.transmissionWeight<=0.0&&mat.subsurfaceWeight<=0.0){
return vec3(0.0);
}
f=openpbr_eval_prepared(prepared,lightDir,scatteringPdf);
}
else{
scatteringPdf=bB(
dot(vw,lightDir),
si.mediumAnisotropy
);
f=vec3(scatteringPdf);
}

if(scatteringPdf<=0.0||max(max(f.x,f.y),f.z)<=0.0){
return vec3(0.0);
}

Ray ol;
vec3 cD=si.position;
if(isSurface&&dot(si.faceNormal,lightDir)*dot(si.faceNormal,path.ray.d)>0.0){
cD-=lightDir*surfaceRayRoundoff(si.position,path.ray.o);
}else if(isSurface){
cD=offsetSurfaceRay(si.position,si.faceNormal,lightDir,path.ray.o);
const float shadowTerminatorCutoff=0.1;
float dQ=dot(si.normal,lightDir);
#ifdef USE_COAT_NORMAL_FRAMES
if(mat.coatNormalEnabled){dQ=dot(si.faceNormal,lightDir);}
#endif
vec3 geometricNormal=dQ<0.0?-si.faceNormal:si.faceNormal;
dQ=abs(dQ);
float jp=dot(geometricNormal,lightDir);
float sX=dQ<shadowTerminatorCutoff
?clamp(
2.0-(jp+dQ)/shadowTerminatorCutoff,
0.0,
1.0
)
:clamp(1.0-jp/shadowTerminatorCutoff,0.0,1.0);
cD+=si.shadowOffset*sX;
}
float uV=lightSample.dist-dot(cD-si.position,lightDir);
vec3 tP=lightDir;
if(lightSample.sourceType==1){
vec3 endpoint=si.position+lightDir*lightSample.dist;
endpoint=offsetSurfaceRay(endpoint,lightSample.normal,-lightDir,si.position);
tP=normalize(endpoint-cD);
uV=distance(endpoint,cD);
}
initRay(ol,cD,tP);
if(intersectSceneShadow(ol,uV,si.triangleIndex,si.instanceIndex)){
return vec3(0.0);
}

#ifdef USE_ENVMAP

if(isSurface&&cosThetaL<0.0&&lightSample.sourceType==0){
vec4 background=cH(ol.o,lightDir);
lightSample.emission=sampling_spectral_rgb_filter(background.rgb*background.a,pathChannel);
}
#endif

float misWeight=lightSample.isDelta
?1.0
:aC(lightPdf,scatteringPdf);
${o.sample1??""}  return misWeight>0.0
?misWeight*lightSample.emission*f/lightPdf
:vec3(0.0);
}

#ifdef USE_COAT_NORMAL_FRAMES
vec3 fb(vec3 uA,vec3 face,vec3 view){
bool front=dot(face,view)>=0.0;
vec3 DH=front?face:-face;
vec3 xG=front?uA:-uA;
if(dot(uA,face)<=0.0||dot(xG,view)<=1e-6){return DH;}
return xG;
}
#endif
void lv(inout SurfaceInteraction si,OpenPbrResolvedMaterial mat,inout Path path){
vec3 DS=vec3(sample2D(bf(BSDF_DIRECTION)),sample1D(bf(BSDF_LOBE)));
#ifdef USE_COAT_NORMAL_FRAMES
vec3 originalFace=si.faceNormal;
vec3 qo=si.normal;
#endif
float ndv1=-dot(si.faceNormal,path.ray.d);
float AH=-dot(si.normal,path.ray.d);
if((mat.transmissionWeight>0.0||mat.subsurfaceWeight>0.0)&&mat.thinWalled){

if(ndv1<0.0){
si.faceNormal=-si.faceNormal;
ndv1=-ndv1;
}
if(AH<0.0){
si.normal=-si.normal;
AH=-AH;
}
}

bool vg=ndv1>=0.0&&AH<0.0;
float ndv=vg?ndv1:AH;
vec3 normal=vg?si.faceNormal:si.normal;

mat.inside=ndv<=0.0&&!mat.thinWalled;

mat.relativeIor=ndv>0.0?(1.0/mat.specularIor):mat.specularIor;
vec3 ffnormal=ndv>=0.0?normal:-normal;
#ifdef USE_COAT_NORMAL_FRAMES
if(mat.coatNormalEnabled){
vec3 view=-path.ray.d;
float gR=dot(originalFace,view);
mat.geometricNormal=gR>=0.0?originalFace:-originalFace;
ffnormal=fb(qo,originalFace,view);
mat.coatNormal=fb(si.coatNormal,originalFace,view);
mat.inside=gR<=0.0&&!mat.thinWalled;
mat.relativeIor=(gR>0.0||mat.thinWalled)?1.0/mat.specularIor:mat.specularIor;
}
#endif

float scatteringPdf;
vec3 cR;
path.scatteringIsDelta=false;
bool mediumSampled=false;
bool crossedBoundary=false;
OpenPbrPreparedBsdf prepared;

#ifdef HAS_MEDIUM
int mediumType=si.mediumType;
float d=distance(si.position,path.ray.o);
vec3 rB=path.ray.o;
vec3 extinction=si.mediumExtinction;
vec3 scattering=min(si.mediumScattering,extinction);
float AF=max(max(extinction.x,extinction.y),extinction.z);
if(mediumType>0&&AF>0.0){

int rp=min(int(sample1D(bf(MEDIUM_CHANNEL))*3.0),2);
float gw=extinction[rp];
float jG=gw>0.0
?min(-log(max(sample1D(bf(MEDIUM_DISTANCE)),1e-7))/gw,d)
:d;
mediumSampled=jG<d;
vec3 transmittance=exp(-extinction*jG);
vec3 density=mediumSampled
?extinction*transmittance
:transmittance;
float mediumPdf=max(
(density.x+density.y+density.z)/3.0,
1e-8
);
if(mediumSampled){
path.beta*=transmittance*scattering/mediumPdf;

if(all(equal(path.beta,vec3(0.0)))){path.abort=true;return;}

path.ray.o=rB+jG*path.ray.d;
si.position=path.ray.o;

si.triangleIndex=-1;
si.instanceIndex=-1;
path.li+=yX(si,mat,prepared,path,ffnormal,false)*path.beta;

cR=gb(
-path.ray.d,
si.mediumAnisotropy,
sample2D(bf(PHASE_DIRECTION))
);
scatteringPdf=bB(
dot(cR,-path.ray.d),
si.mediumAnisotropy
);
}
else{
path.beta*=transmittance/mediumPdf;

if(all(equal(path.beta,vec3(0.0)))){path.abort=true;return;}
}
}
#endif

if(!mediumSampled){

vec3 surfaceEmission=sampling_spectral_rgb_filter(mat.emission,pathChannel);
${o.sample2??""}path.li+=emissiveHitMisWeight(si,path)*surfaceEmission*path.beta;${o.sample3??""}
if(mat.materialType==UNLIT){
path.abort=true;
return;
}
vec3 vb=vec3(0.0);
#ifdef USE_TANGENT
vb=si.tangent;
#endif
mat.directionTangent=si.directionTangent;
mat.directionBitangent=si.directionBitangent;
mat.geometryTangent=si.geometryTangent;
mat.geometryBitangent=si.geometryBitangent;
prepared=ce(vb,mat,-path.ray.d,ffnormal);
path.li+=yX(si,mat,prepared,path,ffnormal,true)*path.beta;
${o.sample4??""}    
bool isNextRefraction;
vec3 f=openpbr_sample_prepared(
prepared,
DS,
cR,
scatteringPdf,
isNextRefraction
);

path.scatteringIsDelta=!prepared.material.thinWalled&&
abs(prepared.material.relativeIor-1.0)<=1e-6&&
prepared.probabilities[OPENPBR_LOBE_TRANSMISSION]>=1.0-1e-6;

if(!(scatteringPdf>0.0)||any(isnan(f))||any(isinf(f))||
dot(cR,cR)<0.5){
path.scatteringPdf=0.0;
path.abort=true;
return;
}
${o.sample5??""}    path.beta*=f/scatteringPdf;

if(all(equal(path.beta,vec3(0.0)))){path.abort=true;return;}
crossedBoundary=!mat.thinWalled&&
isNextRefraction;
path.isNextRefraction=isNextRefraction;
vec3 aF=path.ray.o;
if(isNextRefraction){
path.ray.o=gn(si.position,cR,aF);
}else{
#ifdef USE_COAT_NORMAL_FRAMES
path.ray.o=offsetSurfaceRay(si.position,originalFace,cR,aF);
#else
path.ray.o=offsetSurfaceRay(si.position,si.faceNormal,cR,aF);
#endif
}
}

path.scatteringPdf=scatteringPdf;
initRay(path.ray,path.ray.o,cR);
if(mediumSampled){${o.sample6??""}
path.isNextRefraction=false;
}
path.fromEye=false;

#ifdef HAS_MEDIUM

if(!mediumSampled&&crossedBoundary&&mat.mediumType>0){
if(ndv1>=0.0){

si.mediumType=si.materialIndex+1;
si.mediumExtinction=mat.mediumExtinction;
si.mediumScattering=mat.mediumScattering;
path.scatteringMediumEntered=path.scatteringMediumEntered||any(greaterThan(mat.mediumScattering,vec3(0.0)));
si.mediumAnisotropy=mat.mediumAnisotropy;
}
else if(si.mediumType==si.materialIndex+1){
si.mediumType=0;
si.mediumExtinction=vec3(0.0);
si.mediumScattering=vec3(0.0);
si.mediumAnisotropy=0.0;
}
}
#endif
}
`}Jt();const Cr=`
vec4 eL(int i){return fetchData(emissiveLightData,i,emissiveLightColumns);}
void rA(vec3 x,vec3 rnd,inout LightSampleRec ls){
ls.pdf=0.0;ls.isDelta=false;ls.sourceType=0;ls.sourceIndex=-1;
if(emissiveChoiceCount<=0)return;
float scaled=rnd.z*float(emissiveChoiceCount);int column=min(int(scaled),emissiveChoiceCount-1);
vec4 first=eL(emissiveChoiceOffset+column);
int chosen=fract(scaled)<first.x?column:floatBitsToInt(first.y);
vec4 choice=eL(emissiveChoiceOffset+chosen);int kind=floatBitsToInt(choice.z),index=floatBitsToInt(choice.w);
float pmf=eL(emissivePmfOffset+chosen).x;
if(kind==1){
#ifdef USE_ENVMAP
jE(rnd.xy,ls);ls.pdf*=pmf;
#endif
}else if(kind==2){
#ifdef NUM_LIGHTS
Light light=fetchLight(index);

ls.sourceType=2;ls.sourceIndex=index;
sampleAnalyticLight(light,x,rnd.xy,ls);ls.pdf*=pmf;
#endif
}else if(kind==3){
vec4 a=eL(index*6),b=eL(index*6+1),c=eL(index*6+2);
vec4 d=eL(index*6+3),e=eL(index*6+4),f=eL(index*6+5);
float u=sqrt(rnd.x);vec3 bary=vec3(1.0-u,u*(1.0-rnd.y),u*rnd.y);
vec3 p=a.xyz*bary.x+b.xyz*bary.y+c.xyz*bary.z;
ls.normal=normalize(cross(b.xyz-a.xyz,c.xyz-a.xyz));ls.direction=normalize(p-x);ls.dist=distance(x,p);
float cosine=dot(ls.normal,-ls.direction);if(cosine<=0.0)return;
OpenPbrResolvedMaterial m;
getMaterial(m,int(c.w),bary.x*d.xy+bary.y*d.zw+bary.z*e.xy,bary.x*e.zw+bary.y*f.xy+bary.z*f.zw,0,vec3(1.0));
ls.emission=m.emission;ls.pdf=pmf*ls.dist*ls.dist/max(b.w*cosine,1e-8);ls.sourceType=1;ls.sourceIndex=index;
}
}
`,Yt=b`
#ifdef NUM_LIGHTS
void fq(
in Light light,
in vec3 shadingPoint,
in vec2 samplePoint,
inout LightSampleRec result
){
vec3 sf=light.position-shadingPoint;
float aj=length(sf);
if(light.radius<=0.0){
if(aj<=1e-6){
result.direction=vec3(0.0,0.0,1.0);
result.normal=vec3(0.0,0.0,-1.0);
result.dist=0.0;
result.pdf=1.0;
result.emission=vec3(0.0);
result.isDelta=true;
return;
}
result.direction=sf/aj;
result.normal=-result.direction;
result.dist=aj;
result.pdf=1.0;
result.emission=light.emission/max(aj*aj,1e-8);
result.isDelta=true;
return;
}
float radius=max(light.radius,1e-6);
result.isDelta=false;
vec3 direction;

if(aj<=radius){
float z=1.0-2.0*samplePoint.x;
float dS=sqrt(max(0.0,1.0-z*z));
float azimuth=TWOPI*samplePoint.y;
direction=vec3(dS*cos(azimuth),dS*sin(azimuth),z);
result.pdf=INV4PI;
}
else{
vec3 axis=sf/aj;
float sa=min(
1.0,
radius*radius/(aj*aj)
);
float CL=sqrt(max(0.0,1.0-sa));

float oV=sa/(1.0+CL);
float qm=samplePoint.x*oV;
float cosine=1.0-qm;
float BD=sqrt(max(0.0,qm*(2.0-qm)));
float azimuth=TWOPI*samplePoint.y;
vec3 tangent;
vec3 bitangent;
sampling_orthonormal_basis(axis,tangent,bitangent);
direction=axis*cosine
+tangent*(BD*cos(azimuth))
+bitangent*(BD*sin(azimuth));
result.pdf=1.0/max(TWOPI*oV,1e-8);
}

float kN=dot(direction,sf);
float aO=kN*kN
-dot(sf,sf)+radius*radius;
float root=sqrt(max(0.0,aO));
float cX=kN-root;
float cO=kN+root;
result.dist=cX>1e-6?cX:cO;
result.direction=direction;
vec3 surfacePoint=shadingPoint+direction*result.dist;
result.normal=normalize(surfacePoint-light.position);
result.emission=light.emission;
}

void bE(
in Light light,
in vec3 surfacePoint,
in vec3 lowerLeft,
inout LightSampleRec result
){
#ifdef NUM_MAPS
if(light.textureIndex>=0){
float width=length(light.u);
float height=length(light.v);
vec3 relative=surfacePoint-lowerLeft;
vec2 uv=vec2(
dot(relative,light.u/width)/width,
dot(relative,light.v/height)/height
);
result.emission*=sampleMap(light.textureIndex,uv).rgb;
}
#endif
}

void lU(
in Light light,
in vec3 shadingPoint,
in vec2 samplePoint,
inout LightSampleRec result
){
vec3 normal=normalize(cross(light.u,light.v));
vec3 lowerLeft=light.position-0.5*(light.u+light.v);
float spread=clamp(light.spread,0.0,1.0);

if(spread<=0.001){
float gX=dot(normal,shadingPoint-light.position);
vec3 surfacePoint=shadingPoint-normal*gX;
vec3 relative=surfacePoint-lowerLeft;
float width=length(light.u);
float height=length(light.v);
vec2 uv=vec2(
dot(relative,light.u/width)/width,
dot(relative,light.v/height)/height
);
if(gX<=0.0||any(lessThan(uv,vec2(0.0)))
||any(greaterThan(uv,vec2(1.0)))){
result.emission=vec3(0.0);
result.pdf=0.0;
return;
}
result.direction=-normal;
result.dist=gX;
result.normal=normal;
result.emission=light.emission;
result.pdf=1.0;
result.isDelta=true;
bE(light,surfacePoint,lowerLeft,result);
return;
}

vec3 surfacePoint=lowerLeft
+light.u*samplePoint.x
+light.v*samplePoint.y;
vec3 offset=surfacePoint-shadingPoint;
float distanceSquared=dot(offset,offset);
result.dist=sqrt(distanceSquared);
result.direction=offset/result.dist;
result.normal=normal;
float aP=dot(-result.direction,normal);
float tj=cos(0.5*PI*spread);
if(aP<=0.0||aP<tj){
result.emission=vec3(0.0);
result.pdf=0.0;
return;
}
result.emission=light.emission;
result.pdf=distanceSquared/max(light.area*aP,1e-8);
bE(light,surfacePoint,lowerLeft,result);
}

void gS(
in Light light,
in vec3 shadingPoint,
inout LightSampleRec result
){
result.direction=normalize(-light.u);
result.normal=-result.direction;
result.emission=light.emission;
result.dist=INF;
result.pdf=1.0;
result.isDelta=true;
}

void lT(in Light light,in vec3 shadingPoint,in vec2 samplePoint,inout LightSampleRec result){
float r=sqrt(samplePoint.x),phi=TWOPI*samplePoint.y;
vec3 surfacePoint=light.position+light.u*(r*cos(phi))+light.v*(r*sin(phi));
vec3 normal=normalize(cross(light.u,light.v));
vec3 offset=surfacePoint-shadingPoint;
float distanceSquared=dot(offset,offset);
result.dist=sqrt(distanceSquared);result.direction=offset/max(result.dist,1e-8);result.normal=normal;
float aP=dot(-result.direction,normal);
if(aP<=0.0){result.emission=vec3(0.0);result.pdf=0.0;return;}
result.emission=light.emission;result.pdf=distanceSquared/max(light.area*aP,1e-8);
}

void iQ(in Light light,in vec3 shadingPoint,in vec2 samplePoint,inout LightSampleRec result){
vec3 axis=normalize(light.u),xX=normalize(light.v),radial1=normalize(cross(axis,xX));
float phi=TWOPI*samplePoint.y;vec3 normal=xX*cos(phi)+radial1*sin(phi);
vec3 surfacePoint=light.position+light.u*(samplePoint.x-.5)+normal*light.radius;
vec3 offset=surfacePoint-shadingPoint;float distanceSquared=dot(offset,offset);
result.dist=sqrt(distanceSquared);result.direction=offset/max(result.dist,1e-8);result.normal=normal;
float aP=dot(-result.direction,normal);
if(aP<=0.0){result.emission=vec3(0.0);result.pdf=0.0;return;}
result.emission=light.emission;result.pdf=distanceSquared/max(light.area*aP,1e-8);
}

void lV(
in Light light,
in vec3 shadingPoint,
in vec2 samplePoint,
inout LightSampleRec result
){
fq(light,shadingPoint,samplePoint,result);
vec3 surfacePoint=shadingPoint+result.direction*result.dist;
result.emission*=evaluateSpotEmissionMultiplier(
light,
normalize(shadingPoint-surfacePoint)
);
}

void sampleAnalyticLight(
in Light light,
in vec3 shadingPoint,
in vec2 samplePoint,
inout LightSampleRec result
){
int bP=int(light.type);
#ifdef HAS_RECT_LIGHTS
if(bP==RECT_LIGHT){
lU(light,shadingPoint,samplePoint,result);
return;
}
#endif
#ifdef HAS_SPHERE_LIGHTS
if(bP==SPHERE_LIGHT){
fq(light,shadingPoint,samplePoint,result);
return;
}
#endif
#ifdef HAS_SPOT_LIGHTS
if(bP==SPOT_LIGHT){
lV(light,shadingPoint,samplePoint,result);
return;
}
#endif
#ifdef HAS_DIRECTIONAL_LIGHTS
if(bP==DIRECTIONAL_LIGHT){
gS(light,shadingPoint,result);
}
#endif
#ifdef HAS_DISK_LIGHTS
if(bP==5){lT(light,shadingPoint,samplePoint,result);return;}
#endif
#ifdef HAS_CYLINDER_LIGHTS
if(bP==6){iQ(light,shadingPoint,samplePoint,result);return;}
#endif
}
#endif

void jE(in vec2 samplePoint,inout LightSampleRec result){
vec2 uv;
result.direction=tg(samplePoint,uv,result.pdf);
result.emission=textureLinear(envMap,uv).rgb;
result.dist=INF;
}

#ifdef HAS_EMISSIVE_LIGHTS
${Cr}
#endif

void sampleLight(
in vec3 shadingPoint,
in vec3 randomSampleValue,
inout LightSampleRec result,
bool zI
){
#ifdef HAS_EMISSIVE_LIGHTS
rA(shadingPoint,randomSampleValue,result);return;
#endif
result.sourceType=0;result.sourceIndex=-1;
result.isDelta=false;
float selector=randomSampleValue.z;
bool mV=false;
#ifdef USE_ENVMAP
mV=selector<envLightSelectionPmf;
if(mV){
jE(randomSampleValue.xy,result);
result.pdf*=envLightSelectionPmf;
}
#endif

#ifdef NUM_LIGHTS
if(!mV){
int kG=NUM_LIGHTS-1;
for(int index=0;index<NUM_LIGHTS;index++){
if(selector<fetchLight(index).selectionCdf){
kG=index;
break;
}
}
result.sourceType=2;result.sourceIndex=kG;
Light wf=fetchLight(kG);
sampleAnalyticLight(
wf,
shadingPoint,
randomSampleValue.xy,
result
);
result.pdf*=wf.selectionPmf;
}
#endif
}
`,Lr=b`
#if defined(HAS_TRANSMISSION) || defined(HAS_ALPHA)
if(!si.isTransparency&&BOUNCES<16&&depth*2>BOUNCES){
path.abort=true;
return;
}
#endif
`,Br=b`
for(int Gy=0;Gy<BOUNCES;Gy++){{
if(path.abort){
return vec4(path.li,path.alpha);
}
bounce(path,depth,si,mat,outAux,false);
}}
`,Nr=b`
bool isOpaque=!si.isTransparency;
int activeBounceLimit=min(BOUNCES,bounceLimit);
for(int idx=0;idx<min(BOUNCES* ${kt}, ${Le});idx++){
if(path.abort){
return vec4(path.li,path.alpha);
}
bounce(path,depth,si,mat,outAux,isOpaque&&depth>activeBounceLimit);
}
`;function Je(...o){const e=o[0]?.channelIndependentLight??!1,t=o[0]?.shareSpectralPrefix??!1,a={path:["Path","path"],si:["SurfaceInteraction","si"],mat:["OpenPbrResolvedMaterial","mat"],aux:["RayTraceAuxiliary","outAux"],depth:["int","depth"],event:["int","idx"],ignored:["bool","sampleIgnored"],opaque:["bool","isOpaque"],...Rr},r=Pa()?.fragment(typeof o[0]=="object"?[]:o)?.fragments,l=jt(r),c=Vt(r),s=Jt(r,e),m=Ft();return new N({name:"rayTraceFrag",outputs:["color","albedo","normal","moments"],defines:{BOUNCES:2},uniforms:{emissiveLightData:n.uniform("sampler2D"),emissiveLightColumns:n.uniform("int"),emissiveChoiceOffset:n.uniform("int"),emissiveChoiceCount:n.uniform("int"),emissivePmfOffset:n.uniform("int"),emissiveWeightTotal:n.uniform("float",0),cameraApertureRadius:n.uniform("float",0),cameraFocusDistance:n.uniform("float",10),viewProjectionInv:n.uniform("mat4"),projectionInv:n.uniform("mat4"),viewInv:n.uniform("mat4"),transmissiveOutputAlphaMin:n.uniform("float"),reflectedMetalGuides:n.uniform("bool",!1),openPbrEnergyLut:n.uniform("sampler2D"),viewportSize:n.uniform("vec2"),spectralChannel:n.uniform("int",0),bevelEnabled:n.uniform("bool",!0),dispersionWavelengths:n.uniform("int",3),bounceLimit:n.uniform("int",8)},includes:[c,l,te,ae,Ne],main:b`
${De}

${Ue}
${ae.main}

${Zt}

${c.main}

${ze}

${l.main}
${te.main}
${Ne.main}

${at}
${Sa}
${Gt}

float us;
float pathWavelength;
int ur;
int pathChannel;

${Yt}
${""}${s}

${it}
struct RayTraceAuxiliary{

vec3 albedo;
vec3 normal;
bool isBlank;

bool isShadowCatcher;

vec3 guideTint;
float guideRemain;
vec3 guideBlendAlbedo;
vec3 guideBlendNormal;
vec3 guideOwnNormal;
};

void eq(inout RayTraceAuxiliary aux){
aux.guideTint=vec3(1.0);
aux.guideRemain=1.0;
aux.guideBlendAlbedo=vec3(0.0);
aux.guideBlendNormal=vec3(0.0);
aux.guideOwnNormal=vec3(0.0);
}

vec3 cM(SurfaceInteraction si){
return dot(si.normal,si.position-vec3(viewInv[3]))>0.0?-si.normal:si.normal;
}

void cY(inout SurfaceInteraction si,OpenPbrResolvedMaterial mat,inout RayTraceAuxiliary aux){
bool glass=mat.transmissionWeight> ${pt};
aux.albedo=glass?vec3(1.0):mat.baseColor;
aux.normal=cM(si);

si.albedoSampled=glass;
}

void ey(inout SurfaceInteraction si,inout RayTraceAuxiliary aux){
if(aux.guideRemain<1.0){
aux.albedo=aux.guideBlendAlbedo+aux.guideRemain*aux.guideTint;
vec3 n=aux.guideBlendNormal+aux.guideRemain*cM(si);
aux.normal=dot(n,n)>1e-8?normalize(n):aux.guideOwnNormal;
}
si.albedoSampled=true;
}

float kn(float roughness){
return 1.0-smoothstep(${ht[0]}, ${ht[1]},roughness);
}

float jW(float roughness,float metalness){
if(!(metalness> ${Ea}))return 0.0;
if(!reflectedMetalGuides)return roughness<= ${Aa} ?1.0:0.0;
return kn(roughness);
}

${t?Mr+Ir("spSurface",a):""}void ${t?"shadeSurfaceVertex":"bounce"}(inout Path path,inout int depth,inout SurfaceInteraction si,inout OpenPbrResolvedMaterial mat,inout RayTraceAuxiliary outAux${t?", out bool sampleIgnored":""},bool exhausted){${t?`
  sampleIgnored = false;`:""}
samplingBounce=uint(max(depth,0));

${m?Lr:""}

${t?"":"bool "}sampleIgnored=si.hit&&bI(mat.materialType,path.fromEye)&&mat.alpha<1.0&&cC(3u)>=mat.alpha;
if((exhausted||path.hitLight)&&!sampleIgnored){
path.abort=true;
return;
}

bool isShadowCatcher=mat.materialType==SHADOW_CATCHER;
if(isShadowCatcher){
if(path.fromEye){

outAux.albedo=vec3(1.0);
outAux.normal=dot(si.normal,path.ray.d)>0.0?-si.normal:si.normal;
si.hit=false;
outAux.isShadowCatcher=true;
}
else if(!sampleIgnored){

#ifdef USE_ENVMAP
if(path.isNextRefraction){

vec4 bg=cH(path.ray.o,path.ray.d);
bg.rgb=sampling_spectral_rgb_filter(bg.rgb,pathChannel);
float df=path.scatteringIsDelta?1.0
:aC(path.scatteringPdf,
envMapPdf(dm(path.ray.d))*envLightSelectionPmf);
path.li+=df*path.beta*bg.rgb*bg.a;
path.alpha=max(path.alpha,bg.a);
}
else{
vec2 CP=dm(path.ray.d);
vec3 emission=textureLinear(envMap,CP).rgb;
emission=sampling_spectral_rgb_filter(emission,pathChannel);
path.li+=path.beta*emission*
aC(
path.scatteringPdf,
envMapPdf(CP)*envLightSelectionPmf
);
}
#else
vec4 bg=cH(path.ray.o,path.ray.d);
bg.rgb=sampling_spectral_rgb_filter(bg.rgb,pathChannel);
path.li+=path.beta*bg.rgb*bg.a;
#endif
path.abort=true;
return;
}
}

if(!si.hit){
if(!si.albedoSampled)ey(si,outAux);

vec4 bg=cH(path.ray.o,path.ray.d);

bg.rgb=sampling_spectral_rgb_filter(bg.rgb,pathChannel);
if(path.fromEye){
path.li=bg.rgb*bg.a;
path.alpha=bg.a;

outAux.isBlank=bg.a<0.01;
}
else{
Ray cam=dr(v_Texcoord+zl());
bool towardsCam=dot(cam.d,path.ray.d)>0.0;
if(transmissiveOutputAlphaMin<1.0){
if(towardsCam){
path.alpha=max(path.alpha,bg.a);
}else{
path.alpha=1.0;
}
}
#if !defined(USE_ENVMAP)

if(towardsCam){
path.li+=path.beta*aC(path.scatteringPdf,1.0)*bg.rgb;
}
#endif
}
path.abort=true;
return;
}

if((mat.materialType==STANDARD||mat.materialType==UNLIT)){
if(transmissiveOutputAlphaMin<1.0){

float alpha=max(1.0-mat.transmissionWeight,1.0-pow(1.0-transmissiveOutputAlphaMin,float(depth)));
path.alpha=max(alpha,path.alpha);
}
if(mat.alpha<1.0){
path.alpha=max(path.alpha,mat.alpha);
}
if(!sampleIgnored){
lv(si,mat,path);
}
}
if(sampleIgnored){
ck(path.ray,si);
}

if(!si.albedoSampled&&!sampleIgnored){
if((mat.materialType==STANDARD||mat.materialType==UNLIT)&&!(mat.transmissionWeight> ${pt})){

vec3 nB=cM(si);
float w=jW(mat.specularRoughness,mat.baseMetalness);
if(w<=0.0&&outAux.guideRemain>=1.0){
outAux.albedo=outAux.guideTint*mat.baseColor;
outAux.normal=nB;
si.albedoSampled=true;
}else{
if(w<1.0){
if(outAux.guideRemain>=1.0)outAux.guideOwnNormal=nB;
float share=outAux.guideRemain*(1.0-w);
outAux.guideBlendAlbedo+=share*outAux.guideTint*mat.baseColor;
outAux.guideBlendNormal+=share*nB;
outAux.guideRemain*=w;
}
if(w>0.0){

if(reflectedMetalGuides)outAux.guideTint*=mat.specularWeight*mat.baseWeight*mat.baseColor;
}else{
vec3 n=outAux.guideBlendNormal;
outAux.albedo=outAux.guideBlendAlbedo;
outAux.normal=dot(n,n)>1e-8?normalize(n):outAux.guideOwnNormal;
si.albedoSampled=true;
}
}
}
if(depth> ${Ta-1}){
si.albedoSampled=true;
}
}

#ifdef USE_RR
int BC=path.scatteringMediumEntered?RR_MAX:2;
if(depth>=BC&&!sampleIgnored){

float sT=max(max(path.beta.x,path.beta.y),path.beta.z);
float q=max(0.0,1.0-sT);
if(sample1D(bf(RUSSIAN_ROULETTE))<q){

if(!si.albedoSampled)ey(si,outAux);
path.alpha=1.0;
path.abort=true;
}
else{
path.beta/=1.0-q;
}
}
#endif

if(path.abort){
return;
}

${t?`  return;
}
void tU(inout Path path,inout int depth,inout SurfaceInteraction si,inout OpenPbrResolvedMaterial mat,bool sampleIgnored){
`:""}  
${t?"":`  intersectScene(path.ray,si,true,false);
getMaterial(mat,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
si.isTransparency=mat.transmissionWeight>0.001||mat.subsurfaceWeight>0.001||mat.alpha<0.999;
`}

if(dispersionWavelengths==1&&si.hit&&mat.transmissionWeight>0.001&&mat.transmissionDispersionScale>0.001){
pathWavelength=us;
pathChannel=ur;
}
if(mat.transmissionWeight>0.001&&pathWavelength>0.0){
mat.specularIor=sampling_cauchy_ior(
pathWavelength,
mat.specularIor,
mat.transmissionDispersionScale,
mat.dispersionAbbeNumber
);
}

if(sampleIgnored&&path.fromEye){
return;
}

#ifdef NUM_LIGHTS

Ray emitter=path.ray;
LightSampleRec lightSample;
for(int i=0;i<NUM_LIGHTS;i++){
Light light=fetchLight(i);
float d=qg(emitter,light,lightSample);
bool occluded=si.hit&&d>si.rayT;
if(d!=INF&&d>emitter.tMin&&!occluded){
lightSample.pdf*=light.selectionPmf;
float misWeight=aC(path.scatteringPdf,lightSample.pdf);
lightSample.emission=sampling_spectral_rgb_filter(lightSample.emission,pathChannel);
${""}path.li+=misWeight*path.beta*lightSample.emission;${""}

path.alpha=1.0;
path.hitLight=true;
}
}
#endif

#ifdef USE_ENVMAP
if(!si.hit){
if(path.isNextRefraction){

vec4 bg=cH(path.ray.o,path.ray.d);
bg.rgb=sampling_spectral_rgb_filter(bg.rgb,pathChannel);
float df=path.scatteringIsDelta?1.0
:aC(path.scatteringPdf,
envMapPdf(dm(path.ray.d))*envLightSelectionPmf);
path.li+=df*path.beta*bg.rgb*bg.a;
path.alpha=max(path.alpha,bg.a);
path.abort=true;
return;
}
vec2 uv=dm(path.ray.d);
vec3 emission=textureLinear(envMap,uv).rgb;
float misWeight=aC(
path.scatteringPdf,
envMapPdf(uv)*envLightSelectionPmf
);
emission=sampling_spectral_rgb_filter(emission,pathChannel);
path.li+=path.beta*emission*misWeight;

#if !defined(USE_BACKGROUND)
path.alpha=1.0;
#endif
path.abort=true;
return;
}
#endif

if(!sampleIgnored)depth++;
}

vec2 mR(float radius,float xi){
float x=0.25;
for(int iteration=0;iteration<10;iteration++){
float x2=x*x;
float x3=x2*x;
float nt=1.0-x;
float value=10.0*x2-20.0*x3+15.0*x2*x2-
4.0*x2*x3-xi;
float pP=20.0*x*nt*nt*nt;
if(abs(value)<1e-6||pP==0.0)break;
x=clamp(x-value/pP,0.0,1.0);
}
float kU=x*radius;
return vec2(
kU,
sqrt(max(radius*radius-kU*kU,0.0))
);
}

float bevelCubicPdf(float radius,float hr){
if(hr>=radius)return 0.0;
float falloff=radius-hr;
return falloff*falloff*falloff;
}

vec3 lN(SurfaceInteraction source,float radius){
vec3 geometricNormal=source.faceNormal;
if(dot(geometricNormal,source.vertexNormal)<0.0)geometricNormal=-geometricNormal;
vec3 tangent;
vec3 bitangent;
sampling_orthonormal_basis(geometricNormal,tangent,bitangent);
vec3 normalSum=vec3(0.0);

for(int jF=0;jF<BEVEL_SAMPLES;jF++){
vec2 ue=sample2D(CAMERA_BEVEL_BASE+uint(jF));
float cK=ue.x;
float tc=ue.y;
vec3 dG=geometricNormal;
vec3 gz=tangent;
vec3 eK=bitangent;
float gV=0.5;
float jz=0.25;
float hy=0.25;
if(cK<0.5){
cK*=2.0;
}
else if(cK<0.75){
vec3 qA=dG;
dG=gz;
gz=qA;
gV=0.25;
jz=0.5;
cK=(cK-0.5)*4.0;
}
else{
vec3 qA=dG;
dG=eK;
eK=qA;
gV=0.25;
hy=0.5;
cK=(cK-0.75)*4.0;
}

vec2 hP=mR(radius,tc);
float phi=TWOPI*cK;
vec3 wv=hP.x*
(cos(phi)*gz+sin(phi)*eK);
Ray ray;
initRay(
ray,
source.position+dG*hP.y+wv,
-dG
);
SurfaceInteraction hit;
intersectSceneBevel(
ray,
hit,
source.instanceIndex,
max(2.0*hP.y,EPS)
);
if(!hit.hit)continue;

float nD=gV*abs(dot(dG,hit.faceNormal));
float qp=jz*abs(dot(gz,hit.faceNormal));
float mj=hy*abs(dot(eK,hit.faceNormal));
float weight=nD/max(
nD*nD+qp*qp+
mj*mj,
1e-8
);
weight*=bevelCubicPdf(radius,distance(hit.position,source.position))/
max(bevelCubicPdf(radius,hP.x),1e-8);
normalSum+=weight*hit.vertexNormal;
}

if(dot(normalSum,normalSum)<=1e-12)return source.normal;
vec3 lB=normalize(normalSum);
vec3 result=source.normal+lB-source.vertexNormal;
return dot(result,result)>1e-12?normalize(result):source.normal;
}

vec4 cW(SurfaceInteraction si,Ray ray,OpenPbrResolvedMaterial mat,inout RayTraceAuxiliary outAux){
Path path;path.scatteringMediumEntered=false;
path.ray=ray;
path.li=vec3(0);
path.alpha=transmissiveOutputAlphaMin<1.0?0.0:1.0;
path.beta=vec3(1.0);
path.fromEye=true;${""}
path.scatteringPdf=0.0;
path.scatteringIsDelta=false;
path.isNextRefraction=false;
path.hitLight=false;
path.abort=false;
int depth=0;
${t?`  int spSlot=uX++;
if(ch&&spChannel>1&&fI[spSlot].ready)return yg(spSlot,outAux);
bool isOpaque=!si.isTransparency;
bool sampleIgnored=false,spResume=false;
int spEvent=0;
if(ch&&spChannel>1&&il==spSlot){
int idx=0;
${wr("spSurface",a)}
spEvent=idx;spResume=true;uY(path);
}
int activeBounceLimit=min(BOUNCES,bounceLimit);
for(int idx= ${m?"0":"spEvent"};idx< ${m?"BOUNCES":`min(BOUNCES* ${kt}, ${Le})`};idx++){
${m?"    if (idx < spEvent) continue;":""}
if(path.abort)break;
if(!spResume){
shadeSurfaceVertex(path,depth,si,mat,outAux,sampleIgnored, ${m?"false":"isOpaque && depth > activeBounceLimit"});
if(!path.abort){
intersectScene(path.ray,si,true,false);
getMaterial(mat,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
si.isTransparency=mat.transmissionWeight>0.001||mat.subsurfaceWeight>0.001||mat.alpha<0.999;
}
}
spResume=false;
if(!path.abort){
if(ch&&mat.transmissionWeight>0.001&&hI(mat)){
${Or("spSurface",a)}
il=spSlot;uY(path);
}
tU(path,depth,si,mat,sampleIgnored);
}
}
return spFinish(spSlot,vec4(path.li,path.alpha),outAux);`:`${m?Br:Nr}
return vec4(path.li,path.alpha);`}
}

vec4 jU(SurfaceInteraction si,Ray ray,OpenPbrResolvedMaterial mat,inout RayTraceAuxiliary outAux){
float coverage=clamp(mat.alpha,0.0,1.0);
if(!si.hit||!bI(mat.materialType,true)||coverage>=1.0){
return cW(si,ray,mat,outAux);
}

Ray BU=ray;
ck(BU,si);
SurfaceInteraction rc=si;
rc.albedoSampled=false;
intersectScene(BU,rc,false,false);
OpenPbrResolvedMaterial xm;
getMaterial(xm,rc.materialIndex,rc.uv,rc.uv1,rc.instanceIndex,rc.vertexColor);
RayTraceAuxiliary backAux=outAux;
if(rc.hit&&(xm.materialType==STANDARD||xm.materialType==UNLIT)){
cY(rc,xm,backAux);
eq(backAux);
}
vec4 back=cW(rc,BU,xm,backAux);
if(coverage<=0.0){
outAux=backAux;
return back;
}

SurfaceInteraction Gn=si;
OpenPbrResolvedMaterial CR=mat;
CR.alpha=1.0;
RayTraceAuxiliary xI=outAux;
vec4 front=cW(Gn,ray,CR,xI);
outAux.albedo=mix(backAux.albedo,xI.albedo,coverage);
vec3 bC=mix(backAux.normal,xI.normal,coverage);
outAux.normal=dot(bC,bC)>1e-12
?normalize(bC)
:vec3(0.0);
outAux.isBlank=backAux.isBlank&&xI.isBlank;
return mix(back,front,coverage);
}

vec4 integrator(Ray ray,out RayTraceAuxiliary outAux){

SurfaceInteraction si;
si.triangleIndex=-1;
si.instanceIndex=-1;
OpenPbrResolvedMaterial mat;

si.albedoSampled=false;
#ifdef HAS_MEDIUM
si.mediumType=0;
si.mediumExtinction=vec3(0.0);
si.mediumScattering=vec3(0.0);
si.mediumAnisotropy=0.0;
#endif

${t?`  if (spChannel == 1) {
`:""}  intersectScene(ray,si,false,true);
getMaterial(mat,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
si.isTransparency=mat.transmissionWeight>0.001||mat.subsurfaceWeight>0.001||mat.alpha<0.999;

#ifdef HAS_BEVEL
if(bevelEnabled&&mat.bevel>0.0){
si.normal=lN(si,mat.bevel);
}
#endif

eq(outAux);
if(si.hit&&(mat.materialType==STANDARD||mat.materialType==UNLIT)){
cY(si,mat,outAux);
}

${t?`    nH=tw(si,mat,outAux,s0,hashedCounter,samplingBounce);
}else{
si=nH.si;mat=nH.mat;outAux=nH.aux;
s0=nH.rng;hashedCounter=nH.counter;samplingBounce=nH.bounce;
}
ch= !(mat.transmissionDispersionScale > 0.001 && mat.specularIor != 1.0);
pathChannel=ch?0:spChannel;
uX=0;
`:""}  if(mat.transmissionDispersionScale>0.001){
mat.specularIor=sampling_cauchy_ior(
pathWavelength,
mat.specularIor,
mat.transmissionDispersionScale,
mat.dispersionAbbeNumber
);
}
return jU(si,ray,mat,outAux);
}

void ${t?"traceSpectralWavelength":"main"}(${t?"int channel":""}){

${""}  wJ();
ga(v_Texcoord*viewportSize,int(uint(sampleCount)^cw(uint(sequenceSeed))));

${t?`  spChannel = channel;
`:""}  pathWavelength=0.0;
pathChannel=0;
if(spectralChannel>0){
float wavelengthSample=sample1D(CAMERA_WAVELENGTH);
if(dispersionWavelengths==1){
ur=min(int(wavelengthSample*3.0),2)+1;
us=cm(ur-1,fract(wavelengthSample*3.0));
}else{
pathChannel= ${t?"spChannel":"spectralChannel"};
pathWavelength=cm(${t?"spChannel":"spectralChannel"} -1,wavelengthSample);
}
}

Ray cam=rW();

RayTraceAuxiliary outAux;
outAux.albedo=vec3(0.0);
outAux.normal=vec3(0.0);
outAux.isBlank=false;
outAux.isShadowCatcher=false;

vec4 liAndAlpha=integrator(cam,outAux);

#ifdef CLAMPING
float clamping=float(CLAMPING);
liAndAlpha.rgb=clamp(liAndAlpha.rgb,-clamping,clamping);
#endif

if(pathWavelength>0.0){

liAndAlpha.rgb*=3.0;
if(dispersionWavelengths!=1){

liAndAlpha.a/=3.0;
}
}
if(!(liAndAlpha.x<INF&&liAndAlpha.x>-EPS)){
liAndAlpha=vec4(0,0,0,1);
}

out_color= ${"liAndAlpha"};
out_albedo=vec4(outAux.albedo,outAux.isBlank?0.0:1.0);
out_normal=vec4(outAux.normal,1.0);

float kX=dot(liAndAlpha.rgb,vec3(0.2126,0.7152,0.0722));
out_moments=outAux.isShadowCatcher
?vec4(0.0)
:vec4(kX,kX*kX,1.0,0.0);

}${t?`
void main(){
fI[0].ready=false;fI[1].ready=false;
vec4 color=vec4(0.0),albedo=vec4(0.0),normal=vec4(0.0),moments=vec4(0.0);

for(int channel=1;channel<=dispersionWavelengths;channel++){
traceSpectralWavelength(channel);
color+=out_color;albedo+=out_albedo;normal+=out_normal;moments+=out_moments;
}
out_color=color;out_albedo=albedo;out_normal=normal;out_moments=moments;
}
`:""}`})}const Dr=b`
const uint SHADOW_CATCHER_LIGHT_SAMPLES=4u;

uint mO(uint candidate,uint slot){
return candidate==0u?bf(slot):bf(9u+(candidate-1u)*3u+slot);
}

vec2 sampleShadowCatcher(SurfaceInteraction si,int bounce,inout Path path){
vec3 vw=-path.ray.d;
vec2 counts=vec2(0.0);

#if defined(NUM_LIGHTS) || defined(USE_ENVMAP)
for(uint candidate=0u;candidate<SHADOW_CATCHER_LIGHT_SAMPLES;candidate++){
LightSampleRec lightSample;
vec3 qh=vec3(
sample2D(mO(candidate,LIGHT_POSITION)),
sample1D(mO(candidate,LIGHT_SELECT))
);
sampleLight(si.position,qh,lightSample,false);

vec3 lightDir=lightSample.direction;
float cosThetaL=dot(si.normal,lightDir);
float uM=dot(si.normal,vw)*cosThetaL;
if(lightSample.pdf>0.0&&uM>=0.0){
if(dot(lightSample.emission,luminance)*abs(cosThetaL)>0.0){
Ray ray;
vec3 origin=offsetSurfaceRay(si.position,si.faceNormal,lightDir,path.ray.o);
float distance=lightSample.dist-dot(origin-si.position,lightDir);
initRay(ray,origin,lightDir);
bool occluded=intersectSceneShadow(ray,distance,si.triangleIndex,si.instanceIndex);
counts+=vec2(occluded?1.0:0.0,1.0);
}
}
}
#endif
path.fromEye=false;
return counts;
}
`,Dt=new N({name:"shadowCatcher",outputs:["shadowCatcher","catcherBackground","catcherMoments"],defines:{BOUNCES:2},uniforms:{dispersionWavelengths:n.uniform("int",3),spectralChannel:n.uniform("int",0),viewportSize:n.uniform("vec2"),viewProjectionInv:n.uniform("mat4"),projectionInv:n.uniform("mat4"),viewInv:n.uniform("mat4"),cameraApertureRadius:n.uniform("float",0),cameraFocusDistance:n.uniform("float",10)},includes:[fe,de,te,ae,Ne],main:b`
${De}
${Ue}
${ae.main}

${Zt}

${fe.main}
${ze}

${de.main}
${te.main}
${Ne.main}

${at}
${Yt}
${Dr}
${it}

vec4 integrator(inout Ray ray,out vec4 background,out vec2 shadowCounts){
background=vec4(0.0);
shadowCounts=vec2(0.0);
Path path;path.scatteringMediumEntered=false;
path.ray=ray;
path.li=vec3(0);
path.alpha=1.0;
path.beta=vec3(1.0);
path.fromEye=true;
path.scatteringPdf=0.0;
path.hitLight=false;
path.abort=false;

SurfaceInteraction si;
si.triangleIndex=-1;
si.instanceIndex=-1;

intersectScene(path.ray,si,false,true);
if(!si.hit){

return vec4(0.0,0.0,0.0,1.0);
}

OpenPbrResolvedMaterial mat;
getMaterial(mat,si.materialIndex,si.uv,si.uv1,si.instanceIndex,si.vertexColor);
if(mat.materialType!=SHADOW_CATCHER){

return vec4(0.0,0.0,0.0,1.0);
}

vec4 bg=cH(ray.o,ray.d);
background=vec4(bg.rgb*bg.a,bg.a);
if(!path.abort){
shadowCounts=sampleShadowCatcher(si,0,path);
}
return vec4(1.0,bg.a,bg.a>=0.01?1.0:0.0,0.0);
}

void main(){
wJ();
ga(v_Texcoord*viewportSize,int(uint(sampleCount)^cw(uint(sequenceSeed))));

if(spectralChannel>0){sample1D(CAMERA_WAVELENGTH);}
Ray cam=rW();
vec4 background;
vec2 shadowCounts;
vec4 liAndAlpha=integrator(cam,background,shadowCounts);

if(!(liAndAlpha.x<INF&&liAndAlpha.x>-EPS)){
liAndAlpha=vec4(0.0);
shadowCounts=vec2(0.0);
}

out_shadowCatcher=vec4(liAndAlpha.rgb,shadowCounts.x);
out_catcherBackground=background;

float visibility=1.0-(shadowCounts.y>0.0?shadowCounts.x/shadowCounts.y:0.0);
float kX=visibility*(background.a>=0.01
?dot(background.rgb/background.a,vec3(0.2126,0.7152,0.0722))
:1.0);
out_catcherMoments=liAndAlpha.r>0.0
?vec4(kX,kX*kX,1.0,shadowCounts.y)
:vec4(0.0);

}`});function zr(o){const e=[],t=new Map,a=[];Ba();for(const r of o){const l=Ma(r.transform);for(let c=0;c<Ra(r);c++){let s=r.geometry;s=Ur(s,Ia(r,c,new Float64Array(16),l)),s.normal?ge(s.normal.array,3,0,void 0,Ht,void 0):Oa(s);const m=r.materials.map(u=>{const f=wa(u);let p=t.get(f);return p===void 0&&(p=t.size,t.set(f,p),a.push(u)),p});e.push({geometry:s,materialIndex:m})}}return{geometry:Ca(e.map(({geometry:r})=>r),e.map(({materialIndex:r})=>r),new Map,!0),materials:a}}function Ur(o,e){const{position:t,normal:a,uv:i,uv1:r,color:l,tangent:c,materialIndex:s,indices:m}={position:o.position.array,normal:o.normal.array,uv:o.uv&&o.uv.array,uv1:o.uv1&&o.uv1.array,color:o.color&&o.color.array,tangent:o.tangent&&o.tangent.array,materialIndex:o.materialIndex&&o.materialIndex.array,indices:o.indexArray},u=new La({position:new ee(new Float32Array(t),o.position.itemSize),normal:new ee(new Float32Array(a),o.normal.itemSize),uv:i&&new ee(i,o.uv.itemSize),uv1:r&&new ee(r,o.uv1.itemSize),color:l&&new ee(l,o.color.itemSize),tangent:c&&new ee(new Float32Array(c),o.tangent.itemSize),materialIndex:s&&new ee(s,o.materialIndex.itemSize),indices:m&&new ee(m,o.indices.itemSize)});let f=sr(Nt(),e);return f==null&&(f=Nt()),ge(u.position.array,3,0,void 0,Na,e),u.normal&&(ge(u.normal.array,3,0,void 0,vt,f),ge(u.normal.array,3,0,void 0,Ht)),u.tangent&&ge(u.tangent.array,3,0,void 0,vt,f),u}function zt(o){let e=2;const t=l=>l?e++:-1,a=t(o.tangent),i=t(o.color),r=t(o.uv1);return{stride:e,tangent:a,color:i,uv1:r}}function Fr(o){return{VERTEX_ATTRIBUTE_STRIDE:o.stride,VERTEX_TANGENT_SLOT:o.tangent,VERTEX_COLOR_SLOT:o.color,USE_UV1:o.uv1>=0,VERTEX_UV1_SLOT:o.uv1}}function oe(o,e,t,a,i,r=0){if(!a)return;const l=a.array,c=a.itemSize;for(let s=0;s<t.length&&r+s<c;s++)o[e*4+t[s]]=l[i*c+r+s]}function Ye(o,e,t,a=0,i=o.vertexCount-a){t.fill(0,a*e.stride*4,(a+i)*e.stride*4);for(let r=a;r<a+i;r++){const l=r*e.stride;oe(t,l,[0,1,2],o.normal,r),oe(t,l,[3],o.materialIndex,r),oe(t,l+1,[0,1],o.uv,r),oe(t,l+1,[2,3],o.materialIndex,r,1),e.tangent>=0&&oe(t,l+e.tangent,[0,1,2,3],o.tangent,r),e.color>=0&&oe(t,l+e.color,[0,1,2],o.color,r),e.uv1>=0&&oe(t,l+e.uv1,[0,1],o.uv1,r)}return t}const Ce=.25;function kr(o,e,t,a,i,r){const l=nr(e,t,a,i,r);o.source={data:l,width:l.length/4,height:1}}class Hr{_aovPrimitiveCache=new Da;_renderer;_meshes=[];_emissiveActive=!1;_directLightLegacy;_emissiveCache=new za;_emissiveTex=new M(F);_sceneEnvironment=new Ua;_rectLightTextures=new Fa;_analyticLights=[];_analyticLightSelectionPmfs=new Float32Array(0);_analyticLightSelectionCdfs=new Float32Array(0);_envLightSelectionPmf=0;_materialData;_maxTextureArrayBytes=gt;_preparedMeshData;_membershipCache=new ka;_pendingMembershipData;_graphMaterials=0;_materialChanges=new Ha;_pendingMaterialUpdate;_pendingGeometryUpdates=new Set;_needsUpdateMeshData=!0;_appendOnly=!1;_needsUpdateMeshMembership=!1;_needsRefitTLAS=!1;_dirtyTransformMeshes=new Set;_dirtyColorMeshes=new Set;_tlas;_bvhData;_instancesOffset=0;_blasBase=0;_instanceCapacity=0;_blasCapacity=0;_uploadedBlases=[];_vertexAttributeData;_vertexAttributeLayout;_meshSnapshot=[];_snapshotByMesh=new WeakMap;_needsUpdateAnalyticLightsBuffer=!0;_debugBvhData;_lightTex=new M(F);_iesProfileTex=new M(F);_iesProfileColumns=1;_iesProfileTexelOffsets=new Int32Array(0);_openPbrEnergyLut=new M({...F,source:{data:Va(),width:Ga,height:Wa}});_envMap=new M(We);_envMapDistribution=new M(We);_envImageSource;_skySource=new Tr;_backgroundTex=new M(We);_hasEnvMap=!1;_hasBackground=!1;_groundedBackgroundParams=new Float32Array([0,0,0,0]);_groundedBackgroundCenter=new Float32Array([0,0]);_backgroundMapTransform=_t();_backgroundMapRotation=new Float32Array([1,0,0,0,1,0,0,0,1]);_bounces=2;_bevelSamples=ja;_clamping;_samplingCode=-1;_sequenceSeed=0;_zLogSPP=0;_positionBufferTex=new M(F);_vertexAttributeTex=new M(F);_bvhBufferTex=new M(F);_hasTransmission=!1;_hasAlpha=!1;_invalid=!1;_transmissiveAlphaMin=1;_reflectedMetalGuides=!1;_mainPass;_shadowCatcherPass;_viewProjInv=Ge();_projectionInv=Ge();_apertureRadius=0;_focusDistance=10;_aovPass;_aovCenter;_aovPrimary=!1;_tracePasses;_depthPass;_depthAbort=new AbortController;_depthAspect=1;_raster;_hasShadowCatcher=!1;_spectral=!1;_shareSpectralPrefix=!0;_independentSpectralPaths=!1;constructor(e){this._renderer=e;const t={type:R.FLOAT,minFilter:R.LINEAR,magFilter:R.LINEAR,wrapS:R.CLAMP_TO_EDGE,wrapT:R.CLAMP_TO_EDGE},a=Je();a.parallelCompile=!0,Dt.parallelCompile=!0,this._mainPass=new L("rayTrace",e,{shader:a,outputs:["color","albedo","normal","moments"],outputParams:{color:t,albedo:t,normal:t,moments:t}}),this._shadowCatcherPass=new L("shadowCatcher",e,{shader:Dt,outputs:["shadowCatcher","catcherBackground","catcherMoments"],outputParams:{shadowCatcher:t,catcherBackground:t,catcherMoments:t}}),this._depthPass=new L("Depth query",e,{shader:Pr,outputs:["depth"],outputParams:{depth:F}}),this._aovPass=new L("AOV accumulation",e,{shader:Xe(!1),outputs:["geometry","position","diffuse","specular"],outputParams:Object.fromEntries(["geometry","position","diffuse","specular"].map(i=>[i,F]))}),this._aovCenter=new L("AOV center",e,{shader:Xe(!0),outputs:["id","motion"],outputParams:{id:{...F,type:5125},motion:F,normalDepth:F,centerPosition:F}}),this._tracePasses=[this._aovPass,this._aovCenter,this._mainPass,this._shadowCatcherPass,this._depthPass],this._tracePasses.forEach(i=>{i.setDefines({OES_texture_float_linear:!!e.gl.getExtension("OES_texture_float_linear")})}),this._mainPass.setUniform("openPbrEnergyLut",this._openPbrEnergyLut),this._aovPass.setUniform("openPbrEnergyLut",this._openPbrEnergyLut)}preparePrograms(){if(!this.prepare())return!1;const e=this._mainPass.isProgramReady(),t=!this._hasShadowCatcher||this._shadowCatcherPass.isProgramReady();return e&&t}createPass(e,t,a=!1){if(!this.prepare())return;const i=this._raster,r=i?Math.max(t.x,i.x):t.x,l=i?Math.max(t.y,i.y):t.y,c=i?Math.min(t.x+t.width,i.x+i.width)-r:t.width,s=i?Math.min(t.y+t.height,i.y+i.height)-l:t.height;if(!e&&(c<=0||s<=0))return;const m={clear:e,blend:!e,scissor:{x:r,y:l,width:Math.max(0,c),height:Math.max(0,s)}};this._mainPass.createPass({},void 0,m),this._hasShadowCatcher&&!a&&this._shadowCatcherPass.createPass({},void 0,m)}getOutput(e){return e==="shadowCatcher"||e==="catcherBackground"||e==="catcherMoments"?this._shadowCatcherPass.getOutput(e):this._mainPass.getOutput(e)}setBounce(e){const t=Ot(e,Le),a=this._bounces!==t;return this._bounces=t,a}setClamping(e){const t=this._clamping!==e;return this._clamping=e,t}setBevelSamples(e){const t=ki(e),a=this._bevelSamples!==t;return a&&(this._bevelSamples=t),a}_setEnvMap(e){!qa(e,this._envImageSource)&&e&&(this._envMap.source=e,this._envMapDistribution.source=$a(e)),this._envImageSource=e,this._tracePasses.forEach(t=>{t.setUniform("envMap",e?this._envMap:null),t.setUniform("envMapDistribution",e?this._envMapDistribution:null),t.setUniform("envLightSelectionPmf",this._envLightSelectionPmf),t.setDefines({USE_ENVMAP:!!e})}),this._hasEnvMap=!!e}setBackground(e){this._backgroundMapTransform.set(_t(e));const t=Xa(e);this._backgroundMapRotation.set([t[0],t[1],t[2],t[4],t[5],t[6],t[8],t[9],t[10]]);const a=e?this._skySource.resolve(Za(e)):void 0;a&&(this._backgroundTex.source=a),this._hasBackground=!!a;const i=e&&!Array.isArray(e)&&"type"in e&&e.type==="GroundedSkybox"?e:void 0;this._groundedBackgroundParams.set(i?[Math.max(i.height,1e-4),Math.max(i.radius,1e-4),i.groundHeight??0,1]:[0,0,0,0]),this._groundedBackgroundCenter.set(i?.center??[0,0])}setReflectedMetalGuides(e){this._reflectedMetalGuides=e}setTransmissiveOutputAlphaMin(e){const t=this._transmissiveAlphaMin!==e;return this._transmissiveAlphaMin=e,t}setMeshes(e,t){this._appendOnly=!!t?.added?.length;for(const s of t?.colors??[])this._dirtyColorMeshes.add(s);if(Ja(e)&&(this._needsUpdateMeshData=!0),t&&this._preparedMeshData&&this._materialData&&!this._needsUpdateMeshData&&e===this._meshes){const s=this._materialChanges.classify(t.materials??[]);if(s.level!=="geometry"&&Ya(this._preparedMeshData,t.geometries??[])){t.materials?.length&&(this._pendingMaterialUpdate=Ka(this._pendingMaterialUpdate,s,t.materials),Qa(this._meshSnapshot,t.materials));for(const m of t.geometries??[])this._pendingGeometryUpdates.add(m);for(const m of this._meshSnapshot)this._pendingGeometryUpdates.has(m.geometry)&&(m.geometryVersion=m.geometry.version);for(const m of t.transforms??[]){const u=this._snapshotByMesh.get(m);if(u){for(let f=0;f<16;f++)u.matrix[f]=m.transform[f];this._dirtyTransformMeshes.add(m),this._needsRefitTLAS=!0}}for(const m of t.visibility??[]){const u=this._snapshotByMesh.get(m);u&&(u.visible=m.visible),this._needsUpdateMeshMembership=!0}return!!t.materials?.length||!!t.transforms?.length||!!t.colors?.length||!!t.geometries?.length||!!t.visibility?.length}}const a=!!t?.materials?.length,i=ei(e),r=ti(i,this._meshSnapshot),l=!this._needsUpdateMeshData&&r&&this._preparedMeshData?this._membershipCache.update(this._preparedMeshData,e):void 0;if(l){const s=ai(this._meshSnapshot,l.materials,this._preparedMeshData.materials);return this._pendingMembershipData=l,this._meshes=e,this._meshSnapshot=i,this._snapshotByMesh=xt(i),this._needsUpdateMeshMembership=!0,this._needsRefitTLAS=!1,this._dirtyTransformMeshes.clear(),s&&(this._pendingMaterialUpdate={level:"textures",emission:!0,emissiveMap:!0,materials:new Set(l.materials)}),!0}const c=i.length!==this._meshSnapshot.length||i.some((s,m)=>{const u=this._meshSnapshot[m];return!u||s.mesh!==u.mesh||s.visible!==u.visible||s.instanceCount!==u.instanceCount||s.instanceVersion!==u.instanceVersion||s.instanceTransforms!==u.instanceTransforms||s.geometry!==u.geometry||s.colorVersion!==u.colorVersion||s.instanceColors!==u.instanceColors||s.materials.length!==u.materials.length||s.materials.some((f,p)=>f!==u.materials[p])||s.materialKeys.some((f,p)=>f!==u.materialKeys[p])||s.geometryVersion!==u.geometryVersion||s.matrix.some((f,p)=>f!==u.matrix[p])});return i.forEach((s,m)=>{const u=this._meshSnapshot[m];u&&s.geometry===u.geometry&&(s.geometryVersion!==u.geometryVersion||s.positionArray!==u.positionArray||s.indexArray!==u.indexArray)&&(s.materials[0]?.displacementMap&&Math.abs(s.materials[0].displacementScale)>1e-6||ii(this._preparedMeshData,s.geometry)||!bt(s.geometry)||!ri(bt(s.geometry),s.geometry))&&oi(s.geometry,void 0)}),this._meshSnapshot=i,this._snapshotByMesh=xt(i),!c&&t&&!a?!1:(this._meshes=e,this._needsUpdateMeshData=!0,this._needsRefitTLAS=!1,this._dirtyTransformMeshes.clear(),this._debugBvhData=void 0,!0)}setTextureAtlasBudget(e){const t=Number.isFinite(e)?Math.max(4,Math.floor(e)):gt;return t===this._maxTextureArrayBytes?!1:(this._maxTextureArrayBytes=t,this._needsUpdateMeshData=!0,!0)}getDebugBVHData(){if(!this._debugBvhData){const e=zr(this._meshes),t=si(e.geometry);this._debugBvhData={buffer:t.buffer}}return this._debugBvhData}_loadDiagnosticAccumulation(e,t){this._mainPass.loadDiagnosticOutputs({color:e.color,albedo:e.albedo,normal:e.normal,moments:e.moments}),this._shadowCatcherPass.loadDiagnosticOutputs({shadowCatcher:e.shadowCatcher,catcherBackground:e.catcherBackground,catcherMoments:e.catcherMoments}),this._hasShadowCatcher=t}getDiagnostics(){return{textureAtlas:this._materialData?.textureAtlasStats,materialGraphs:this._graphMaterials?{revision:0,installedRevision:0,status:"failed",topologyCount:0,diagnostics:[{code:"unsupported-backend",message:"Material graphs require WebGPU; WebGL 2 renders the constant material fallback."}]}:void 0}}_updateMeshData(){const e=this._preparedMeshData,t=this._materialData,a=this._vertexAttributeLayout;this._pendingGeometryUpdates.clear(),this._needsUpdateMeshData=!1;let i=Ve(this._meshes,{displacement:!1,mergeAttributes:!this._appendOnly});if(this._appendOnly&&e&&e.geometries.length<i.geometries.length&&e.geometries.every((p,x)=>p===i.geometries[x])){const p=ni(e.geometry,i,e.geometries.length);p?i={...i,geometry:p,mergedAttributes:!0}:i=Ve(this._meshes,{displacement:!1})}else i.mergedAttributes||(i=Ve(this._meshes,{displacement:!1}));i={...i,geometry:li(i.geometry)},this._preparedMeshData=i,this._membershipCache.capture(i),this._pendingMembershipData=void 0,this._needsUpdateMeshMembership=!1;const r=i.geometry,l=i.materials;this._tlas=yt(i.instances,i.blases),this._uploadBVH(i.blases);const c=this._vertexAttributeLayout=zt(r);let s=0,m=0;if(r.position.array.length>0){const p=e?.geometry.vertexCount??0,x=!!e&&p<r.vertexCount&&e.geometries.every((g,E)=>g===i.geometries[E])&&!!a&&a.stride===c.stride&&a.tangent===c.tangent&&a.color===c.color&&a.uv1===c.uv1,S=this._positionBufferTex.source?.data;if(x&&S&&S.length>=r.position.array.length){const g=p*3;S.set(r.position.array.subarray(g),g),this._positionBufferTex.updateDataRange(this._renderer.gl,S,g*4,(r.position.array.length-g)*4),m=Math.log2(this._positionBufferTex.source.width)}else{const g=new Float32Array(Math.ceil(r.position.array.length*1.5/3)*3);g.set(r.position.array),m=pe(this._positionBufferTex,g,3).columnsLog}const v=r.vertexCount*c.stride*4;if(x&&this._vertexAttributeData&&this._vertexAttributeData.length>=v){Ye(r,c,this._vertexAttributeData,p,r.vertexCount-p);const g=p*c.stride*16;this._vertexAttributeTex.updateDataRange(this._renderer.gl,this._vertexAttributeData,g,(r.vertexCount-p)*c.stride*16),s=Math.log2(this._vertexAttributeTex.source.width)}else this._vertexAttributeData=Ye(r,c,new Float32Array(Math.ceil(v*1.5/4)*4)),s=pe(this._vertexAttributeTex,this._vertexAttributeData,4).columnsLog}const u=this._appendOnly&&e&&t&&l.length===e.materials.length&&l.every((p,x)=>p===e.materials[x]);u||this._materialData?.dispose(this._renderer.gl);const f=u?t:new St(l,this._analyticLights,{maxTextureArrayBytes:this._maxTextureArrayBytes,maxTextureArrayLayers:this._renderer.gl.getParameter(this._renderer.gl.MAX_ARRAY_TEXTURE_LAYERS),maxTextureDimension2D:this._renderer.gl.getParameter(this._renderer.gl.MAX_TEXTURE_SIZE)});this._materialData=f,this._tracePasses.forEach(p=>{p.setUniforms({bvhBuffer:this._bvhBufferTex,positionBuffer:this._positionBufferTex,vertexAttributes:this._vertexAttributeTex,vertexColumns:m,vertexAttributeColumns:s,isEmptyScene:+(i.instances.length===0)})}),u||this._updateMaterialConstants(l,f,r),this._materialChanges.capture(l),this._pendingMaterialUpdate=void 0,this._appendOnly=!1}_uploadBVH(e){const t=this._tlas,a=new Float32Array(t.instancesBuffer),i=t.buffer.byteLength/4,r=this._uploadedBlases;let l=this._bvhData;if(l&&i<=this._blasBase&&a.length<=this._instanceCapacity&&r.length===e.length&&e.every((p,x)=>p.bvh.buffer===r[x])){const p=this._instancesOffset*4;l.set(new Float32Array(t.buffer)),l.set(a,p);const x=this._renderer.gl;i&&this._bvhBufferTex.updateDataRange(x,l,0,i*4),a.length&&this._bvhBufferTex.updateDataRange(x,l,p*4,a.length*4);return}const c=l&&i<=this._blasBase&&a.length<=this._instanceCapacity&&r.length<e.length&&r.every((p,x)=>p===e[x].bvh.buffer),s=new Float32Array(ci(e));if(c&&s.length<=this._blasCapacity){const p=r.reduce((S,v)=>S+v.byteLength/4,0);l.set(new Float32Array(t.buffer)),l.set(s.subarray(p),this._blasBase+p),l.set(a,this._instancesOffset*4);const x=this._renderer.gl;i&&this._bvhBufferTex.updateDataRange(x,l,0,i*4),s.length>p&&this._bvhBufferTex.updateDataRange(x,l,(this._blasBase+p)*4,(s.length-p)*4),a.length&&this._bvhBufferTex.updateDataRange(x,l,this._instancesOffset*16,a.length*4),this._uploadedBlases=e.map(S=>S.bvh.buffer);return}const m=p=>Math.ceil((p+Math.min(p>>2,1<<18)+64)/4)*4,u=this._blasBase=m(i);this._blasCapacity=m(s.length);const f=u+this._blasCapacity;this._instanceCapacity=m(a.length),this._uploadedBlases=e.map(p=>p.bvh.buffer),l=this._bvhData=new Float32Array(f+this._instanceCapacity),l.set(new Float32Array(t.buffer)),l.set(s,u),l.set(a,f),this._instancesOffset=f/4,pe(this._bvhBufferTex,l,4),this._tracePasses.forEach(p=>p.setUniforms({bvhColumns:fi(l.length/4).columnsLog,blasOffset:u/4,instancesOffset:this._instancesOffset}))}_uploadInstanceRanges(e,t){const a=new Uint8Array(this._tlas.instancesBuffer),i=this._bvhData,r=this._instancesOffset*16,l=t?t.slice():void 0;for(const{offset:c,size:s}of e)new Uint8Array(i.buffer).set(a.subarray(c,c+s),r+c),l?l.push({offset:r+c,size:s}):this._bvhBufferTex.updateDataRange(this._renderer.gl,i,r+c,s);l&&this._bvhBufferTex.updateDataRanges(this._renderer.gl,i,l)}_updateMaterialConstants(e,t,a){e=t.capabilityMaterials??e;const i=50,r=e.some(m=>m.shadowCatcher),l=e.some(m=>m.bevelSize>0),c=e.some(di);this._hasShadowCatcher=r,this._graphMaterials=(t.materials??e).filter(m=>!!m.graph).length,this._hasTransmission=e.some(m=>m.transmissionWeight>0||m.mapAlphaUsage==="transmission"),this._hasAlpha=e.some(m=>ui(m)!=="opaque");const s=e.some(m=>m.transmissionDispersionScale>0);if(s!==!!this._spectral){this._spectral=s;const m=Je({channelIndependentLight:s,shareSpectralPrefix:s&&this._shareSpectralPrefix});m.parallelCompile=!0,this._mainPass.setShader(m)}this._tracePasses.forEach(m=>{m.setDefines({OES_texture_float_linear:!0,STACK_SIZE:i,USE_VERTEX_COLOR:a.color!=null,USE_TANGENT:a.tangent!=null&&e.some(u=>vi(u)||u.normalMap?.normalMapFrame==="materialx"),...Fr(zt(a)),USE_MATERIALX_NORMAL_MAPS:e.some(u=>u.normalMap?.normalMapFrame==="materialx"),USE_COAT_NORMAL_FRAMES:e.some(u=>u.normalMap?.normalMapFrame==="materialx"||u.coatWeight>0&&(!!u.normalMap||!!u.coatNormalMap)),HAS_TRANSMISSION:this._hasTransmission,HAS_GLTF_ANISOTROPY:e.some(u=>u.specularAnisotropyModel==="gltf"&&u.specularAnisotropy>0),HAS_BEVEL:l,HAS_MEDIUM:c,HAS_ALPHA:this._hasAlpha,BEVEL_SAMPLES:this._bevelSamples,RECT_LIGHT:hi,SPHERE_LIGHT:pi,DIRECTIONAL_LIGHT:mi,USE_RR:!0,RR_MAX:12,...t.defines}),t.setToPass(m)})}_updateMeshMembership(){const e=gi(this._pendingMembershipData??this._preparedMeshData,this._meshes);this._preparedMeshData=e,this._tlas=yt(e.instances,e.blases),this._uploadBVH(e.blases),this._tracePasses.forEach(t=>t.setUniform("isEmptyScene",+(e.instances.length===0))),this._pendingMembershipData=void 0,this._needsUpdateMeshMembership=!1,this._debugBvhData=void 0}_updateGeometryData(){const e=this._preparedMeshData,t=this._tlas;_i(e.instances);const a=xi(e,this._pendingGeometryUpdates),i=this._vertexAttributeLayout,r=this._vertexAttributeData;for(const{first:l,count:c}of a.vertices){const s=e.geometry.position;this._positionBufferTex.updateDataRange(this._renderer.gl,s.array,l*s.itemSize*4,c*s.itemSize*4),Ye(e.geometry,i,r,l,c),this._vertexAttributeTex.updateDataRange(this._renderer.gl,r,l*i.stride*16,c*i.stride*16)}for(const l of a.meshes)this._dirtyTransformMeshes.add(l);if(a.relocated)for(const l of e.instanceBindings)this._dirtyTransformMeshes.add(l.mesh);if(a.resized)e.instances=Et(e.instanceBindings),At(t,e.instances,e.blases),this._uploadBVH(e.blases);else{const l=[];for(const{blas:c,offset:s}of a.blases){const m=this._blasBase*4+s;new Uint8Array(this._bvhData.buffer).set(new Uint8Array(c.buffer),m),l.push({offset:m,size:c.buffer.byteLength})}for(const{offset:c,size:s}of bi(l))this._bvhBufferTex.updateDataRange(this._renderer.gl,this._bvhData,c,s)}this._needsRefitTLAS=!0,this._pendingGeometryUpdates.clear(),this._debugBvhData=void 0}_updateMeshColors(){const e=this._preparedMeshData,t=this._tlas;if(e&&t){const a=yi(e.instanceBindings,e.instances,this._dirtyColorMeshes),i=Si(t,e.instances,a);this._uploadInstanceRanges(i)}this._dirtyColorMeshes.clear()}_refitMeshInstances(){const e=this._preparedMeshData,t=this._tlas,a=Ei(e.instanceBindings,this._dirtyTransformMeshes,e.instances);if(!a.size&&this._dirtyTransformMeshes.size&&Ai(e.instances,e.instanceBindings)){this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1;return}const i=e.instances;if(e.instances=Et(e.instanceBindings,e.instances,a),!Ti(i,e.instances)){this._pendingMembershipData=e,this._updateMeshMembership(),this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1;return}const r=At(t,e.instances,e.blases,a,!0);for(const{offset:l,size:c}of r.tlasRanges)this._bvhData.set(new Float32Array(t.buffer,l,c/4),l/4);this._uploadInstanceRanges(r.instanceRanges,r.tlasRanges),this._dirtyTransformMeshes.clear(),this._needsRefitTLAS=!1,this._debugBvhData=void 0}_updateMaterialData(){const e=this._pendingMaterialUpdate,t=this._preparedMeshData;let a=this._materialData;e.level==="textures"?(a.dispose(this._renderer.gl),a=this._materialData=new St(t.materials,this._analyticLights,{maxTextureArrayBytes:this._maxTextureArrayBytes,maxTextureArrayLayers:this._renderer.gl.getParameter(this._renderer.gl.MAX_ARRAY_TEXTURE_LAYERS),maxTextureDimension2D:this._renderer.gl.getParameter(this._renderer.gl.MAX_TEXTURE_SIZE)}),this._needsUpdateAnalyticLightsBuffer=!0):a.repackParams(t.materials),this._updateMaterialConstants(t.materials,a,t.geometry),(e.emission||e.emissiveMap)&&(t.emissiveBindings=t.instanceBindings.filter(i=>i.materialIndices.some(r=>Pi(t.materials[r])))),this._materialChanges.capture([...e.materials]),this._pendingMaterialUpdate=void 0}setLights(e){const t=e.filter(v=>v.type==="DirectionalLight"||v.type==="SphereLight"||v.type==="SpotLight"||v.type==="RectLight"||v.type==="DiskLight"||v.type==="CylinderLight");if(t.length>Tt)throw new RangeError(`At most ${Tt} analytic lights are supported.`);const a=t.length,i=this._skySource.resolve(this._sceneEnvironment.update(e)),r=Mi(e),l=[r[0],r[1],r[2],r[4],r[5],r[6],r[8],r[9],r[10]];this._tracePasses.forEach(v=>v.setUniform("environmentRotation",l));const c=Pt(i),s=t.map(Ri),m=c+s.reduce((v,g)=>v+g,0),u=t.length+(i?1:0),f=u>0?1/u:0;this._envLightSelectionPmf=i?m>0?(1-Ce)*f+Ce*(c/m):f:0,this._analyticLightSelectionPmfs=Float32Array.from(s,v=>m>0?(1-Ce)*f+Ce*(v/m):f),this._directLightLegacy={env:this._envLightSelectionPmf,pmfs:this._analyticLightSelectionPmfs};let p=this._envLightSelectionPmf;this._analyticLightSelectionCdfs=Float32Array.from(this._analyticLightSelectionPmfs,v=>(p+=v,p)),this._analyticLightSelectionCdfs.length>0&&(this._analyticLightSelectionCdfs[this._analyticLightSelectionCdfs.length-1]=1),this._tracePasses.forEach(v=>{v.setDefines({NUM_LIGHTS:a,HAS_SPHERE_LIGHTS:!!t.find(g=>g.type==="SphereLight"),HAS_SPOT_LIGHTS:!!t.find(g=>g.type==="SpotLight"),HAS_RECT_LIGHTS:!!t.find(g=>g.type==="RectLight"),HAS_DIRECTIONAL_LIGHTS:!!t.find(g=>g.type==="DirectionalLight"),HAS_DISK_LIGHTS:!!t.find(g=>g.type==="DiskLight"),HAS_CYLINDER_LIGHTS:!!t.find(g=>g.type==="CylinderLight")})});const x=this._rectLightTextures.update(t);this._analyticLights=t;const S=Ii(t);this._iesProfileTexelOffsets=S.offsets,this._iesProfileColumns=pe(this._iesProfileTex,S.data.length?S.data:new Float32Array(4),4).columns,x&&(this._needsUpdateMeshData=!0),this._needsUpdateAnalyticLightsBuffer=!0,this._setEnvMap(i)}_getViewProjInv(e,t){Mt(t,e.getProjectionMatrix(this._depthAspect)),Rt(t,e.transform,t)}setCamera(e){const t=this._viewProjInv;this._apertureRadius=It(e),this._focusDistance=e.focusDistance,Mt(this._projectionInv,e.getProjectionMatrix(this._depthAspect)),Rt(t,e.transform,this._projectionInv),this._tracePasses.forEach(a=>{a.setUniform("viewProjectionInv",t),a.setUniform("projectionInv",this._projectionInv),a.setUniform("viewInv",e.transform),a.setUniform("cameraApertureRadius",this._apertureRadius),a.setUniform("cameraFocusDistance",e.focusDistance)})}cameraChanged(e){const t=Ge();return this._getViewProjInv(e,t),!Oi(this._viewProjInv,t)||It(e)!==this._apertureRadius||e.focusDistance!==this._focusDistance}setSize(e,t,a=e/t,i){this._raster=i,this._depthAspect=a,this._tracePasses.forEach(r=>{r.setSize(r===this._depthPass?ve:e,r===this._depthPass?ve:t),r.setUniform("pixelSize",[1/e,1/t])})}setJitter(e,t){this._tracePasses.forEach(a=>{a.setUniform("jitter",[e,t])})}releaseTarget(e){this._mainPass.releaseTarget(e),this._shadowCatcherPass.releaseTarget(e)}getTargetMemoryBytes(e){return this._mainPass.getMemoryBytes(e)+this._shadowCatcherPass.getMemoryBytes(e)}useTarget(e){this._mainPass.useTarget(e),this._shadowCatcherPass.useTarget(e)}setQuality(e){const t=this._independentSpectralPaths;this._independentSpectralPaths=!1;const a=e.dispersionWavelengths!==1;if(this._spectral&&(a!==this._shareSpectralPrefix||t)){const i=Je({channelIndependentLight:!0,shareSpectralPrefix:a});i.parallelCompile=!0,this._mainPass.setShader(i)}this._shareSpectralPrefix=a,this._tracePasses.forEach(i=>{i.setUniform("bounceLimit",Ot(e.bounces,Le)),i.setUniform("bevelEnabled",e.bevel),i.setUniform("dispersionWavelengths",e.dispersionWavelengths)})}setSpectralChannel(e){this._tracePasses.forEach(t=>{t.setUniform("spectralChannel",e)})}setSampleCount(e){this._tracePasses.forEach(t=>{t.setUniform("sampleCount",e)})}isInvalid(){return this._invalid}hasShadowCatcher(){return this._hasShadowCatcher}hasDispersion(){return this._spectral}hasSharedSpectralPrefix(){return this._shareSpectralPrefix&&!this._independentSpectralPaths}_graphModuleLoad;_graphModuleError;prepare(){if(this._graphModuleError)throw this._graphModuleError;if(!Wi()&&this._meshes.some(t=>t.materials.some(a=>!!a.graph)))return this._graphModuleLoad??=wi().then(()=>{},t=>{this._graphModuleError=new Error("Material Graph texture-slot module failed to load.",{cause:t})}),!1;this._needsUpdateMeshData?this._updateMeshData():this._needsUpdateMeshMembership&&this._updateMeshMembership(),this._pendingGeometryUpdates.size&&this._updateGeometryData(),this._needsRefitTLAS&&this._refitMeshInstances(),this._dirtyColorMeshes.size&&this._updateMeshColors(),this._pendingMaterialUpdate&&this._updateMaterialData();const e=this._preparedMeshData;if(e){const t=this._emissiveCache.collect(e.emissiveBindings,e.materials);if(this._mainPass.setDefines({HAS_EMISSIVE_LIGHTS:t.length>0}),!t.length&&this._emissiveActive&&this._directLightLegacy&&(this._envLightSelectionPmf=this._directLightLegacy.env,this._analyticLightSelectionPmfs=Float32Array.from(this._directLightLegacy.pmfs),this._tracePasses.forEach(a=>a.setUniform("envLightSelectionPmf",this._envLightSelectionPmf)),this._needsUpdateAnalyticLightsBuffer=!0),this._emissiveActive=t.length>0,t.length){const a=mr(this._analyticLights,t,Pt(this._envImageSource));this._envLightSelectionPmf=a.environmentPmf,this._analyticLightSelectionPmfs=Float32Array.from(a.analyticPmfs);const i=pe(this._emissiveTex,a.data,4).columnsLog;this._mainPass.setUniforms({emissiveLightData:this._emissiveTex,emissiveLightColumns:i,emissiveChoiceOffset:a.emissiveTexels,emissiveChoiceCount:a.choiceCount,emissivePmfOffset:a.pmfOffset,emissiveWeightTotal:a.totalWeight,envLightSelectionPmf:a.environmentPmf}),this._needsUpdateAnalyticLightsBuffer=!0}}if(this._needsUpdateAnalyticLightsBuffer){const t=this._analyticLights;t.length>0&&kr(this._lightTex,t,this._materialData.getLightTexturesIndices(),this._analyticLightSelectionPmfs,this._analyticLightSelectionCdfs,this._iesProfileTexelOffsets),this._needsUpdateAnalyticLightsBuffer=!1}return this._tracePasses.forEach(t=>{t.setUniform("backgroundMap",this._hasBackground?this._backgroundTex:this._hasEnvMap?this._envMap:null),t.setUniform("transmissiveOutputAlphaMin",Math.max(Math.min(1,this._transmissiveAlphaMin),0)),t.setUniform("reflectedMetalGuides",this._reflectedMetalGuides),t.setUniform("lightsTex",this._lightTex),t.setUniform("iesProfileData",this._iesProfileTex),t.setUniform("iesProfileColumns",this._iesProfileColumns),t.setUniform("groundedBackgroundParams",this._groundedBackgroundParams),t.setUniform("groundedBackgroundCenter",this._groundedBackgroundCenter),t.setUniform("backgroundMapTransform",this._backgroundMapTransform),t.setUniform("backgroundMapRotation",this._backgroundMapRotation),t.setDefines({BOUNCES:Ft()?Math.min(this._bounces,3)*(this._hasTransmission||this._hasAlpha?2:1):this._bounces,CLAMPING:this._clamping||void 0,BEVEL_SAMPLES:this._bevelSamples,USE_BACKGROUND:this._hasBackground,USE_GROUNDED_BACKGROUND:this._groundedBackgroundParams[3]>0})}),!0}setSamplingPattern(e,t,a=0){const i=Ci(e),r=Hi(i===1?t-1:t),l=this._samplingCode!==i||this._sequenceSeed!==a>>>0||i===1&&this._zLogSPP!==r;return this._samplingCode=i,this._sequenceSeed=a>>>0,this._zLogSPP=r,this._tracePasses.forEach(c=>{c.setUniform("samplingPattern",i),c.setUniform("sequenceSeed",this._sequenceSeed),c.setUniform("zSobolLogSPP",r)}),l}setSampleSequenceOffset(e){}prepareAovs(e,t,a,i,r){if(!r.length)return!0;if(e.history.captureDeformation=r.includes("motion"),!this.prepare())return!1;if(!this._preparedMeshData||!this._tlas)return!0;if(!this._renderer.gl.getExtension("EXT_color_buffer_float"))throw new Error("AOV requires EXT_color_buffer_float");const c=(ce(r)&Li)!==0;if(c!==this._aovPrimary&&(this._aovCenter.setShader(Xe(!0,c)),this._aovCenter.setOutputs(c?["id","motion","normalDepth","centerPosition"]:["id","motion"]),this._aovPrimary=c),e.resize(a,i,c),this._aovPass.setDefines({AOV_REFLECTANCE:(ce(r)&Bi)!==0}),!e.frame){const f=Ni(this._preparedMeshData,this._tlas,t,a,i,e.history,this._aovPrimitiveCache.get(this._preparedMeshData,this._tlas,this._blasBase/4));e.frame=f.frame,e.setScene(f.words)}this._aovCenter.setUniform("aovScene",e.scene),this._aovCenter.setUniform("previousId",e.previousCenter.id),this._aovCenter.setUniform("previousMotion",e.previousCenter.motion),this._aovPass.setUniform("aovScene",e.scene),this._aovCenter.setSize(a,i),this._aovPass.setSize(a,i);const s=e.accumulation[(e.samples+1)%2],m=this._aovCenter.isProgramReady(),u=this._aovPass.isProgramReady({previousGeometry:s.geometry,previousPosition:s.position,previousDiffuse:s.diffuse,previousSpecular:s.specular});return m&&u}renderAovs(e,t,a,i,r,l,c,s=0){if(!this.prepareAovs(e,t,a,i,c))return!1;if(!c.length||!this._preparedMeshData||!this._tlas)return!0;const m={scissor:this._raster};e.centerReady||(this._aovCenter.createPass({},{...e.center,...e.primary},m),e.centerReady=!0,e.history.accept(e.frame));const u=Math.min(r,l);for((ce(c)&Di)===0&&(e.samples=u);e.samples<u;){const f=e.accumulation[e.samples%2],p=e.accumulation[(e.samples+1)%2];this._aovPass.setUniform("aovMask",ce(c)),this._aovPass.setUniform("aovSample",e.samples),this._aovPass.setUniform("sampleCount",e.samples+s),this._aovPass.createPass({previousGeometry:p.geometry,previousPosition:p.position,previousDiffuse:p.diffuse,previousSpecular:p.specular},f,m),e.samples++}return!0}async pickSurface(e,t,a){const i=this._preparedMeshData,r=this._tlas;if(!i||!r)return;const l=await this._readDepthSamples({x:e,y:t,size:0},a,!0);if(!(!l||i!==this._preparedMeshData||r!==this._tlas))return zi(i,r,l)}readDepthSamples(e,t){return this._readDepthSamples(e,t)}async _readDepthSamples(e,t,a=!1){if(this._depthAbort.signal.aborted||this._invalid||!this._preparedMeshData||!this._renderer.isAllProgramCompiled()||!this.prepare())return;const i=Ui(e,t??this._depthAspect);a&&i.set([-1,-1],2),this._depthPass.setUniform("depthArea",i),this._depthPass.createPass({});const r=await cr(this._renderer.gl,ve,ve,this._depthAbort.signal);return a?r.slice(0,4):Fi(r)}dispose(){this._skySource.dispose(),this._depthAbort.abort(),this._materialData?.dispose(this._renderer.gl),this._materialData=void 0,this._tracePasses.forEach(t=>t.dispose());const e=this._renderer.gl;[this._lightTex,this._emissiveTex,this._openPbrEnergyLut,this._envMap,this._envMapDistribution,this._backgroundTex,this._positionBufferTex,this._vertexAttributeTex,this._bvhBufferTex].forEach(t=>t.dispose(e))}}const Wr=new N({name:"normalizeRayTraceOutput",outputs:["color","albedo","normal","shadowCatcher"],uniforms:{colorTex:n.uniform("sampler2D"),albedoTex:n.uniform("sampler2D"),normalTex:n.uniform("sampler2D"),shadowCatcherTex:n.uniform("sampler2D"),catcherMomentsTex:n.uniform("sampler2D"),sampleCount:n.uniform("float",1),lightScale:n.uniform("vec2",[1,1])},main:b`
void main(){
vec2 uv=lightScale*v_Texcoord;
vec4 yY=sample_albedoTex(uv);
float hit=yY.a;
vec4 zj=sample_normalTex(uv);

float Ar=max(zj.a,1.0);
vec3 albedo=yY.rgb/Ar;
vec3 normal=zj.rgb/Ar;
vec4 shadowCatcher=sample_shadowCatcherTex(uv);

float zr=sample_catcherMomentsTex(uv).w;
float opacity=zr>0.0?shadowCatcher.a/zr:0.0;
shadowCatcher/=sampleCount;
shadowCatcher.a=1.0-shadowCatcher.r*opacity;
vec4 AC=sample_colorTex(uv);

vec4 light=vec4(AC.rgb/(hit>0.0?hit:sampleCount),AC.a/sampleCount);

out_normal=dot(normal,normal)>0.1?vec4(normal*0.5+0.5,1.0):vec4(0.0);
out_albedo=vec4(albedo,1.0);
out_shadowCatcher=shadowCatcher;
out_color=light;
}
`});class Gr{_renderer;_pass;_layersPass;constructor(e){this._renderer=e,this._pass=new L("rayTraceOutput",e,{shader:Wr,outputs:["color","albedo","normal","shadowCatcher"],outputParams:{color:{type:R.HALF_FLOAT,minFilter:R.LINEAR,magFilter:R.LINEAR},albedo:{type:R.UNSIGNED_BYTE},normal:{type:R.UNSIGNED_BYTE},shadowCatcher:{type:R.HALF_FLOAT}}}),this._layersPass=new L("rayTraceLayers",e,{shader:new N({name:"normalizeRayTraceLayers",outputs:["foreground","catcherBackground"],uniforms:{colorTex:n.uniform("sampler2D"),albedoTex:n.uniform("sampler2D"),normalTex:n.uniform("sampler2D"),shadowCatcherTex:n.uniform("sampler2D"),catcherBackgroundTex:n.uniform("sampler2D"),sampleCount:n.uniform("float",1)},main:b`
void main(){
vec4 light=sample_colorTex(v_Texcoord);
vec4 mask=sample_shadowCatcherTex(v_Texcoord);
vec4 background=sample_catcherBackgroundTex(v_Texcoord);
float hit=sample_albedoTex(v_Texcoord).a;

float vP=max(sample_normalTex(v_Texcoord).a,1.0)/sampleCount;
float kz=max(hit-mask.b*vP,0.0);
out_foreground=vec4(
(light.rgb-background.rgb*vP)
/(kz>0.0?kz:sampleCount),
clamp((light.a-background.a)/sampleCount,0.0,1.0)
);
out_catcherBackground=background/sampleCount;
}`}),outputs:["foreground","catcherBackground"],outputParams:{foreground:{type:R.HALF_FLOAT},catcherBackground:{type:R.HALF_FLOAT}}})}setSize(e,t){this._pass.setSize(e,t),this._layersPass.setSize(e,t)}setSampleCount(e){this._pass.setUniform("sampleCount",Math.max(e,1)),this._layersPass.setUniform("sampleCount",Math.max(e,1))}createPass(e){this._pass.setOutputs(e.hasShadowCatcher()?["color","albedo","normal","shadowCatcher"]:["color","albedo","normal"]),this._pass.createPass({colorTex:e.getOutput("color"),albedoTex:e.getOutput("albedo"),normalTex:e.getOutput("normal"),shadowCatcherTex:e.hasShadowCatcher()?e.getOutput("shadowCatcher"):this._renderer.emptyTexture,catcherMomentsTex:e.hasShadowCatcher()?e.getOutput("catcherMoments"):this._renderer.emptyTexture},void 0,{clear:!0}),e.hasShadowCatcher()?(this._layersPass.setOutputs(["foreground","catcherBackground"]),this._layersPass.createPass({colorTex:e.getOutput("color"),albedoTex:e.getOutput("albedo"),normalTex:e.getOutput("normal"),shadowCatcherTex:e.getOutput("shadowCatcher"),catcherBackgroundTex:e.getOutput("catcherBackground")},void 0,{clear:!0})):this._layersPass.setOutputs([])}getOutput(e){return e==="foreground"||e==="catcherBackground"?this._layersPass.getOutput(e)??this._renderer.emptyTexture:this._pass.getOutput(e)??this._renderer.emptyTexture}retainOutput(e){this._pass.retainOutput(e),this._layersPass.retainOutput(e)}releaseOutput(e){this._pass.releaseOutput(e),this._layersPass.releaseOutput(e)}getMemoryBytes(){return this._pass.getMemoryBytes()+this._layersPass.getMemoryBytes()}dispose(){this._pass.dispose(),this._layersPass.dispose()}}const Vr=new N({name:"blend",uniforms:{colorTex1:n.uniform("sampler2D"),colorTex2:n.uniform("sampler2D"),weight1:n.uniform("float",.5),weight2:n.uniform("float",.5)},main:b`void main(){
out_color=sample_colorTex1(v_Texcoord)*weight1
+sample_colorTex2(v_Texcoord)*weight2;
}`}),jr=new N({name:"downsample",uniforms:{colorTex:n.uniform("sampler2D")},main:b`void main(){
vec2 d=1.0/vec2(colorTexRegion());
out_color=(sample_colorTex(v_Texcoord+d*vec2(-0.5,-0.5))
+sample_colorTex(v_Texcoord+d*vec2(0.5,-0.5))
+sample_colorTex(v_Texcoord+d*vec2(-0.5,0.5))
+sample_colorTex(v_Texcoord+d*vec2(0.5,0.5)))*0.25;
}`}),Ut=new N({name:"gaussianBlur",uniforms:{colorTex:n.uniform("sampler2D"),blurDir:n.uniform("int",0),blurSize:n.uniform("float",1)},main:b`void main(){
vec2 size=vec2(colorTexRegion());
vec2 d=(blurDir==0?vec2(1.0,0.0):vec2(0.0,1.0))*blurSize/size;
out_color=sample_colorTex(v_Texcoord)*0.227027
+(sample_colorTex(v_Texcoord+d*1.384615)+sample_colorTex(v_Texcoord-d*1.384615))*0.316216
+(sample_colorTex(v_Texcoord+d*3.230769)+sample_colorTex(v_Texcoord-d*3.230769))*0.070270;
}`}),qr=new N({name:"bloomBright",uniforms:{colorTex:n.uniform("sampler2D"),threshold:n.uniform("float",1),scale:n.uniform("float",1)},main:b`
const vec3 Fd=vec3(0.2125,0.7154,0.0721);
vec4 median(vec4 a,vec4 b,vec4 c){
return a+b+c-min(min(a,b),c)-max(max(a,b),c);
}
void main(){
vec2 d=1.0/vec2(colorTexRegion());
vec4 texel=sample_colorTex(v_Texcoord);
vec4 s1=sample_colorTex(v_Texcoord-vec2(d.x,0.0));
vec4 s2=sample_colorTex(v_Texcoord+vec2(d.x,0.0));
vec4 s3=sample_colorTex(v_Texcoord-vec2(0.0,d.y));
vec4 s4=sample_colorTex(v_Texcoord+vec2(0.0,d.y));
texel=median(median(texel,s1,s2),s3,s4);
float lum=dot(texel.rgb,Fd);
out_color=lum>threshold&&texel.a>0.0
?vec4(texel.rgb*scale,texel.a)
:vec4(0.0,0.0,0.0,texel.a);
}`}),$r=new N({name:"compose",uniforms:{colorTex:n.uniform("sampler2D"),foregroundTex:n.uniform("sampler2D"),catcherBackgroundTex:n.uniform("sampler2D"),shadowCatcherTex:n.uniform("sampler2D"),bloomTex:n.uniform("sampler2D"),exposure:n.uniform("float",1),shadowCatcherColor:n.uniform("vec3",[0,0,0]),shadowCatcherAlpha:n.uniform("float",1),shadowCatcherEnabled:n.uniform("float",0),bloomIntensity:n.uniform("float",0),agxParams:n.uniform("vec2",[1,1]),toneMappingMode:n.uniform("int",0),contrast:n.uniform("float",1),saturation:n.uniform("float",1),temperature:n.uniform("float",0),tint:n.uniform("float",0),vignette:n.uniform("float",0),outputMode:n.uniform("int",0),sRGBOutput:n.uniform("bool",1)},main:b`
vec3 rh(vec3 color){
color=max(color,0.0);
return mix(1.055*pow(color,vec3(1.0/2.4))-0.055,
color*12.92,lessThanEqual(color,vec3(0.0031308)));
}
vec3 lW(vec3 color){
return clamp(color,0.0,1.0);
}
vec3 kl(vec3 color){
return clamp(color/(vec3(1.0)+color),0.0,1.0);
}
vec3 lF(vec3 color){
color=max(vec3(0.0),color-0.004);
return pow((color*(6.2*color+0.5))/
(color*(6.2*color+1.7)+0.06),vec3(2.2));
}
vec3 tf(vec3 value){
vec3 jY=value*(value+0.0245786)-0.000090537;
vec3 denominator=value*(0.983729*value+0.4329510)+0.238081;
return jY/denominator;
}
vec3 oD(vec3 color){
const mat3 uw=mat3(
vec3(0.59719,0.07600,0.02840),
vec3(0.35458,0.90834,0.13383),
vec3(0.04823,0.01566,0.83777)
);
const mat3 outputMatrix=mat3(
vec3(1.60475,-0.10208,-0.00327),
vec3(-0.53108,1.10813,-0.07276),
vec3(-0.07367,-0.00605,1.07602)
);
color=uw*(color/0.6);
return clamp(outputMatrix*tf(color),0.0,1.0);
}
${Gi("glsl")}
vec3 bK(vec3 color){
if(toneMappingMode==1)return oD(color);
if(toneMappingMode==2)return lF(color);
if(toneMappingMode==3)return kl(color);
if(toneMappingMode==4)return lW(color);
return agxToneMapping(color);
}
vec3 fR(vec3 color){
vec3 BV=vec3(
1.0+temperature*0.16+tint*0.04,
1.0-tint*0.12,
1.0-temperature*0.16+tint*0.04
);
color=max(color*BV,0.0);
color=max((color-0.18)*contrast+0.18,0.0);
float luminance=dot(color,vec3(0.2126,0.7152,0.0722));
return max(mix(vec3(luminance),color,saturation),0.0);
}
void main(){
vec2 uv=v_Texcoord;
vec4 shadow=sample_shadowCatcherTex(uv);
if(outputMode==1){
out_color=vec4(vec3(shadow.a),1.0);
return;
}

vec4 color=sample_colorTex(uv);
vec4 bloom=sample_bloomTex(uv)*bloomIntensity;
color.rgb+=bloom.rgb;
color.rgb=fR(color.rgb*exposure);
if(sRGBOutput){
float edge=smoothstep(0.2,0.72,distance(uv,vec2(0.5)));
color.rgb*=1.0-vignette*edge;
color.rgb=bK(color.rgb);
color.rgb=rh(color.rgb);
}
color.a=max(color.a,min(dot(bloom.rgb,vec3(0.2125,0.7154,0.0721)),1.0));

if(shadowCatcherEnabled>0.5){
float coverage=clamp(shadow.r,0.0,1.0);

float gM=clamp(
(1.0-shadow.a)/max(coverage,0.000001),0.0,1.0
);
gM=max(gM-(1.0-shadowCatcherAlpha),0.0);
if(coverage>0.0){
vec4 foreground=sample_foregroundTex(uv);
vec4 background=sample_catcherBackgroundTex(uv);
vec3 foregroundColor=fR((foreground.rgb+bloom.rgb)*exposure);
vec3 backgroundColor=fR((background.rgb/max(background.a,0.000001)+bloom.rgb)*exposure);
if(sRGBOutput){
float edge=smoothstep(0.2,0.72,distance(uv,vec2(0.5)));
foregroundColor*=1.0-vignette*edge;
backgroundColor*=1.0-vignette*edge;
foregroundColor=rh(bK(foregroundColor));
backgroundColor=rh(bK(backgroundColor));
}

float opacity=gM;
gM*=coverage;
float pK=clamp(dot(bloom.rgb,vec3(0.2125,0.7154,0.0721)),0.0,1.0);
float iC=max(foreground.a,pK*(1.0-coverage));
float kK=max(background.a,pK*coverage);
float alpha=iC+kK*(1.0-opacity)+gM;
vec3 premultiplied=foregroundColor*iC
+backgroundColor*kK*(1.0-opacity)
+shadowCatcherColor*gM;
color=vec4(premultiplied/max(alpha,0.000001),alpha);
}
}
out_color=color;
}`}),Xr=new N({name:"output",uniforms:{colorTex:n.uniform("sampler2D"),colorDenoisedTex:n.uniform("sampler2D"),sourceRect:n.uniform("vec4",[1,1,0,0]),denoisedPercent:n.uniform("float",0)},main:b`
void main(){
vec2 uv=v_Texcoord*sourceRect.xy+sourceRect.zw;
vec4 color=mix(
sample_colorTex(uv),
sample_colorDenoisedTex(uv),
denoisedPercent
);
color=vec4(color.rgb*color.a,color.a);
out_color=color;
}`}),se=5,he={color:{type:R.HALF_FLOAT,minFilter:R.LINEAR,magFilter:R.LINEAR}};class Zr{_brightPass;_downsamplePasses=[];_blurHPasses=[];_blurVPasses=[];_blendPasses=[];constructor(e){this._brightPass=new L("bloomBright",e,{shader:qr,outputs:["color"],outputParams:he});for(let t=0;t<=se;t++){const a=new L(`bloomDownsample${t}`,e,{shader:jr,outputs:["color"],outputParams:he}),i=new L(`bloomBlurH${t}`,e,{shader:Ut,outputs:["color"],outputParams:he}),r=new L(`bloomBlurV${t}`,e,{shader:Ut,outputs:["color"],outputParams:he});i.setUniform("blurDir",0),r.setUniform("blurDir",1),this._downsamplePasses.push(a),this._blurHPasses.push(i),this._blurVPasses.push(r),t>0&&this._blendPasses.push(new L(`bloomBlend${t}`,e,{shader:Vr,outputs:["color"],outputParams:he}))}}reserveCapacity(){[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].forEach(e=>e.reserveCapacity())}setSize(e,t){this._brightPass.setSize(e,t);for(let a=0;a<=se;a++)this._downsamplePasses[a].setSize(e>>a+1,t>>a+1),this._blurHPasses[a].setSize(e>>a+1,t>>a+1),this._blurVPasses[a].setSize(e>>a,t>>a),a>0&&this._blendPasses[a-1].setSize(e>>a-1,t>>a-1)}setBrightThreshold(e){this._brightPass.setUniform("threshold",e)}setRadius(e){const t=1-Math.max(Math.min(e**.3*.8,.8),0);this._blendPasses.forEach(i=>{i.setUniform("weight1",1-t),i.setUniform("weight2",t)});const a=Math.max(Math.min(e*2,1),.2);[...this._blurHPasses,...this._blurVPasses].forEach(i=>i.setUniform("blurSize",a))}createPass(e){this._brightPass.createPass({colorTex:e});for(let t=0;t<=se;t++)this._downsamplePasses[t].createPass({colorTex:t===0?this._brightPass.getOutput("color"):this._downsamplePasses[t-1].getOutput("color")});for(let t=se;t>=0;t--)this._blurHPasses[t].createPass({colorTex:this._downsamplePasses[t].getOutput("color")}),this._blurVPasses[t].createPass({colorTex:this._blurHPasses[t].getOutput("color")});for(let t=se-1;t>=0;t--)this._blendPasses[t].createPass({colorTex1:t===se-1?this._blurVPasses[se].getOutput("color"):this._blendPasses[t+1].getOutput("color"),colorTex2:this._blurVPasses[t].getOutput("color")})}getOutput(){return this._blendPasses[0].getOutput("color")}getMemoryBytes(){return[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].reduce((e,t)=>e+t.getMemoryBytes(),0)}dispose(){[this._brightPass,...this._downsamplePasses,...this._blurHPasses,...this._blurVPasses,...this._blendPasses].forEach(e=>e.dispose())}}const Jr=new N({name:"jnlmGuide",outputs:["guide"],uniforms:{momentsTex:n.uniform("sampler2D"),catcherMomentsTex:n.uniform("sampler2D")},main:b`
void main(){
ivec2 p=ivec2(gl_FragCoord.xy);
vec4 moments=load_momentsTex(p,0)+load_catcherMomentsTex(p,0);
float n=moments.z;
float mean=moments.x/max(n,1.0);

float variance=n>=2.0
?max(moments.y-n*mean*mean,0.0)/(n*(n-1.0))
:-1.0;
out_guide=vec4(mean,variance,0.0,1.0);
}`}),Yr=new N({name:"jnlmVariance",outputs:["guide"],uniforms:{rawGuideTex:n.uniform("sampler2D")},main:b`
void main(){
ivec2 p=ivec2(gl_FragCoord.xy);
ivec2 size=rawGuideTexRegion();
vec2 center=load_rawGuideTex(p,0).xy;
float oz=0.0;
float kJ=0.0;
float qS=0.0;
float kB=0.0;
for(int dy=-1;dy<=1;dy++){
for(int dx=-1;dx<=1;dx++){
vec2 value=load_rawGuideTex(clamp(p+ivec2(dx,dy),ivec2(0),size-1),0).xy;
qS+=value.x;
kB+=value.x*value.x;
if(value.y>=0.0){
oz+=value.y;
kJ+=1.0;
}
}
}
float variance;
if(center.y>=0.0){
variance=oz/kJ;
}else{
float ox=qS/9.0;
variance=max(kB/9.0-ox*ox,0.0)*9.0/8.0;
}
out_guide=vec4(center.x,variance,0.0,1.0);
}`}),Kr=new N({name:"jnlmFilter",outputs:["color","guide"],defines:{SEARCH_RADIUS:we.searchRadius,PATCH_RADIUS:we.patchRadius,INV_ALBEDO_BANDWIDTH2:(1/we.albedoBandwidth**2).toFixed(6),INV_NORMAL_BANDWIDTH2:(1/we.normalBandwidth**2).toFixed(6)},uniforms:{guideTex:n.uniform("sampler2D"),colorTex:n.uniform("sampler2D"),albedoTex:n.uniform("sampler2D"),normalTex:n.uniform("sampler2D"),shadowCatcherTex:n.uniform("sampler2D"),colorSensitivity:n.uniform("float",Wt),dilation:n.uniform("int",1),decodeInput:n.uniform("bool",0),encodeOutput:n.uniform("bool",0)},main:b`
#define PATCH_SIZE ((2 * PATCH_RADIUS + 1) * (2 * PATCH_RADIUS + 1))

#define VARIANCE_CANCELLATION 1.0

#define CENTER_WEIGHT_MIN 0.01
#define INV_COVERAGE_BANDWIDTH2 ${(1/$i**2).toFixed(6)}

ivec2 imageSize;

vec2 loadGuide(ivec2 p){
return load_guideTex(clamp(p,ivec2(0),imageSize-1),0).xy;
}

vec4 pw(ivec2 p){
vec4 c=load_colorTex(p,0);
if(decodeInput)c.rgb=mix(pow((max(c.rgb,0.0)+0.055)/1.055,vec3(2.4)),
c.rgb/12.92,lessThanEqual(c.rgb,vec3(0.04045)));
return vec4(c.rgb*c.a,c.a);
}

float oE(ivec2 q,vec4 bl,vec3 centerNormal){
vec4 albedo=load_albedoTex(q,0);

vec3 ub=max((albedo.rgb+bl.rgb)*0.5,vec3(${je}));
vec3 nV=(albedo.rgb-bl.rgb)/ub;
float fF=albedo.a-bl.a;
vec3 oq=load_normalTex(q,0).rgb-centerNormal;
return max(
dot(nV,nV)*INV_ALBEDO_BANDWIDTH2
+fF*fF*INV_COVERAGE_BANDWIDTH2,
dot(oq,oq)*INV_NORMAL_BANDWIDTH2
);
}

void main(){
imageSize=guideTexRegion();
ivec2 p=ivec2(gl_FragCoord.xy);
vec4 bl=load_albedoTex(p,0);
vec4 gv=load_normalTex(p,0);
vec3 centerNormal=gv.rgb;

if(gv.a<=0.0&&load_shadowCatcherTex(p,0).r<=0.0){
vec4 c=pw(p);
vec3 rgb=c.rgb/max(c.a,1e-6);
if(encodeOutput)rgb=mix(1.055*pow(max(rgb,0.0),vec3(1.0/2.4))-0.055,
rgb*12.92,lessThanEqual(rgb,vec3(0.0031308)));
out_color=vec4(rgb,c.a);
out_guide=vec4(loadGuide(p),0.0,1.0);
return;
}

vec2 nZ[PATCH_SIZE];
int k=0;
for(int dy=-PATCH_RADIUS;dy<=PATCH_RADIUS;dy++){
for(int dx=-PATCH_RADIUS;dx<=PATCH_RADIUS;dx++){
nZ[k]=loadGuide(p+ivec2(dx,dy)*dilation);
k++;
}
}
float k2=colorSensitivity*colorSensitivity;

vec4 sum=vec4(0.0);
vec3 hQ=max(bl.rgb,vec3(${je}));
vec3 pY=vec3(0.0);
vec3 hs=vec3(0.0);
vec3 iz=vec3(0.0);
float uq=0.0;
float hu=0.0;
float weightSum=0.0;
float maxWeight=0.0;
for(int sy=-SEARCH_RADIUS;sy<=SEARCH_RADIUS;sy++){
for(int sx=-SEARCH_RADIUS;sx<=SEARCH_RADIUS;sx++){
ivec2 q=p+ivec2(sx,sy)*dilation;
if(
(sx==0&&sy==0)||
q.x<0||q.y<0||q.x>=imageSize.x||q.y>=imageSize.y
)continue;
float features=oE(q,bl,centerNormal);
if(features>16.0)continue;

float gP=0.0;
k=0;
for(int dy=-PATCH_RADIUS;dy<=PATCH_RADIUS;dy++){
for(int dx=-PATCH_RADIUS;dx<=PATCH_RADIUS;dx++){
vec2 a=nZ[k];
vec2 b=loadGuide(q+ivec2(dx,dy)*dilation);
float delta=a.x-b.x;
gP+=(delta*delta
-VARIANCE_CANCELLATION*(a.y+min(a.y,b.y)))
/(1e-10+k2*(a.y+b.y));
k++;
}
}
gP/=float(PATCH_SIZE);

float weight=exp(-max(max(gP,0.0),features));
vec2 g=loadGuide(q);

vec3 a=(load_albedoTex(q,0).rgb-bl.rgb)/hQ;
vec4 value=pw(q);
sum+=value*weight;
pY+=a*weight;
hs+=a*a*weight;
iz+=a*value.rgb*weight;
uq+=g.x*weight;
hu+=g.y*weight*weight;
weightSum+=weight;
maxWeight=max(maxWeight,weight);
}
}

vec4 center=pw(p);
vec2 nY=loadGuide(p);
float dZ=max(maxWeight,CENTER_WEIGHT_MIN);
float totalWeight=weightSum+dZ;
vec4 mean=(sum+center*dZ)/totalWeight;

vec3 eV=pY/totalWeight;
vec3 oF=max(hs/totalWeight-eV*eV,vec3(0.0));
vec3 wq=iz/totalWeight-eV*mean.rgb;

vec3 gT=bl.rgb+eV*hQ;
vec3 sU=mean.rgb*hQ/max(gT,vec3(${je}));
vec3 slope=clamp(wq/(oF+vec3(${qi})),vec3(0.0),sU);
vec3 corrected=mean.rgb-slope*eV;
vec4 filtered=vec4(max(corrected,vec3(0.0)),max(mean.a,0.0));
vec3 rgb=filtered.a>1e-6
?filtered.rgb/max(filtered.a,1e-6)
:center.rgb/max(center.a,1e-6);
if(encodeOutput)rgb=mix(1.055*pow(max(rgb,0.0),vec3(1.0/2.4))-0.055,
rgb*12.92,lessThanEqual(rgb,vec3(0.0031308)));
out_color=vec4(rgb,filtered.a);
out_guide=vec4(
(uq+nY.x*dZ)/totalWeight,
(hu+nY.y*dZ*dZ)
/(totalWeight*totalWeight),
0.0,
1.0
);
}`}),Ke={type:R.FLOAT,minFilter:R.NEAREST,magFilter:R.NEAREST};class Qr{_renderer;_guidePass;_variancePass;_filterPasses;constructor(e){this._renderer=e,this._guidePass=new L("jnlmGuide",e,{shader:Jr,outputParams:{guide:Ke}}),this._variancePass=new L("jnlmVariance",e,{shader:Yr,outputParams:{guide:Ke}}),this._filterPasses=[0,1].map(()=>new L("jnlmFilter",e,{shader:Kr,outputParams:{color:{type:R.HALF_FLOAT},guide:Ke}}))}render(e,t){const{width:a,height:i,shape:r}=e;[this._guidePass,this._variancePass,...this._filterPasses].forEach(f=>f.setSize(a,i)),this._guidePass.createPass({momentsTex:e.moments,catcherMomentsTex:e.catcherMoments??this._renderer.emptyTexture}),this._variancePass.createPass({rawGuideTex:this._guidePass.getOutput("guide")});const c=Wt*Math.max(e.strength,.001),s=Math.min(Vi,Math.max(1,Math.round(r.iterations)));let m=this._variancePass.getOutput("guide"),u=e.color;for(let f=0;f<s;f++){const p=this._filterPasses[f%2];p.setDefines({SEARCH_RADIUS:r.searchRadius,PATCH_RADIUS:String(r.patchRadius),INV_ALBEDO_BANDWIDTH2:(1/r.albedoBandwidth**2).toFixed(6),INV_NORMAL_BANDWIDTH2:(1/r.normalBandwidth**2).toFixed(6)}),p.setUniforms({colorSensitivity:c,dilation:ji(f),decodeInput:f===0,encodeOutput:f===s-1}),t&&(f===0&&t.push("Decode:DisplayLinear","Denoise:DisplayLinear"),f===s-1&&t.push("Encode:DisplayEncoded")),p.createPass({guideTex:m,colorTex:u,albedoTex:e.albedo,normalTex:e.normal,shadowCatcherTex:e.shadowCatcher}),m=p.getOutput("guide"),u=p.getOutput("color")}return u}reserveCapacity(){[this._guidePass,this._variancePass,...this._filterPasses].forEach(e=>e.reserveCapacity())}retainOutput(e){this._filterPasses.forEach(t=>t.retainOutput(e))}releaseOutput(e){this._filterPasses.forEach(t=>t.releaseOutput(e))}getMemoryBytes(){return[this._guidePass,this._variancePass,...this._filterPasses].reduce((e,t)=>e+t.getMemoryBytes(),0)}dispose(){[this._guidePass,this._variancePass,...this._filterPasses].forEach(e=>e.dispose())}}function eo(o,e,t){let a=(d,h,_)=>{},i=!1,r=0,l=!1,c=0;const s=new dr(o);let m,u,f=0,p=32,x,S=0,v=!0,g=!1,E=!1,y=1,T=1,z=1,j=1;const W={};let A,X=0,ie=!1,I,re=!1,q=21,G=0,B=1,ye=.6,ue=wt(),U="final",Fe=er,ot=performance.now(),Se=0;const ne=Qi();let Ee=1;const $=Ji(o.gl);$.setDesiredMsPerTile(q);const w=new Gr(o);let Z;const H=t.get("composePass",()=>new L("compose",o,{shader:$r,outputs:["color"],outputParams:{color:{type:R.UNSIGNED_BYTE}}}));H.setUniforms({...ue,shadowCatcherColor:ne,shadowCatcherAlpha:Ee,shadowCatcherEnabled:0,bloomIntensity:0,outputMode:0,sRGBOutput:1});const le=t.get("outputPass",()=>new L("output",o,{shader:Xr,outputs:["color"]}));le.setRenderToScreen();const Ae=t.get("image copy",()=>new ur(o)),st=Ae.readFrameBuffer;let nt,J,Y,K=!1,Te=!1,me;function Kt(d){const h=f+c,_=Bt(h,2)-.5,C=Bt(h,3)-.5;e.setJitter(_/y,C/T)}function Qt(d,h){if(e.setSampleCount(f+c),e.setSampleSequenceOffset(c),Kt(),e.hasDispersion())if(A?.dispersionWavelengths===1)e.setSpectralChannel(1),e.createPass(d,h);else if(e.hasSharedSpectralPrefix())e.setSpectralChannel(1),e.createPass(d,h);else for(let _=1;_<=3;_++)e.setSpectralChannel(_),e.createPass(d&&_===1,h,_>1);else e.setSpectralChannel(0),e.createPass(d,h)}function Pe(d=!1,h=!1){h&&(X=f,ie=e.hasShadowCatcher());const _=Ct(U);if(_&&f===0){if(!A?.aovs?.includes(_))throw new Error(`AOV ${_} is not enabled`);if(!s.samples)return;I=Ae.copy(s.visualize(_,Fe),y,T,I),re=!1;return}if(X===0)return;h&&(w.setSampleCount(f),w.createPass(e)),H.setSize(y,T),H.setUniforms({...ue,shadowCatcherColor:ne,shadowCatcherAlpha:Ee});const C=w.getOutput("color"),O=G>0,k=f<10||f%10>0,D=t.get("bloom state",()=>({owner:void 0,settings:"",dispose(){}})),ft=`${B}/${ye}`,ra=O&&f>=10&&(!k||D.owner!==W||D.settings!==ft);let dt=G;if(ra?(Z||=t.get("bloom",()=>new Zr(o)),Z.setSize(y,T),D.owner=W,D.settings=ft,Z.setBrightThreshold(B),Z.setRadius(ye),u?.push("Bloom:SceneLinear"),Z.createPass(C)):O&&f<10&&(dt=0),H.setUniforms({bloomIntensity:dt,shadowCatcherEnabled:+ie,outputMode:U==="shadow"?1:0}),u?.push("Compose:DisplayEncoded"),H.createPass({colorTex:C,foregroundTex:w.getOutput("foreground"),catcherBackgroundTex:w.getOutput("catcherBackground"),shadowCatcherTex:w.getOutput("shadowCatcher"),bloomTex:O&&Z?Z.getOutput():o.emptyTexture}),J){nt??=t.get("jnlm",()=>new Qr(o));const oa=nt.render({width:y,height:T,moments:e.getOutput("moments"),catcherMoments:e.hasShadowCatcher()?e.getOutput("catcherMoments"):void 0,color:H.getOutput("color"),albedo:w.getOutput("albedo"),normal:w.getOutput("normal"),shadowCatcher:w.getOutput("shadowCatcher"),strength:J.strength,shape:J.shape},u);Y=Ae.copy(oa,y,T,Y),K=!0,J=void 0}let Me=U==="final"&&K&&Y||H.getOutput("color");if(_){if(!A?.aovs?.includes(_))throw new Error(`AOV ${_} is not enabled`);Me=s.visualize(_,Fe)}else U==="normal"||U==="albedo"?(u?.push("AOV:Raw"),Me=w.getOutput(U)):U==="shadowCatcher"&&(u?.push("AOV:Raw"),Me=w.getOutput("shadowCatcher"));I=Ae.copy(Me,y,T,I),re=U==="final"&&K&&!!Y}function ea(d){const h=performance.now(),_=S,C=$;Lt(()=>{p=Math.max(performance.now()-h-Se,Se>0?16:8),Se=0,_===S&&C===$&&!v&&(x=d&&o.isAllProgramCompiled()?p:void 0)})}function ta(d,h){if(e.isInvalid()||g)return!1;if(!o.isAllProgramCompiled()||(e.setCamera(d),m=d,!e.preparePrograms()))return!0;const _=v;if(_&&s.reset(),A?.aovs?.length&&!e.prepareAovs(s,d,y,T,A.aovs))return!0;if(_&&(S++,x=void 0,e.setCamera(d),$.reset(),f=0,v=!1),f>=h)return Pe(!0),!1;(!Te||_)&&(K=!1),ea(!_);const C=f;let O=$.nextTile(x);r>0&&O.isFirstTile&&O.isLastTile?O.samplesPerFrame=r:(!i||!(O.isFirstTile&&O.isLastTile))&&(O.samplesPerFrame=1);try{for(let k=0;k<O.samplesPerFrame&&f<h;k++)Qt(f===0&&O.isFirstTile,{x:O.x,y:O.y,width:O.tileWidth,height:O.tileHeight}),O.isLastTile&&f++;f!==C&&A?.aovs?.length&&e.renderAovs(s,d,y,T,Math.max(f,s.samples),A.aovSamples??16,A.aovs,c),f!==C&&(!l||f>=h)&&Pe(f>=h,!0)}catch(k){return console.error(k),g=!0,!1}return f!==C&&a(f,C===0,p),!o.isAllProgramCompiled()}function aa(){e.useTarget(W);const d=1,h=Math.max(1,Math.round(z*d)),_=Math.max(1,Math.round(j*d));e.setSize(h,_,z/j,me),!(h===y&&_===T)&&(y=h,T=_,$.setSize(y,T),w.setSize(y,T),H.setSize(y,T),Z?.setSize(y,T),f=0,X=0,v=!0)}function lt(d,h,_){d=Math.max(1,_?.fullWidth??d),h=Math.max(1,_?.fullHeight??h),!(d===z&&h===j&&_===me)&&(me=_,z=d,j=h,le.setSize(z,j),aa(),f=0,v=!0)}function ct(){document.hidden?ot=performance.now():Se=performance.now()-ot}typeof document<"u"&&document.addEventListener("visibilitychange",ct);function ia(){e.useTarget(W),e.setSize(y,T,z/j,me),A&&(e.setQuality(A),e.setClamping(A.clamping),e.setTransmissiveOutputAlphaMin(A.transmissiveOutputAlphaMin),e.setReflectedMetalGuides(!!A.reflectedMetalGuides),e.setBevelSamples(A.bevelSamples),e.setSamplingPattern(A.samplingPattern,A.maxSamples))}return{invalidateDenoisedOutput(){J=void 0,K=!1,Te=!1},synchronizeBackground(){},configure(d){if(d.aovs?.length&&(!Number.isInteger(d.aovSamples??16)||(d.aovSamples??16)<1))throw new RangeError("aovSamples must be a positive integer");const h=ce(A?.aovs??[]),_=ce(d.aovs??[]);(h!==_||A?.aovSamples!==d.aovSamples)&&(s.samples=0),A={...d,aovs:[...d.aovs??[]]};const C=Ct(U);C&&!d.aovs?.includes(C)&&(U="final"),h&&!_&&(s.dispose(),s.history.clear(),s.width=s.height=0,s.reset()),q=Math.max(1,d.timeBudgetMs),i=d.batchSamples,$.setDesiredMsPerTile(q),$.setMaxTiles(d.maxTiles)},activate:ia,canCompleteSampleWithin(d){return p<=d},getOutputTexture(){},applyPostProcesses(){},get presentationComplete(){return!!I},get presentationDenoised(){return re},present(){if(!I)return;le.setSize(o.canvas.width,o.canvas.height);const d=me,h=d?.crop;le.setUniform("sourceRect",d&&h?[h.width/y,h.height/T,(d.x+h.x)/y,(d.y+d.height-h.y-h.height)/T]:[1,1,0,0]),le.setUniform("denoisedPercent",0),le.createPass({colorTex:I,colorDenoisedTex:I})},getMemory(){return{width:y,height:T,bytes:s.bytes+e.getTargetMemoryBytes(W)+w.getMemoryBytes()+(I?.getMemoryBytes()??0)+(Y?.getMemoryBytes()??0)}},isFirstFrame:()=>v,restartSamples(d=!1){s.reset(),$.reset(),v=!0,f=0,K=!1,Te=!1},performDenoise(d){return d.kind!=="jnlm"?Promise.reject(new Error("This denoiser requires WebGPU.")):v||f<1?Promise.resolve(!1):(U!=="final"&&U!=="shadow"||(J=d.denoiser,Pe(!0)),Promise.resolve(!0))},cancelDenoise(){J=void 0},setPreserveDenoisedOutput(d){Te=d},trace:ta,drawPostProcess:()=>Pe(!0),setSize:lt,setToneMappingParams(d){const h=wt(d);return Ki(h,ue)?!1:(ue=h,H.setUniforms(ue),!0)},setOfflineRenderOptions(d){r=Math.max(0,Math.round(d.samplesPerBatch)),l=d.deferPostProcess,c=Math.max(0,Math.round(d.sampleSequenceOffset))},setVarianceMoments(d){},setAdaptiveSamplingTargets(d){},async prepareOfflineAdaptiveSampling(d){},getTotalSamplesRendered:()=>f,_displayParity(){return{record(d){u=d},load(d){lt(d.width,d.height),K=!1,J=void 0;const h=k=>new M({width:d.width,height:d.height,source:{data:k,width:d.width,height:d.height},type:R.FLOAT,minFilter:R.NEAREST,magFilter:R.NEAREST}),_=Float32Array.from({length:d.width*d.height*4},(k,D)=>D%4===3?d.moments[Math.floor(D/4)*4+2]:d.shadow[Math.floor(D/4)*8+D%4]),C=Float32Array.from(_,(k,D)=>d.shadow[Math.floor(D/4)*8+4+D%4]),O={color:h(d.color),albedo:h(d.albedo),normal:h(d.normal),moments:h(Float32Array.from(d.moments,(k,D)=>D%4===2?d.samples:k)),shadowCatcher:h(_),catcherBackground:h(C),catcherMoments:h(d.moments)};e._loadDiagnosticAccumulation(O,d.catcher),f=X=d.samples,ie=d.catcher,v=!1,w.setSize(y,T),w.setSampleCount(f),w.createPass(e)}}},getDiagnostics:()=>({...e.getDiagnostics(),shaderCompilation:o.getShaderCompilationDiagnostics()}),flushDiagnostics:async()=>{},setShadowCatcherParams(d,h){const _=d[0]!==ne[0]||d[1]!==ne[1]||d[2]!==ne[2]||h!==Ee;return _&&(Yi(ne,d),Ee=h,H.setUniform("shadowCatcherColor",d),H.setUniform("shadowCatcherAlpha",h)),_},setBloomParams({intensity:d,threshold:h,radius:_}){const C=d!==G||h!==B||_!==ye;return G=d,B=h,ye=_,C},setOnSampleRendered(d){a=d},setAovDisplayOptions(d){Fe={...d,depthRange:[...d.depthRange]}},setOutput(d){return U===d?!1:(U=d,!0)},async readPresentation(){if(!I)throw new Error("Render has no complete image.");st.bind(o,[I]);const d=I.width,h=I.height;return{width:d,height:h,data:_e(o.gl,d,h,I.isByteEncoded)}},aovReady(d){return!!A?.aovs?.includes(d)&&s.samples>0},getAovSamples(){return s.samples},restartAovs(){s.reset()},refineAovs(d,h=f){return h<1||!A?.aovs?.length?!0:(e.setCamera(d),m=d,e.renderAovs(s,d,y,T,h,A.aovSamples??16,A.aovs,c))},async readAov(d){if(!A?.aovs?.includes(d)||!m||f<1&&s.samples<1)throw new Error("AOV output is not ready");for(e.setCamera(m);!e.renderAovs(s,m,y,T,Math.max(f,s.samples),A.aovSamples??16,A.aovs,c);){if(E||o.gl.isContextLost())throw new Error("AOV compilation was interrupted");await new Promise(h=>Lt(()=>h()))}return s.read(d)},async readOutput(d){d==="denoised"&&(!Y||!K)&&(d="hdr");const h=d==="denoised"?Y:w.getOutput(d==="hdr"?"color":d);return st.bind(o,[h]),{data:_e(o.gl,y,T,d==="albedo"||d==="normal"),width:y,height:T}},dispose(){E||(E=!0,typeof document<"u"&&document.removeEventListener("visibilitychange",ct),s.dispose(),e.releaseTarget(W),w.dispose(),I?.dispose(o.gl),Y?.dispose(o.gl))}}}function oo(o){const e=new Hr(o),t=new Zi;return Xi(e,()=>eo(o,e,t),!0,t)}export{oo as makeWebGLRenderTargets};
