import{bO as C,bu as E,bv as h,bw as R,bx as D,br as W,bt as G,bP as N,bs as U}from"./mutracer-ByY8xMFu.js";import"./devlog-C8qsP1v-.js";function b(a,r,e){return a==="textures"?`@group(0)@binding(${r})var ${e}:texture_2d<f32>;`:`@group(0)@binding(${r})var<storage,read> ${e}:array<vec4f>;`}function c(a,r,e){return a==="textures"?`textureLoad(${r}, ${e},0)`:`${r}[gW(${e})]`}function q(a,r,e,o){const i=new ArrayBuffer(16);return new Uint32Array(i,0,2).set([a,r]),new Float32Array(i,8,2).set([W*Math.max(e,.001),G(o)]),i}const t=8,v=`
struct JNLMParams{
size:vec2u,
colorSensitivity:f32,

dilation:f32,
}
@group(0)@binding(0)var<uniform>params:JNLMParams;
`,V=`
${v}
${C}
@group(0)@binding(1)var<storage,read>accumulation:array<ShadowCatcherAccumulation>;
@group(0)@binding(2)var<storage,read>normalBuffer:array<vec4f>;
@group(0)@binding(3)var<storage,read_write>rawGuide:array<vec2f>;

@compute@workgroup_size(${t}, ${t},1)
fn main(@builtin(global_invocation_id)id:vec3u){
let size=params.size;
if(id.x>=size.x||id.y>=size.y){return;}
let uS=id.x+(size.y-1u-id.y)*size.x;
let n=normalBuffer[uS].a;
let moments=accumulation[uS].moments;
let mean=moments.x/max(n,1.0);

var variance=-1.0;
if(n>=2.0){
variance=max(moments.y-n*mean*mean,0.0)/(n*(n-1.0));
}
rawGuide[id.x+id.y*size.x]=vec2f(mean,variance);
}
`,H=`
${v}
@group(0)@binding(1)var<storage,read>rawGuide:array<vec2f>;
@group(0)@binding(2)var<storage,read_write>guide:array<vec2f>;

@compute@workgroup_size(${t}, ${t},1)
fn main(@builtin(global_invocation_id)id:vec3u){
let size=params.size;
if(id.x>=size.x||id.y>=size.y){return;}
let center=rawGuide[id.x+id.y*size.x];
var oz=0.0;
var kJ=0.0;
var qS=0.0;
var kB=0.0;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let q=clamp(vec2i(id.xy)+vec2i(dx,dy),vec2i(0),vec2i(size)-1);
let value=rawGuide[u32(q.x)+u32(q.y)*size.x];
qS+=value.x;
kB+=value.x*value.x;
if(value.y>=0.0){
oz+=value.y;
kJ+=1.0;
}
}
}
var variance:f32;
if(center.y>=0.0){
variance=oz/kJ;
}else{
let ox=qS/9.0;
variance=max(kB/9.0-ox*ox,0.0)*9.0/8.0;
}
guide[id.x+id.y*size.x]=vec2f(center.x,variance);
}
`;function J(a="textures"){return`
${v}
@group(0)@binding(1)var colorTex:texture_2d<f32>;
@group(0)@binding(2)var<storage,read_write>outColor:array<vec4f>;
${a==="buffers"?`${C}
@group(0)@binding(3)var<storage,read>normalAccumulation:array<vec4f>;
@group(0)@binding(4)var<storage,read_write>normal:array<vec4f>;
@group(0)@binding(5)var<storage,read>shadowAccumulation:array<ShadowCatcherAccumulation>;
@group(0)@binding(6)var<storage,read_write>shadow:array<vec4f>;
@group(0)@binding(7)var albedoTex:texture_2d<f32>;
@group(0)@binding(8)var<storage,read_write>albedo:array<vec4f>;`:""}

@compute@workgroup_size(${t}, ${t},1)
fn main(@builtin(global_invocation_id)id:vec3u){
if(id.x>=params.size.x||id.y>=params.size.y){return;}
outColor[id.x+id.y*params.size.x]=textureLoad(colorTex,vec2i(id.xy),0);
${a==="buffers"?`  let index=id.x+id.y*params.size.x;
let uS=id.x+(params.size.y-1u-id.y)*params.size.x;
let n=normalAccumulation[uS];
let samples=max(n.a,1.0);
normal[index]=vec4f(n.rgb/samples*0.5+0.5,select(0.0,1.0,dot(n.rgb,n.rgb)>0.1));
shadow[index]=shadowAccumulation[uS].mask/samples;
albedo[index]=textureLoad(albedoTex,vec2i(id.xy),0);`:""}
}
`}const O=J();function k({searchRadius:a,patchRadius:r,albedoBandwidth:e,normalBandwidth:o}=E,i="textures"){const n=(2*r+1)**2;return`
${v}
@group(0)@binding(1)var<storage,read>guide:array<vec2f>;
@group(0)@binding(2)var<storage,read>color:array<vec4f>;
${b(i,3,"albedoTex")}
${b(i,4,"normalTex")}
@group(0)@binding(5)var<storage,read_write>outColor:array<vec4f>;
@group(0)@binding(6)var<storage,read_write>outGuide:array<vec2f>;
${b(i,7,"shadowCatcherTex")}

const SEARCH_RADIUS= ${a};
const PATCH_RADIUS= ${r};
const PATCH_SIZE= ${n};

const VARIANCE_CANCELLATION=1.0;

const INV_ALBEDO_BANDWIDTH2= ${(1/e**2).toFixed(6)};
const INV_COVERAGE_BANDWIDTH2= ${(1/D**2).toFixed(6)};
const INV_NORMAL_BANDWIDTH2= ${(1/o**2).toFixed(6)};

const CENTER_WEIGHT_MIN=0.01;

fn gW(p:vec2i)->u32{
let q=clamp(p,vec2i(0),vec2i(params.size)-1);
return u32(q.x)+u32(q.y)*params.size.x;
}

fn oE(q:vec2i,bl:vec4f,centerNormal:vec3f)->f32{
let albedo= ${c(i,"albedoTex","q")};

let ub=max((albedo.rgb+bl.rgb)*0.5,vec3f(${h}));
let nV=(albedo.rgb-bl.rgb)/ub;
let fF=albedo.a-bl.a;
let oq= ${c(i,"normalTex","q")}.rgb-centerNormal;
return max(
dot(nV,nV)*INV_ALBEDO_BANDWIDTH2
+fF*fF*INV_COVERAGE_BANDWIDTH2,
dot(oq,oq)*INV_NORMAL_BANDWIDTH2
);
}

fn premultiplied(c:vec4f)->vec4f{
return vec4f(c.rgb*c.a,c.a);
}

@compute@workgroup_size(${t}, ${t},1)
fn main(@builtin(global_invocation_id)id:vec3u){
let size=vec2i(params.size);
let p=vec2i(id.xy);
if(p.x>=size.x||p.y>=size.y){return;}
let step=i32(params.dilation);
let bl= ${c(i,"albedoTex","p")};
let gv= ${c(i,"normalTex","p")};
let centerNormal=gv.rgb;
let index=gW(p);

if(gv.a<=0.0&& ${c(i,"shadowCatcherTex","p")}.r<=0.0){
outColor[index]=color[index];
outGuide[index]=guide[index];
return;
}

var nZ:array<vec2f,PATCH_SIZE>;
var k=0;
for(var dy=-PATCH_RADIUS;dy<=PATCH_RADIUS;dy++){
for(var dx=-PATCH_RADIUS;dx<=PATCH_RADIUS;dx++){
nZ[k]=guide[gW(p+vec2i(dx,dy)*step)];
k++;
}
}
let k2=params.colorSensitivity*params.colorSensitivity;

var sum=vec4f(0.0);
let hQ=max(bl.rgb,vec3f(${h}));
var pY=vec3f(0.0);
var hs=vec3f(0.0);
var iz=vec3f(0.0);
var uq=0.0;
var hu=0.0;
var weightSum=0.0;
var maxWeight=0.0;
for(var sy=-SEARCH_RADIUS;sy<=SEARCH_RADIUS;sy++){
for(var sx=-SEARCH_RADIUS;sx<=SEARCH_RADIUS;sx++){
let q=p+vec2i(sx,sy)*step;
if(
(sx==0&&sy==0)||
q.x<0||q.y<0||q.x>=size.x||q.y>=size.y
){continue;}

let features=oE(q,bl,centerNormal);
if(features>16.0){continue;}

var gP=0.0;
k=0;
for(var dy=-PATCH_RADIUS;dy<=PATCH_RADIUS;dy++){
for(var dx=-PATCH_RADIUS;dx<=PATCH_RADIUS;dx++){
let a=nZ[k];
let b=guide[gW(q+vec2i(dx,dy)*step)];
let delta=a.x-b.x;
gP+=(delta*delta
-VARIANCE_CANCELLATION*(a.y+min(a.y,b.y)))
/(1e-10+k2*(a.y+b.y));
k++;
}
}
gP/=f32(PATCH_SIZE);

let weight=exp(-max(max(gP,0.0),features));
let index=gW(q);
let c=color[index];
let g=guide[index];

let a=(${c(i,"albedoTex","q")}.rgb-bl.rgb)/hQ;
let value=premultiplied(c);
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

let center=color[index];
let nY=guide[index];
let dZ=max(maxWeight,CENTER_WEIGHT_MIN);
let totalWeight=weightSum+dZ;
let CG=premultiplied(center);
let mean=(sum+CG*dZ)/totalWeight;

let eV=pY/totalWeight;
let oF=max(hs/totalWeight-eV*eV,vec3f(0.0));
let wq=iz/totalWeight-eV*mean.rgb;

let gT=bl.rgb+eV*hQ;
let sU=mean.rgb*hQ/max(gT,vec3f(${h}));
let slope=clamp(wq/(oF+vec3f(${R})),vec3f(0.0),sU);
let corrected=mean.rgb-slope*eV;
let filtered=vec4f(max(corrected,vec3f(0.0)),max(mean.a,0.0));
let rgb=select(
center.rgb,
filtered.rgb/max(filtered.a,1e-6),
filtered.a>1e-6
);
outColor[index]=vec4f(rgb,filtered.a);
outGuide[index]=vec2f(
(uq+nY.x*dZ)/totalWeight,
(hu+nY.y*dZ*dZ)
/(totalWeight*totalWeight)
);
}
`}const w=U;class Y{_device;_paramsBuffers=[];_guidePipeline;_variancePipeline;_loadColorPipeline;_filterPipeline;_filterShapeKey="";_guides=[];_colors=[];_width=0;_height=0;constructor(r){this._device=r;for(let e=0;e<=w;e++)this._paramsBuffers.push(r.createBuffer({label:"JNLM params",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));this._guidePipeline=this._createPipeline("JNLM guide",V),this._variancePipeline=this._createPipeline("JNLM variance",H),this._loadColorPipeline=this._createPipeline("JNLM load color",O)}_createPipeline(r,e){return N(this._device).createComputePipeline({label:r,layout:"auto",compute:{module:N(this._device).createShaderModule({label:r,code:e}),entryPoint:"main"}})}_getFilterPipeline(r){const e=JSON.stringify(r);return(!this._filterPipeline||e!==this._filterShapeKey)&&(this._filterPipeline=this._createPipeline("JNLM filter",k(r)),this._filterShapeKey=e),this._filterPipeline}reserveCapacity(){}_ensureBuffers(r,e){if(r<=this._width&&e<=this._height&&this._colors.length)return;r=Math.max(r,this._width),e=Math.max(e,this._height),this._destroyBuffers();const o=r*e,i=(n,_)=>this._device.createBuffer({label:n,size:o*_,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC});this._guides=[i("JNLM guide A",8),i("JNLM guide B",8)],this._colors=[i("JNLM color A",16),i("JNLM color B",16)],this._width=r,this._height=e}_destroyBuffers(){for(const r of[...this._guides,...this._colors])r.destroy();this._guides=[],this._colors=[]}encode(r,e){const{width:o,height:i,shape:n}=e;this._ensureBuffers(o,i);const _=Math.min(Math.max(Math.round(n.iterations),1),w);this._paramsBuffers.forEach((s,u)=>{const p=q(o,i,e.strength,Math.max(u-1,0));this._device.queue.writeBuffer(s,0,p)});const T=this._device,y=this._getFilterPipeline(n),f=(s,u,p)=>T.createBindGroup({layout:s.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:u}},...p.map(($,M)=>({binding:M+1,resource:$}))]}),[A,m]=this._guides,[S,L]=this._colors,x=this._paramsBuffers[0],P=[[this._guidePipeline,f(this._guidePipeline,x,[{buffer:e.accumulation},{buffer:e.normalAccumulation},{buffer:m}])],[this._variancePipeline,f(this._variancePipeline,x,[{buffer:m},{buffer:A}])],[this._loadColorPipeline,f(this._loadColorPipeline,x,[e.color.createView(),{buffer:S}])]],I=e.albedo.createView(),B=e.normal.createView(),z=e.shadowCatcher.createView();let d=[A,m],l=[S,L];for(let s=1;s<=_;s++)P.push([y,f(y,this._paramsBuffers[s],[{buffer:d[0]},{buffer:l[0]},I,B,{buffer:l[1]},{buffer:d[1]},z])]),d=[d[1],d[0]],l=[l[1],l[0]];const g=r.beginComputePass({label:"JNLM denoise"});for(const[s,u]of P)g.setPipeline(s),g.setBindGroup(0,u),g.dispatchWorkgroups(Math.ceil(o/t),Math.ceil(i/t));return g.end(),l[0]}getMemoryBytes(){return[...this._paramsBuffers,...this._guides,...this._colors].reduce((r,e)=>r+e.size,0)}dispose(){for(const r of this._paramsBuffers)r.destroy();this._destroyBuffers()}}export{t as JNLM_WORKGROUP_SIZE,Y as WGPUJNLMDenoisePass,k as createJNLMFilterWGSL,V as jnlmGuideWGSL,O as jnlmLoadColorWGSL,H as jnlmVarianceWGSL};
