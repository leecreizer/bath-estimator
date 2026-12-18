import{c7 as U,c8 as I,c9 as D,ca as E,cb as B,cc as _,cd as G,ce as M,cf as R,cg as y,ch as O,ci as A,cj as N,ck as z,cl as L,cm as k,cn as W,co as $,cp as j,cq as q,cr as F,cs as K,ct as H,cu as Y,$ as V,cv as X,cw as p,cx as Q,cy as J,cz as Z,cA as S}from"./mutracer-ByY8xMFu.js";import{cB as fe,cC as pe}from"./mutracer-ByY8xMFu.js";import"./devlog-C8qsP1v-.js";const ee=`
fn mU(index:u32,value:f32){
if(!(value>0.0)||!(value<3.402823e38)){return;}
var previous=atomicLoad(&splats[index]);
loop{
let sum=bitcast<f32>(previous)+value;
let Dn=bitcast<u32>(sum);
let result=atomicCompareExchangeWeak(&splats[index],previous,Dn);
if(result.exchanged){break;}
previous=result.old_value;
}
}
`,te=`
fn causticAdjoint(view:vec3f,Df:vec3f,shading:vec3f,geometric:vec3f)->f32{
let jY=abs(dot(view,shading)*dot(Df,geometric));
let denominator=abs(dot(view,geometric)*dot(Df,shading));
if(denominator==0.0){return 0.0;}
return jY/denominator;
}
`,w=112,ie=o=>`
fn gu(dim:u32)->f32{
return ${o?"sample1D(dim)":"EPS + (1.0 - 2.0 * EPS) * sample1D(dim)"};
}
fn iT(dim:u32)->vec2f{
return ${o?"sample2D(dim)":"EPS + (1.0 - 2.0 * EPS) * sample2D(dim)"};
}
`;function ue(o,e,t,i="lightTracing",r="",n=!0,a=!1,s=!1,c=!1,m=!1,u={},l=!1){const d=!!o.HAS_VOLUMES,f=!!o.USE_ANISOTROPY_DIRECTIONS||!!o.USE_COAT_NORMAL_FRAMES,h=!!o.USE_COAT_NORMAL_FRAMES;return(c?`enable wgpu_binding_array;
`:"")+U(o,!0)+`
${Object.keys(N).map(v=>`const ${v} = ${!!o[v]};`).join(`
`)}
${I}
${z({hasVolumes:d,materialHooks:u,independentTextures:c,compactVertices:s,analyticLightStorage:m,hasAnisotropyDirections:f,hasCoatNormals:h,caustics:!0})}
${D}
${L({materialHooks:u,independentTextures:c,hasAnisotropyDirections:f,hasCoatNormals:h,caustics:!0})}
${k({materialHooks:u,perInstanceBounds:a,compactVertices:s,hasDisplacement:t,blasLayoutMask:e,hasAnisotropyDirections:f,hasCoatNormals:h,sceneIntersections:r})}
${E}
${B}
${_}
${G}
${M}
${W(f,h,u)}
${$(l)}
${j.replace(/\b(?:USE_BACKGROUND|USE_BACKGROUND_MAP|USE_GROUNDED_BACKGROUND)\b/g,v=>`((rtUniform.backgroundFlags& ${{USE_BACKGROUND:1,USE_BACKGROUND_MAP:2,USE_GROUNDED_BACKGROUND:4}[v]})!=0)`)}
${q(!1,!1)}${d?F(K(o))+H:""}
${te}
struct CausticLightUniform{
casterSphere:vec4f,
viewProjection:mat4x4f,
photonCount:u32,
batch:u32,
mnee:u32,
cameraScale:f32,
casterCount:u32,
choiceCount:u32,
orthographic:u32,
experiments:u32,
}
@group(3)@binding(0)var<uniform>caustic:CausticLightUniform;
${i==="lightTracing"?"@group(3) @binding(1) var<storage,read_write> splats: array<atomic<u32>>;":`${R}
@group(3)@binding(1)var photons:texture_storage_2d<rgba32uint,write>;
@group(3)@binding(3)var photonDirections:texture_storage_2d<r32uint,write>;
fn photonStore(i:u32,value:vec4u){
let width=textureDimensions(photons).x;
textureStore(photons,vec2i(vec2u(i%width,i/width)),value);
}
fn tX(i:u32,value:u32){
let buckets=min(${y}u,1u<<(32u-countLeadingZeros(max(256u,caustic.photonCount*2u)-1u)));
let index=8u+buckets*4u+caustic.photonCount*2u+i;
let width=textureDimensions(photonDirections).x;
textureStore(photonDirections,vec2i(vec2u(index%width,index/width)),vec4u(value));
}
`}
@group(3)@binding(2)var causticDistribution:texture_2d<f32>;

${ie(n)}
fn qG(i:u32)->vec4f{
let width=textureDimensions(causticDistribution).x;
return textureLoad(causticDistribution,vec2i(vec2u(i%width,i/width)),0);
}
fn dT(i:u32)->vec4f{
return qG(i);
}

var<private>mJ:vec3f;
var<private>causticEmissionAreaPdf:f32;
fn mT(origin:vec3f,position:vec3f,normal:vec3f,emission:vec3f,area:f32,pmf:f32,result:ptr<function,LightSampleRec>){
mJ=position;
causticEmissionAreaPdf=pmf/max(area,1e-20);
let offset=position-origin;
(*result).dist=length(offset);
(*result).direction=offset/max((*result).dist,1e-20);
(*result).normal=normal;
(*result).emission=emission;
(*result).pdf=pmf;
}
fn wn(origin:vec3f,rnd:vec3f,result:ptr<function,LightSampleRec>){
causticEmissionAreaPdf=0.0;
(*result).pdf=0.0;
(*result).sourceType=0u;
(*result).isDelta=false;
if(caustic.choiceCount==0u){
return;
}
let scaled=rnd.z*f32(caustic.choiceCount);
let column=min(u32(scaled),caustic.choiceCount-1u);
let entry=qG(caustic.casterCount+column*2u);
let selected=select(bitcast<u32>(entry.y),column,fract(scaled)<entry.x);
let choice=bitcast<vec4u>(qG(caustic.casterCount+selected*2u));
let pmf=qG(caustic.casterCount+selected*2u+1u).x;
(*result).sourceIndex=choice.w;
if(choice.z==1u){
(*result).sourceType=0u;
jE(rnd.xy,result);
(*result).pdf*=pmf;
}
else if(choice.z==2u){
(*result).sourceType=2u;
var light=analyticLights[choice.w];
let kind=i32(light.litType);
if(kind==RECT_LIGHT){
let position=light.position+light.u*(rnd.x-.5)+light.v*(rnd.y-.5);
mT(origin,position,normalize(cross(light.u,light.v)),light.emission,light.area,pmf,result);
(*result).isDelta=light.radiusOrSpread<=.001;
bE(light,position,light.position-.5*(light.u+light.v),result);
}
else if((kind==SPHERE_LIGHT||kind==SPOT_LIGHT)&&light.radiusOrSpread>0.0){
let z=1.0-2.0*rnd.x;
let dS=sqrt(max(0.0,1.0-z*z));
let normal=vec3f(dS*cos(TWOPI*rnd.y),dS*sin(TWOPI*rnd.y),z);
mT(origin,light.position+light.radiusOrSpread*normal,normal,light.emission,light.area,pmf,result);
}
else{
light.selectionPmf=1.0;
sampleAnalyticLight(light,origin,rnd.xy,result);
(*result).pdf*=pmf;
}
}
else{
(*result).sourceType=1u;
let triangle=getEmissiveTriangle(i32(choice.w));
let u=sqrt(rnd.x);
let bary=vec3f(1.0-u,u*(1.0-rnd.y),u*rnd.y);
let position=bary.x*triangle.p0+bary.y*triangle.p1+bary.z*triangle.p2;
let normal=normalize(cross(triangle.p1-triangle.p0,triangle.p2-triangle.p0));
let uv=bary.x*triangle.uv0+bary.y*triangle.uv1+bary.z*triangle.uv2;
let uv1=bary.x*triangle.secondaryUv0+bary.y*triangle.secondaryUv1+bary.z*triangle.secondaryUv2;
mT(origin,position,normal,getMaterialEmission(i32(triangle.materialIndex),uv,uv1),triangle.area,pmf,result);
}
(*result).selectionPmf=pmf;
}
fn nM(s:vec4f,origin:vec3f)->f32{
let distanceSquared=dot(s.xyz-origin,s.xyz-origin);
return select(-1.0,sqrt(max(0.0,1.0-s.w*s.w/distanceSquared)),distanceSquared>s.w*s.w);
}

fn eo(s:vec4f)->f32{
if((caustic.experiments&2u)==0u){return 1.0;}
let rK=caustic.viewProjection*vec4f(s.xyz,1.0);
let m=caustic.viewProjection;
let extent=s.w*max(length(vec3f(m[0].x,m[1].x,m[2].x)),length(vec3f(m[0].y,m[1].y,m[2].y)));
if(rK.w<=0.0||abs(rK.x)>rK.w+extent||abs(rK.y)>rK.w+extent){return.05;}
return.05+min(1.0,extent*extent/max(rK.w*rK.w,1e-20));
}
fn yo(origin:vec3f,rnd:vec3f,pdf:ptr<function,f32>,kb:ptr<function,f32>)->vec3f{
var total=0.0;
for(var i=0u;i<caustic.casterCount;i++){
total+=(1.0-nM(dT(i),origin))*eo(dT(i));
}
var choice=rnd.z*total;
var selected=dT(0u);
for(var i=0u;i<caustic.casterCount;i++){
let sphere=dT(i);
selected=sphere;
choice-=(1.0-nM(sphere,origin))*eo(sphere);
if(choice<=0.0){
break;
}
}
*kb=selected.w;
let offset=selected.xyz-origin;
let axis=normalize(select(vec3f(0.0,0.0,1.0),offset,dot(offset,offset)>1e-20));
let cosine=mix(1.0,nM(selected,origin),rnd.x);
let BD=sqrt(max(0.0,1.0-cosine*cosine));
var t:vec3f;
var b:vec3f;
sampling_orthonormal_basis(axis,&t,&b);
let direction=axis*cosine+(t*cos(TWOPI*rnd.y)+b*sin(TWOPI*rnd.y))*BD;

var overlaps=0.0;
for(var i=0u;i<caustic.casterCount;i++){
let sphere=dT(i);
let c=nM(sphere,origin);
if(c<0.0||dot(normalize(sphere.xyz-origin),direction)>=c){
overlaps+=eo(sphere);
}
}
*pdf=overlaps/max(TWOPI*total,1e-20);
return direction;
}
${i==="lightTracing"?`${ee}
fn causticCameraConnect(si:SurfaceInteraction,material:OpenPbrResolvedMaterial,jr:Ray,flux:vec3f,extinction:vec3f){
let eye=cameraUniform.viewInv[3].xyz;
let forward=-normalize(cameraUniform.viewInv[2].xyz);
let wK=iT(causticDim(68u));
let radius=cameraUniform.apertureRadius*sqrt(wK.x);
var lens=eye+radius*(cos(TWOPI*wK.y)*cameraUniform.viewInv[0].xyz+sin(TWOPI*wK.y)*cameraUniform.viewInv[1].xyz);
if(caustic.orthographic!=0u){
lens=si.position-forward*dot(si.position-eye,forward);
}
let FX=lens-si.position;
let distanceSquared=dot(FX,FX);
let direction=normalize(FX);
let DI=lens+(si.position-lens)*cameraUniform.focusDistance/max(dot(si.position-lens,forward),1e-12);
let projected=select(DI,si.position,caustic.orthographic!=0u);
let rK=caustic.viewProjection*vec4f(projected,1.0);
if(rK.w<=0.0||dot(si.position-eye,forward)<=0.0){
return;
}
let EQ=rK.xy/rK.w*0.5+0.5;
if(any(EQ<vec2f(0.0))||any(EQ>=vec2f(1.0))){
return;
}
var shadow:Ray;
let origin=offsetSurfaceRay(si.position,si.faceNormal,direction,jr.o);
initRay(&shadow,origin,direction);
if(intersectSceneShadow(shadow,sqrt(distanceSquared)-dot(origin-si.position,direction),si.triangleIndex,si.instanceIndex)){
return;
}
var m=material;
let normal=select(-si.normal,si.normal,dot(si.normal,-jr.d)>=0.0);
m.inside=dot(si.faceNormal,-jr.d)<0.0;
m.relativeIor=select(1.0/m.specularIor,m.specularIor,m.inside);
${f?"  m.directionTangent=si.directionTangent;m.directionBitangent=si.directionBitangent;m.geometryTangent=si.geometryTangent;m.geometryBitangent=si.geometryBitangent;":""}
${h?"  m.coatNormal=normal;m.geometricNormal=select(-si.faceNormal,si.faceNormal,dot(si.faceNormal,-jr.d)>=0.0);":""}
let prepared=ce(si.tangent,m,-jr.d,normal);
var pdf:f32;
let response=openpbr_eval_prepared(prepared,direction,&pdf);
let pb=dot(-direction,-normalize(cameraUniform.viewInv[2].xyz));
if(pb<=0.0){
return;
}
let DN=caustic.cameraScale*rtUniform.outputSize.x*rtUniform.outputSize.y/
select(max(distanceSquared*pb*pb*pb,1e-12),1.0,caustic.orthographic!=0u);
let transmittance=exp(-extinction*sqrt(distanceSquared))${d?" * causticFog(si.position, direction, sqrt(distanceSquared), false, si.volumeSuppressed)":""};
let value=flux*transmittance*response*causticAdjoint(-jr.d,direction,normal,si.faceNormal)*DN/f32(caustic.photonCount);
let pixel=vec2u(EQ*rtUniform.outputSize);
let index=(pixel.x+pixel.y*u32(rtUniform.outputSize.x))*3u;
mU(index,value.x);
mU(index+1u,value.y);
mU(index+2u,value.z);
}
`:""}
@compute@workgroup_size(64)
fn main(@builtin(global_invocation_id)id:vec3u){
let photonIndex=id.x+id.y*4194240u;
if(photonIndex>=caustic.photonCount){
return;
}
${i==="photonMapping"?"photonStore(photonIndex,vec4u(0u));":""}
ar=vec2u(photonIndex%u32(rtUniform.outputSize.x),photonIndex/u32(rtUniform.outputSize.x));
am=caustic.batch;
samplingBounce=0u;
hashedCounter=0u;
ga(ar,i32(ag(caustic.batch,rtUniform.sequenceSeed)));
var wavelength=0.0;
var wavelengthPdf=1.0;
if(SPECTRAL){
wavelength=spectrumSample(${O}u,gu(causticDim(69u)),&wavelengthPdf);
}
var ls:LightSampleRec;
wn(caustic.casterSphere.xyz,vec3f(iT(causticDim(60u)),gu(causticDim(61u))),&ls);
if(ls.pdf<=0.0){
return;
}
var infinite=ls.sourceType==0u;
if(ls.sourceType==2u){
infinite=i32(analyticLights[ls.sourceIndex].litType)==DIRECTIONAL_LIGHT;
}
var origin=caustic.casterSphere.xyz+ls.direction*ls.dist;
if(causticEmissionAreaPdf>0.0){origin=mJ;}
var direction:vec3f;
var flux:vec3f;
var kb=caustic.casterSphere.w;
if(infinite){
direction=-ls.direction;

var area=0.0;
for(var i=0u;i<caustic.casterCount;i++){
let s=dT(i);
area+=s.w*s.w*eo(s);
}
var choice=gu(causticDim(63u))*area;
var sphere=dT(0u);
for(var i=0u;i<caustic.casterCount;i++){
sphere=dT(i);
choice-=sphere.w*sphere.w*eo(sphere);
if(choice<=0.0){
break;
}
}
kb=sphere.w;
var t:vec3f;
var b:vec3f;
sampling_orthonormal_basis(direction,&t,&b);
let rnd=iT(causticDim(62u));
origin=sphere.xyz-direction*dot(sphere.xyz-caustic.casterSphere.xyz,direction)-direction*caustic.casterSphere.w;
origin+=sphere.w*sqrt(rnd.x)*(t*cos(TWOPI*rnd.y)+b*sin(TWOPI*rnd.y));
var overlaps=0.0;
for(var i=0u;i<caustic.casterCount;i++){
let s=dT(i);
let offset=origin-s.xyz;
let projected=offset-direction*dot(offset,direction);
if(dot(projected,projected)<=s.w*s.w){
overlaps+=eo(s);
}
}
let diskPdf=overlaps/max(PI*area,1e-20);
flux=ls.emission/(ls.pdf*diskPdf);
}
else if(ls.sourceType==2u&&i32(analyticLights[ls.sourceIndex].litType)==RECT_LIGHT&&ls.isDelta){

direction=ls.normal;
flux=ls.emission/causticEmissionAreaPdf;
}
else{
var areaPdf=ls.pdf*abs(dot(ls.normal,-ls.direction))/max(ls.dist*ls.dist,1e-20);
if(causticEmissionAreaPdf>0.0){areaPdf=causticEmissionAreaPdf;}
if(ls.isDelta){
areaPdf=ls.selectionPmf;
}
if(areaPdf<=0.0){
return;
}
var directionPdf:f32;
direction=yo(origin,vec3f(iT(causticDim(62u)),gu(causticDim(63u))),&directionPdf,&kb);
var emission=ls.emission;
var pR=max(0.0,dot(ls.normal,direction));
if(ls.sourceType==2u){
let source=analyticLights[ls.sourceIndex];
emission=source.emission;
if(i32(source.litType)==SPOT_LIGHT){
emission*=evaluateSpotEmissionMultiplier(source,direction);
}
if(ls.isDelta){
pR=1.0;
}
if(i32(source.litType)==RECT_LIGHT&&pR<cos(0.5*PI*source.radiusOrSpread)){
return;
}
if(i32(source.litType)==RECT_LIGHT){
var Bj:LightSampleRec;
Bj.emission=emission;
bE(source,origin,source.position-0.5*(source.u+source.v),&Bj);
emission=Bj.emission;
}
}
flux=emission*pR/(areaPdf*directionPdf);
}
if(SPECTRAL){
flux*=spectrumRgb(wavelength)/(wavelengthPdf*${A}.0);
}
var ray:Ray;
initRay(&ray,origin+direction*rayRoundoff(origin,kb),direction);
var BI=0u;
var EC=false;
var uI=-1;
var extinction=vec3f(0.0);
var scattering=vec3f(0.0);
var si:SurfaceInteraction;
si.triangleIndex=-1;
si.instanceIndex=-1;
var refracted=false;
for(var depth=0;
${i==="photonMapping"?"depth<=max(rtUniform.bounces,0)":"depth<20"}
;
depth++){
samplingBounce=u32(depth);
intersectScene(ray,&si,depth,true,refracted,false);
if(!si.hit){
return;
}
var m:OpenPbrResolvedMaterial;
${Y("&m","si",u,!0)}
if(m.alpha<1.0&&gu(causticDim(79u))>=m.alpha){
ray=ck(ray,si);
continue;
}
if(m.materialType==SHADOW_CATCHER){
return;
}
let segment=distance(ray.o,si.position);${d?`
flux*=causticFog(si.position,-ray.d,segment,infinite&&BI==0u,si.volumeSuppressed);
if(all(flux==vec3f(0.0))){return;}`:""}
let channel=min(u32(sample1D(bf(MEDIUM_CHANNEL))*3.0),2u);
if(extinction[channel]>0.0&&any(scattering>vec3f(0.0))){
let sampled=-log(max(sample1D(bf(MEDIUM_DISTANCE)),1e-7))/extinction[channel];

if(sampled<segment){
return;
}
}
let transmittance=exp(-extinction*segment);
let yk=(transmittance.x+transmittance.y+transmittance.z)/3.0;
flux*=transmittance/select(1.0,max(yk,1e-20),any(scattering>vec3f(0.0)));
if(SPECTRAL){
m.specularIor=sampling_cauchy_ior(spectrumIorWavelength(wavelength),m.specularIor,m.transmissionDispersionScale,m.dispersionAbbeNumber);
}
if(!isCausticSpecular(m)){
let DU=ls.sourceType!=0u;
let r1=DU&&BI==1u&&EC&&m.baseWeight*(1.0-m.baseMetalness)*(1.0-m.transmissionWeight)>0.0&&m.subsurfaceWeight==0.0;
if(BI>0u
${i==="lightTracing"?"&&!(caustic.mnee!=0u&&r1)":""}){${i==="lightTracing"?"causticCameraConnect(si,m,ray,flux,extinction);":`
let position=bitcast<vec3u>(si.position);
photonStore(photonIndex,vec4u(position,yN(flux)));
if((caustic.experiments&1u)!=0u){
var maximum=1e-8;
for(var i=0u;i<caustic.casterCount;i++){maximum=max(maximum,dT(i).w);}
let buckets=min(${y}u,1u<<(32u-countLeadingZeros(max(256u,caustic.photonCount*2u)-1u)));
let index=8u+buckets*4u+caustic.photonCount*3u+photonIndex;
let width=textureDimensions(photonDirections).x;
textureStore(photonDirections,vec2i(vec2u(index%width,index/width)),vec4u(bitcast<u32>(kb/maximum)));
}
let jr=vec2u(round(tL(-ray.d)*255.0));
let normal=vec2u(round(tL(si.faceNormal)*vec2f(255.0,127.0)));
tX(photonIndex,normal.x|(normal.y<<8u)|(select(0u,1u,r1)<<15u)|(jr.x<<16u)|(jr.y<<24u));
`}
}
return;
}
let view=-ray.d;
let normal=select(-si.normal,si.normal,dot(si.normal,view)>=0.0);
m.inside=dot(si.faceNormal,view)<0.0;
m.relativeIor=select(1.0/m.specularIor,m.specularIor,m.inside);
${f?"    m.directionTangent=si.directionTangent;m.directionBitangent=si.directionBitangent;m.geometryTangent=si.geometryTangent;m.geometryBitangent=si.geometryBitangent;":""}
${h?"    m.coatNormal=normal;m.geometricNormal=select(-si.faceNormal,si.faceNormal,dot(si.faceNormal,view)>=0.0);":""}
let prepared=ce(si.tangent,m,view,normal);
var next:vec3f;
var pdf:f32;
var transmission:bool;
var roughness:f32;
var specular:bool;
var diffuse:bool;
var lobe:u32;
var marginal:f32;
var full:vec3f;
let response=openpbr_sample_prepared(prepared,vec3f(sample2D(bf(BSDF_DIRECTION)),sample1D(bf(BSDF_LOBE))),&next,&pdf,&transmission,&roughness,&specular,&diffuse,&lobe,&marginal,&full);
if(!(pdf>0.0)){
return;
}
if(BI==0u&&ls.sourceType==0u&&transmission){
var reverse:Ray;
initRay(&reverse,si.position,-ray.d);
let bg=gm(reverse);
flux*=bg.rgb*bg.a/max(ls.emission,vec3f(1e-20));
}
flux*=response/pdf*causticAdjoint(view,next,normal,si.faceNormal);

if(transmission&&!m.thinWalled){
flux/=m.relativeIor*m.relativeIor;
}

if(transmission&&!m.thinWalled&&m.mediumType>0&&(!m.inside||uI==si.materialIndex)){
uI=select(si.materialIndex,-1,m.inside);
extinction=select(m.mediumExtinction,vec3f(0.0),m.inside);
scattering=select(m.mediumScattering,vec3f(0.0),m.inside);
}
${d?`  if(transmission&&!m.thinWalled){
si.volumeSuppressed=!m.inside||uI>=0;
}
`:""}  BI++;
EC=BI==1u&&((isCausticT(m)&&transmission)||(isCausticR(m)&&!transmission));
var AQ=offsetSurfaceRay(si.position,si.faceNormal,next,ray.o);
if(transmission){AQ=gn(si.position,next,ray.o);}
refracted=transmission;
initRay(&ray,AQ,next);
}
}
`}const re=`
@group(0)@binding(0)var<storage,read_write>splats:array<atomic<u32>>;
@group(0)@binding(1)var<storage,read_write>accumulation:array<vec4f>;
@compute@workgroup_size(64)
fn main(@builtin(global_invocation_id)id:vec3u,@builtin(num_workgroups)groups:vec3u){

let pixel=id.x+id.y*groups.x*64u;
if(pixel>=arrayLength(&accumulation)){
return;
}
let i=pixel*3u;
accumulation[pixel]+=vec4f(vec3f(bitcast<f32>(atomicLoad(&splats[i])),bitcast<f32>(atomicLoad(&splats[i+1u])),bitcast<f32>(atomicLoad(&splats[i+2u]))),1.0);
}
`;function se(o){const e=new ArrayBuffer(w),t=new Float32Array(e),i=new Uint32Array(e),r=V(o.viewProjection);for(let n=0;n<4;n++)t[n]=o.casterSphere[n];for(let n=0;n<16;n++)t[n+4]=r[n];return i[20]=o.photons,i[21]=o.batch,i[22]=0,t[23]=o.cameraScale,i[24]=o.casterCount??0,i[25]=o.choiceCount??0,i[26]=+!!o.orthographic,i[27]=o.experiments??0,e}class ae{device;photonMapping;distribution;emissionGroups=new WeakMap;casterCount=0;choiceCount=0;pipeline;outputs=new Map;uniform;layout;accumulate;constructor(e,t=!1){this.device=e,this.photonMapping=t,this.uniform=e.createBuffer({label:"Caustic light uniforms",size:w,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.layout=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,...t?{storageTexture:{access:"write-only",format:"rgba32uint"}}:{buffer:{type:"storage"}}},{binding:2,visibility:GPUShaderStage.COMPUTE,texture:{sampleType:"unfilterable-float"}},...t?[{binding:3,visibility:GPUShaderStage.COMPUTE,storageTexture:{access:"write-only",format:"r32uint"}}]:[]]}),this.accumulate=e.createComputePipeline({label:"Caustic batch accumulation",layout:"auto",compute:{module:e.createShaderModule({code:re}),entryPoint:"main"}})}async prepare(e,t,i=!1){const r=this.device.createShaderModule({label:"Caustic light tracing",code:e}),a=(await r.getCompilationInfo()).messages.filter(s=>s.type==="error");if(a.length)throw Error(a.map(s=>`Caustic WGSL ${s.lineNum}:${s.linePos} ${s.message}`).join(`
`));return this.device.createComputePipelineAsync({label:"Caustic light tracing",layout:this.device.createPipelineLayout(i?X({bindGroupLayouts:[...t,this.layout]}):{bindGroupLayouts:[...t,this.layout]}),compute:{module:r,entryPoint:"main"}})}use(e){this.pipeline=e}setDistribution(e,t){this.choiceCount=t.count,this.casterCount=e.length,this.distribution?.destroy(),this.emissionGroups=new WeakMap;const i=Math.max(1,e.length+t.count*2),r=Math.min(i,this.device.limits.maxTextureDimension2D),n=Math.ceil(i/r);this.distribution=this.device.createTexture({label:"Caustic emission distribution",size:[r,n],format:"rgba32float",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});const a=new Float32Array(r*n*4);e.forEach((s,c)=>a.set(s,c*4)),a.set(t.data,e.length*4),this.device.queue.writeTexture({texture:this.distribution},a,{bytesPerRow:r*16},[r,n])}get(e){return this.outputs.get(e)?.accumulation}bytes(e){const t=this.outputs.get(e);return t?t.splats.size+t.accumulation.size:0}release(e){const t=this.outputs.get(e);t?.splats.destroy(),t?.accumulation.destroy(),this.outputs.delete(e)}encode(e,t,i,r){const{width:n,height:a}=r;let s=this.outputs.get(i);if(s&&s.accumulation.size!==n*a*16&&(this.release(i),s=void 0),s||(s={splats:this.device.createBuffer({label:"Caustic floating-point splats",size:n*a*12,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),resolveGroup:void 0,accumulation:this.device.createBuffer({label:"Caustic batch accumulation",size:n*a*16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})},s.resolveGroup=this.device.createBindGroup({layout:this.accumulate.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:s.splats}},{binding:1,resource:{buffer:s.accumulation}}]}),this.outputs.set(i,s)),r.clear&&e.clearBuffer(s.accumulation),!r.run||!this.pipeline)return;e.clearBuffer(s.splats),this.emit(e,t,s.splats,r);const c=e.beginComputePass({label:"Caustic batch accumulation",...r.querySet?{timestampWrites:{querySet:r.querySet,beginningOfPassWriteIndex:4,endOfPassWriteIndex:5}}:{}});c.setPipeline(this.accumulate),c.setBindGroup(0,s.resolveGroup);const m=Math.ceil(n*a/64),u=Math.min(m,this.device.limits.maxComputeWorkgroupsPerDimension);c.dispatchWorkgroups(u,Math.ceil(m/u)),c.end()}emit(e,t,i,r){if(!this.pipeline)return;const n=se({...r,experiments:+!!p.photonPerCasterRadius|+!!p.causticViewImportance<<1,casterCount:this.casterCount,choiceCount:this.choiceCount});this.device.queue.writeBuffer(this.uniform,0,n);const a=e.beginComputePass({label:"Caustic photons",...r.querySet?{timestampWrites:{querySet:r.querySet,beginningOfPassWriteIndex:r.photonMapping?6:2,endOfPassWriteIndex:r.photonMapping?7:3}}:{}});a.setPipeline(this.pipeline),r.resourceTable&&Q(a,r.resourceTable),t.forEach((m,u)=>a.setBindGroup(u,m));let s=this.emissionGroups.get(i);s||(s=this.device.createBindGroup({layout:this.layout,entries:[{binding:0,resource:{buffer:this.uniform}},{binding:1,resource:this.photonMapping?i.createView():{buffer:i}},{binding:2,resource:this.distribution.createView()},...this.photonMapping?[{binding:3,resource:r.photonDirections.createView()}]:[]]}),this.emissionGroups.set(i,s)),a.setBindGroup(t.length,s);const c=Math.ceil(r.photons/64);a.dispatchWorkgroups(Math.min(c,65535),Math.ceil(c/65535)),a.end()}dispose(){for(const e of this.outputs.keys())this.release(e);this.uniform.destroy(),this.distribution?.destroy()}}class le{device;placeholder;emission;targets=new Map;layout;pipelines;constructor(e){this.device=e,this.placeholder=e.createTexture({label:"Inactive photon binding",size:[1,1],format:"r32uint",usage:GPUTextureUsage.TEXTURE_BINDING}),this.emission=new ae(e,!0),this.layout=e.createBindGroupLayout({entries:[{binding:0,visibility:4,texture:{sampleType:"uint"}},{binding:1,visibility:4,buffer:{type:"storage"}},{binding:2,visibility:4,buffer:{type:"uniform"}},{binding:4,visibility:4,storageTexture:{access:"write-only",format:"r32uint"}}]});const t=e.createShaderModule({label:"Photon hash grid",code:J}),i=e.createPipelineLayout({bindGroupLayouts:[this.layout]});this.pipelines=["count","scanBlocks","scanSums","scatter"].map(r=>e.createComputePipeline({label:"Photon "+r,layout:i,compute:{module:t,entryPoint:r}}))}ensure(e,t){const i=this.device,r=i.limits.maxTextureDimension2D,n=p.photonBudgetBytes??128*1024*1024,a=!!p.photonPerCasterRadius,s=a?32:28;let c=Math.max(1,Math.min(Math.round(t),Math.floor(i.limits.maxStorageBufferBindingSize/Z),Math.floor((r*r-y*4-8)/(a?4:3)),Math.floor(((p.photonBudgetBytes??128*1024*1024)-13*1024*1024)/s)));const m=b=>{const{buckets:x,texels:C}=S(b,a),T=P=>Math.min(P,r)*Math.ceil(P/r);return(x+x/256)*32+T(b)*16+T(C)*4+32};for(;c>1&&m(c)>n;)c=Math.max(1,c-Math.ceil((m(c)-n)/s));const u=this.targets.get(e);if(u?.count===c&&u.perCasterRadius===a)return u;this.release(e);const{buckets:l,texels:d}=S(c,a),f=c,h=Math.min(f,r),v=Math.ceil(f/h),g={count:c,buckets:l,perCasterRadius:a,grid:i.createBuffer({label:"Photon hash buckets",size:(l+l/256)*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),uniform:i.createBuffer({label:"Photon grid parameters",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),data:i.createTexture({label:"Packed photon positions and flux",size:[h,v],format:"rgba32uint",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC}),headers:i.createTexture({label:"Photon grid headers",size:[Math.min(d,r),Math.ceil(d/r)],format:"r32uint",usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC})};return g.group=this.device.createBindGroup({layout:this.layout,entries:[{binding:0,resource:g.data.createView()},{binding:1,resource:{buffer:g.grid}},{binding:2,resource:{buffer:g.uniform}},{binding:4,resource:g.headers.createView()}]}),this.targets.set(e,g),g}get(e){return this.targets.get(e)}encode(e,t,i,r,n){const a=this.targets.get(i);p.capturePhotons&&(p.photonBatch={device:this.device,data:a.headers,emitted:a.count,packed:!0}),e.clearBuffer(a.grid),this.emission.emit(e,t,a.data,{...n,photons:a.count,photonMapping:!0,photonDirections:a.headers});const s=new ArrayBuffer(32);new Float32Array(s)[0]=r,new Uint32Array(s)[1]=a.count,new Float32Array(s)[2]=p.photonScreenRadius===!1?0:2,new Float32Array(s)[3]=p.photonSkipQuery?1:p.photonSkipVisible?2:0,new Uint32Array(s)[4]=a.buckets,new Float32Array(s)[5]=ne(r,n,new Float32Array(s)[2]),new Uint32Array(s)[6]=+a.perCasterRadius|Math.min(65535,Math.max(0,Math.round(p.photonDeepScreenPixels??0)))<<8,this.device.queue.writeBuffer(a.uniform,0,s);const c=a.group,m=n.querySet?void 0:e.beginComputePass({label:"Photon grid"});this.pipelines.forEach((u,l)=>{const d=m??e.beginComputePass({label:["Photon count","Photon scan blocks","Photon scan sums","Photon scatter"][l],timestampWrites:{querySet:n.querySet,beginningOfPassWriteIndex:8+l*2,endOfPassWriteIndex:9+l*2}});d.setPipeline(u),d.setBindGroup(0,c);const f=l===1?a.buckets/256:l===2?1:Math.ceil((l===3?Math.max(a.count,a.buckets):a.count)/64);d.dispatchWorkgroups(Math.min(f,65535),l===1||l===2?2:Math.ceil(f/65535)),m||d.end()}),m?.end()}release(e){const t=this.targets.get(e);t&&(t.grid.destroy(),t.uniform.destroy(),t.data.destroy(),t.headers.destroy(),this.targets.delete(e))}bytes(e){const t=this.targets.get(e);return t?t.grid.size+t.uniform.size+t.data.width*t.data.height*16+t.headers.width*t.headers.height*4:0}dispose(){for(const e of this.targets.keys())this.release(e);this.emission.dispose(),this.placeholder.destroy()}}function ne(o,e,t=2){const i=e.viewProjection,r=e.casterSphere,n=e.orthographic?1:Math.abs(i[3]*r[0]+i[7]*r[1]+i[11]*r[2]+i[15]),a=Math.hypot(i[0],i[4],i[8]),s=2*n/(e.width*a)*t;return t>0&&Number.isFinite(s)&&s>0?Math.min(o,Math.max(1e-8,s)):o}export{ae as WGPUCausticLightPass,le as WGPUPhotonMap,ue as causticLightCompute,fe as defaultPhotonMapPhotons,pe as photonRadius};
