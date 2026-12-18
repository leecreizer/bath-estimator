const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./WGPUPreviewAtrous-DrnrvRMo.js","./devlog-C8qsP1v-.js","./mutracer-ByY8xMFu.js","./oidn-DUINY5Um.js","./version-C7PFt30-.js","./WGPUPreviewTaa-RxmEDWa-.js"])))=>i.map(i=>d[i]);
import{_ as xe}from"./devlog-C8qsP1v-.js";import{r as Ge,a as K,b as F,c as Ae,C as mt,d as H,m as se,i as ke,S as te,u as Z,j as gt,e as be,f as yt,g as xt}from"./mutracer-ByY8xMFu.js";import{c as bt}from"./oidn-DUINY5Um.js";const Ce=`
fn oK(at:vec2i,frame:u32)->f32{
return textureLoad(reflected,at,i32(frame),0).a;
}

fn wP(model:f32)->f32{
return select(select(-model,0.,model<-1.),1.,model>=0.);
}

fn endpoint(at:vec2i,frame:u32)->vec4u{
return textureLoad(endpoints,at,i32(frame),0);
}
fn gA(record:vec4u)->u32{return record.w&65535u;}
fn gq(record:vec4u)->vec2f{
return vec2f((vec2u(record.w)>>vec2u(16u,24u))&vec2u(255u))/255.;
}

fn qX(q:vec2f,frame:u32,id:vec3u,revision:u32,key:vec2u)->vec4f{
if(!jT(q)){return vec4f(0);}
let origin=vec2i(floor(q));
let phase=fract(q);
var motion=vec2f(0);var support=0.;var confidence=0.;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=min(origin+vec2i(dx,dy),vec2i(p.size)-1);
let record=endpoint(at,frame);
if(!bY(at,frame,id,revision)||any(record.xy!=key)){continue;}
let delta=unpack2x16float(record.z);
let trust=wP(oK(at,frame));
if(trust<=0.||any(abs(delta)>=vec2f(p.size))){continue;}
let w=select(1.-phase.x,phase.x,dx==1)*select(1.-phase.y,phase.y,dy==1);
support+=w;
confidence+=w*trust;
motion+=w*delta;
}}
return vec4f(motion/max(support,1e-6),support,confidence/max(support,1e-6));
}

fn kk(a:vec4u,b:vec4u)->f32{
let d0=gA(a);
let d1=gA(b);
if(d0==0u||d1==0u){return 0.;}
let ra=gq(a).x;
let rb=gq(b).x;
let roughness=exp(-8.*abs(ra*ra-rb*rb));
if(d0==65535u||d1==65535u){return select(0.,roughness,d0==d1);}
let error=1.-exp2(-abs(f32(d1)-f32(d0))/256.);
return roughness*(1.-smoothstep(.08,.35,error));
}

fn qR(q:vec2f,seed:vec2f,frame:u32,id:vec3u,revision:u32,key:vec2u)->vec4f{
var zf=seed;
for(var iteration=0;iteration<4;iteration++){
let m=qX(zf,frame,id,revision,key);
if(m.z<.5){return vec4f(0,0,0,4);}
zf=q-m.xy;
}
let check=qX(zf,frame,id,revision,key);
if(check.z<.5){return vec4f(0,0,0,4);}
if(distance(zf+check.xy,q)>.25){return vec4f(0,0,0,5);}
return vec4f(zf,min(check.z,check.w),0);
}

fn vk(x:vec2i,id:vec3u,revision:u32,record:vec4u,FW:vec2f,current:u32,ws:i32)->vec4f{
let count=arrayLength(&cameras);
let BR=select(-1,1,ws>0);
var q=vec2f(x);
var frame=current;
var confidence=1.;
for(var step=0;step<abs(ws);step++){
let next=u32((i32(frame)+BR+i32(count))%i32(count));
if(BR<0){
let m=qX(q,frame,id,revision,record.xy);
if(m.z<.5){return vec4f(0,0,0,3);}
q+=m.xy;
confidence=min(confidence,min(m.z,m.w));
}else{
let va=q+(FW-vec2f(x))/f32(ws);
let previousMotion=qX(q,frame,id,revision,record.xy);
let Dt=select(va,q-previousMotion.xy,previousMotion.z>=.5);
var rU=qR(q,Dt,next,id,revision,record.xy);

if(rU.z<=0.&&distance(Dt,va)>.5){
rU=qR(q,va,next,id,revision,record.xy);
}
if(rU.z<=0.){return rU;}
q=rU.xy;
confidence=min(confidence,rU.z);
}
if(!jT(q)){return vec4f(0,0,0,6);}
let candidate=vec2i(floor(q+0.5));
if(!bY(candidate,next,id,revision)){return vec4f(0,0,0,7);}
let prior=endpoint(candidate,next);
if(any(prior.xy!=record.xy)){return vec4f(0,0,0,8);}

confidence=min(confidence,kk(record,prior));
if(confidence<=0.){return vec4f(0,0,0,9);}
frame=next;
}
return vec4f(q,confidence,0);
}
`,Le=`
fn opticalCenter(vp:mat4x4f,size:vec2u)->vec2f{
let w=vec3f(vp[0].w,vp[1].w,vp[2].w);
let shift=vec2f(dot(vec3f(vp[0].x,vp[1].x,vp[2].x),w),
dot(vec3f(vp[0].y,vp[1].y,vp[2].y),w))/dot(w,w);
return.5*vec2f(size)*(1.+shift*vec2f(1,-1));
}
`,we=(r=!1,e=!1,t=!1,i=t)=>`
${r?`override EXPERIMENTAL_PLANAR_REFLECTIONS: bool = false;
// Diagnostic: a positive value replaces the sample count of the alignment cost.
override EXPERIMENTAL_ALIGNMENT_SAMPLES: f32 = 0.;
`:""}struct Params{size:vec2u,slot:u32,samples:u32}
struct Record{endpoint:vec4u,motion:vec4f}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>radianceSum:array<vec4f>;
@group(0)@binding(2)var<storage,read>albedoSum:array<vec4f>;
@group(0)@binding(3)var<storage,read>records:array<Record>;
@group(0)@binding(4)var<storage,read>hdr:array<vec4f>;
@group(0)@binding(5)var radianceOut:texture_storage_2d_array<rgba16float,write>;
@group(0)@binding(6)var endpointOut:texture_storage_2d_array<rgba32uint,write>;
struct CameraData{vp:mat4x4f,lens:vec4f}
@group(0)@binding(7)var<storage,read>cameraData:array<CameraData>;
${t?`
@group(0)@binding(8)var<storage,read_write>endpointEligibilityBits:array<atomic<u32>>;
${Ge}
`:""}${e?Le:""}
fn uj(at:vec2i)->u32{
return u32(at.x)+p.size.x*(p.size.y-1u-u32(at.y));
}

fn ne(at:vec2i)->Record{
return records[p.size.x*p.size.y+uj(at)];
}
fn qL(at:vec2i,key:vec3u)->bool{
if(any(at<vec2i(0))||any(at>=vec2i(p.size))){return false;}
return all(records[uj(at)].endpoint.xyz==key);
}

fn normalDerivative(a:Record,b:Record)->f32{
let dp=b.motion.xyz-a.motion.xyz;
let dn=bitcast<vec3f>(b.endpoint.xyz)-bitcast<vec3f>(a.endpoint.xyz);
return dot(dn,dp)/max(dot(dp,dp),1e-12);
}

fn kq(at:vec2i,axis:vec2i,key:vec3u,center:Record)->vec3f{
let GD=qL(at-axis,key);
let GC=qL(at+axis,key);
var lo=center;
var hi=center;
if(GD){lo=ne(at-axis);}
if(GC){hi=ne(at+axis);}
let mid=normalDerivative(lo,hi);
let noise=abs(normalDerivative(center,hi)-normalDerivative(lo,center))*.5;
return vec3f(mid,noise,select(0.,1.,GD&&GC));
}

fn wr(pixel:vec2i,source:u32,record:Record,samples:f32)->vec3f{
let planar=record.motion.xy;
${r?`  if (EXPERIMENTAL_PLANAR_REFLECTIONS) { return vec3f(planar,1.); }
`:""}  let rF=record.motion.zw;
let distance=bitcast<f32>(record.endpoint.z);
if(distance==0.||any(abs(planar)>=vec2f(p.size))||any(abs(rF)>=vec2f(p.size))){
return vec3f(planar,1.);
}
let camera=cameraData[p.slot];
let position=ne(pixel);
let depth=bitcast<f32>(position.endpoint.w);
if(!(depth>0.)||!(camera.lens.x>0.)){return vec3f(planar,1.);}
let normal=bitcast<vec3f>(position.endpoint.xyz);
let key=records[source].endpoint.xyz;
let kx=kq(pixel,vec2i(1,0),key,position);
let ky=kq(pixel,vec2i(0,1),key,position);
let k=vec2f(kx.x,ky.x);
let parallax=planar-rF;
let lobes=unpack2x16float(record.endpoint.w${i?` &~${K}`:""});
let cosine=lobes.y;
let vp=camera.vp;
let wAxis=vec3f(vp[0].w,vp[1].w,vp[2].w);
if(dot(wAxis,wAxis)<=1e-12){return vec3f(planar,1.);}
let EG=vp*vec4f(position.motion.xyz,1.);
let DA=vp*vec4f(normal,0.);
let uP=(DA.xy-EG.xy/EG.w*DA.w)*vec2f(f32(p.size.x),-f32(p.size.y));
var np=vec2f(1,0);
if(dot(uP,uP)>1e-8){np=normalize(uP);}
let sK=np*np;
let projected=(vec2f(pixel)+.5-${e?"opticalCenter(vp,p.size)":".5*vec2f(p.size)"})/camera.lens.x;
let xF=depth*sqrt(1.+dot(projected,projected));
let qr=select(xF,distance*xF/(xF+distance),distance>0.);
let curvature=vec2f(dot(k,sK),dot(k,sK.yx));
let power=2.*qr*vec2f(1./max(.05,cosine),cosine);
let u=power*curvature;
let denominator=1.+u;
if(max(abs(u.x),abs(u.y))<1e-4){return vec3f(planar,1.);}
if(any(denominator<vec2f(.25))||min(kx.z,ky.z)==0.){return vec3f(planar,-2.);}
let Dq=vec2f(-np.y,np.x);
let components=vec2f(dot(parallax,np),dot(parallax,Dq));
let adjusted=components/denominator;
let correction=adjusted.x*np+adjusted.y*Dq;
let DR=max(abs(k.x),abs(k.y))*xF*length(correction)/(camera.lens.x*max(.2,cosine));
let zE=vec2f(kx.y,ky.y);
let GP=power*vec2f(dot(zE,sK),dot(zE,sK.yx));
let zJ=length(adjusted*GP/denominator);
let aperture=camera.lens.x*camera.lens.y*(1./max(depth,1e-4)-select(0.,1./(depth+distance),distance>0.));
let residual=length(correction)*DR+zJ+aperture*max(abs(u.x/denominator.x),abs(u.y/denominator.y));

let Fb=.5+camera.lens.x*lobes.x*lobes.x/max(denominator.x,denominator.y);
let alignment=min(1.,(.5+residual)/Fb);
let Br=sqrt(max(1.,${r?"select(samples,EXPERIMENTAL_ALIGNMENT_SAMPLES,EXPERIMENTAL_ALIGNMENT_SAMPLES>0.)":"samples"}/3.))*alignment;
let trust=(1.-smoothstep(.10,.45,residual))*smoothstep(.25,.48,cosine)/max(1.,Br);

let Di=select(-2.,-trust,trust>=0.00006103515625);
return vec3f(rF+correction,Di);
}

fn ta(raw:vec4u)->u32{
let distance=bitcast<f32>(raw.z);

let Fc=clamp(log2(max(distance,exp2(-120.))),-120.,120.);
let Am=1u+u32(round((Fc+120.)*256.));
let depth=select(select(Am,65535u,distance<0.),0u,raw.z==0u);
let lobes=vec2u(round(clamp(unpack2x16float(raw.w${i?` &~${K}`:""}),vec2f(0),vec2f(1))*255.));
return depth|(lobes.x<<16u)|(lobes.y<<24u);
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let source=uj(vec2i(g.xy));
let targetIndex=g.y*p.size.x+g.x;
let record=records[2u*p.size.x*p.size.y+source];
let samples=select(f32(p.samples),albedoSum[source].w,albedoSum[source].w>0.0);
let reflected=clamp(radianceSum[source].rgb/max(1.0,samples),vec3f(0),max(hdr[targetIndex].rgb,vec3f(0)));
let finite=all(abs(reflected)<=vec3f(65504));
let corrected=wr(vec2i(g.xy),source,record,samples);
textureStore(radianceOut,vec2i(g.xy),i32(p.slot),vec4f(select(vec3f(0),reflected,finite),corrected.z));

let displacement=pack2x16float(clamp(corrected.xy,vec2f(-65504),vec2f(65504)));
${t?`  if((record.endpoint.w& ${K})!=0u){
atomicOr(&endpointEligibilityBits[pW(targetIndex,p.slot)],pV(targetIndex));
}
`:""}  textureStore(endpointOut,vec2i(g.xy),i32(p.slot),
vec4u(record.endpoint.xy,displacement,ta(record.endpoint)));
}
`;function wt(r,e=!1,t=!1,i=!1,s){return`
@group(0)@binding(${r})var reflected:texture_2d_array<f32>;
@group(0)@binding(${r+1})var endpoints:texture_2d_array<u32>;
@group(0)@binding(${r+2})var<storage,read_write>reflectedTotal:array<vec4f>;
const OPTICAL_SILHOUETTE=14.;
${Ce}
${s===void 0?"":`
@group(0)@binding(${s})var<storage,read>endpointEligibilityBits:array<u32>;
${Ge}
fn ni(at:vec2i,slot:u32)->bool{
let pixel=u32(at.y)*p.size.x+u32(at.x);
return(endpointEligibilityBits[pW(pixel,slot)]&pV(pixel))!=0u;
}
`}

fn reflection(at:vec2i,frame:u32)->vec3f{
return textureLoad(reflected,at,i32(frame),0).rgb;
}

fn vG(at:vec2i,tl:vec3f)->vec3f{
let GY=radiance(at,p.source);
let tM=max(tl,vec3f(0.));
return min(tM,reflection(at,p.source)*(tM/max(GY,vec3f(1e-12))));
}

fn rO(at:vec2i,slot:u32,id:vec3u,revision:u32,record:vec4u)->bool{
let offsets=array<vec2i,4>(vec2i(-1,0),vec2i(1,0),vec2i(0,-1),vec2i(0,1));
for(var i=0u;i<4u;i++){
let q=at+offsets[i];
if(any(q<vec2i(0))||any(q>=vec2i(p.size))||!bY(q,slot,id,revision)){return false;}
let old=endpoint(q,slot);
if(any(old.xy!=record.xy)||kk(record,old)<.6){return false;}
}
return true;
}

fn zB(at:vec2i,slot:u32,object:u32)->bool{
let directions=array<vec2i,4>(vec2i(12,0),vec2i(0,12),vec2i(12,12),vec2i(12,-12));
for(var i=0u;i<4u;i++){
let a=at-directions[i];
let b=at+directions[i];
if(any(a<vec2i(0))||any(b<vec2i(0))||
any(a>=vec2i(p.size))||any(b>=vec2i(p.size))){continue;}
if(mM(a,slot).x!=object&&mM(b,slot).x!=object){return true;}
}
return false;
}

fn countReflectionTap(index:u32,reason:u32){
if((p.mode&32u)==0u){return;}
let offset=index+p.size.x*p.size.y*2u;
var bins=bitcast<vec4u>(reflectedTotal[offset]);
bins[reason/4u]+=1u<<(8u*(reason%4u));
reflectedTotal[offset]=bitcast<vec4f>(bins);
}

fn virtualWeight(x:vec2i,landing:vec4f,yi:f32,record:vec4u)->vec2f{
if(landing.z<=0.){return vec2f(0,landing.w);}
let nearest=vec2i(floor(landing.xy+0.5));
let pos=surface(x,p.current,0u);
let wR=surface(nearest,p.source,0u);
if(wR.w<=0.0001||abs(wR.w-yi)>.05*yi){return vec2f(0,10);}
if(abs(coc(pos.w,p.current)-coc(wR.w,p.source))>.5){return vec2f(0,11);}
if(cf(nearest,p.source)){return vec2f(0,10);}
let normal=surface(x,p.current,1u).xyz;
let pG=surface(nearest,p.source,1u).xyz;
let alignment=clamp(dot(normal,pG),-1.,1.);

let roughness=gq(record).x;
let lobe=max(.04,2.*roughness*roughness);
let angle=acos(alignment);
let normalWeight=1.-smoothstep(lobe,lobe*2.+.01,angle);
if(normalWeight<=0.){return vec2f(0,12);}
let coverage=smoothstep(.94,1.,min(hitCoverage(x,p.current),hitCoverage(nearest,p.source)));
let footprint=kL(x,landing.xy,nearest,wR.w);
if(coverage<=0.||footprint<=0.){return vec2f(0,13);}
return vec2f(min(landing.z,wP(oK(nearest,p.source)))*normalWeight*coverage*footprint,0);
}

fn BS(at:vec2i,depth:f32)->vec3f{
let vp=cameras[p.current].vp;
let perspective=dot(vec3f(vp[0].w,vp[1].w,vp[2].w),vec3f(vp[0].w,vp[1].w,vp[2].w))>1e-12;
let scale=select(1.,depth,perspective)/cameras[p.current].lens.x;
${i?`  var center=.5*vec2f(p.size);
if(perspective){center=opticalCenter(vp,p.size);}
return vec3f((vec2f(at)-center)*vec2f(1,-1)*scale,depth);`:"  return vec3f((vec2f(at)-.5*vec2f(p.size))*vec2f(1,-1)*scale,depth);"}
}

${i?Le:""}

fn kq(x:vec2i,axis:vec2i,id:vec3u,revision:u32)->f32{
let vp=cameras[p.current].vp;
${i?`  var oC=vec3f(vp[0].x,vp[1].x,vp[2].x);
var qE=vec3f(vp[0].y,vp[1].y,vp[2].y);
let perspective=vec3f(vp[0].w,vp[1].w,vp[2].w);
if(dot(perspective,perspective)>1e-12){
let forward=normalize(perspective);
oC-=dot(oC,forward)*forward;
qE-=dot(qE,forward)*forward;
}
let right=normalize(oC);
let up=normalize(qE);`:`  let right=normalize(vec3f(vp[0].x,vp[1].x,vp[2].x));
let up=normalize(vec3f(vp[0].y,vp[1].y,vp[2].y));`}
let basis=mat3x3f(right,up,normalize(cross(up,right)));
var Ce=array<vec2i,2>(x,x);
for(var side=0;side<2;side++){
let at=x+select(-axis,axis,side==1);
if(all(at>=vec2i(0))&&all(at<vec2i(p.size))&&bY(at,p.current,id,revision)&&
surface(at,p.current,0u).w>0.0001){Ce[side]=at;}
}
if(all(Ce[0]==Ce[1])){return 0.;}
let a=BS(Ce[0],surface(Ce[0],p.current,0u).w);
let b=BS(Ce[1],surface(Ce[1],p.current,0u).w);
let dp=basis*(b-a);
let dn=surface(Ce[1],p.current,1u).xyz-surface(Ce[0],p.current,1u).xyz;
return dot(dn,dp)/max(dot(dp,dp),1e-12);
}

fn Dj(x:vec2i,id:vec3u,revision:u32,record:vec4u,parallax:vec2f)->f32{
let code=gA(record);
let slip=length(parallax);
let depth=surface(x,p.current,0u).w;
let qr=exp2((f32(code)-1.)/256.-120.);
let sky=code==65535u;
let lens=cameras[p.current].lens;
let aperture=lens.x*lens.y*(1./max(depth,1e-4)-select(1./(depth+qr),0.,sky));
if(code==0u||slip+aperture<1e-4){return 1.;}
let kx=kq(x,vec2i(1,0),id,revision);
let ky=kq(x,vec2i(0,1),id,revision);
let direction=parallax/max(slip,1e-6);
let scale=2.*gq(record).y*select(qr*depth/(depth+qr),depth,sky);
let u=scale*vec2f(kx*direction.x*direction.x+ky*direction.y*direction.y,
select(ky,kx,abs(kx)>abs(ky)));
if(any(1.+u<vec2f(.25))){return 0.;}
let error=dot(vec2f(slip,aperture),abs(u/(1.+u)));
return 1.-smoothstep(.1,.5,error);
}

fn ua(
x:vec2i,index:u32,tap:hK,q:vec3f,weight:f32,tl:vec3f,Eh:f32,
metallic:f32,cE:f32,dN:bool
){
let record=endpoint(x,p.current);
let lobes=gq(record);
let Bf=1.-lobes.x;

let roughness=lobes.x;
let dominant=mix(1.,Bf*Bf*(.5+.5*lobes.y),
smoothstep(0.,.25,roughness));
let id=mM(x,p.current);
let revision=gZ(x,p.current);
let delta=unpack2x16float(record.z);
let CW=gJ(x,p.current).xy;
let Bm=gA(record)!=0u&&all(abs(delta)<vec2f(p.size));
var EZ=vec4f(0,0,0,2);
if(gA(record)!=0u&&dominant>0.01&&hitCoverage(x,p.current)>.94){
EZ=vk(x,id,revision,record,q.xy,p.current,p.delta);
}

let ED=select(vec2f(0),(delta-CW)*f32(abs(p.delta)),Bm);
let parallax=select(ED,EZ.xy-q.xy,EZ.z>0.);
let model=oK(x,p.current);
var trust=wP(model);
if(model>=0.){trust=Dj(x,id,revision,record,parallax);}
var validation=virtualWeight(x,EZ,q.z,record);
let virtualTap=vec2i(floor(EZ.xy+0.5));
let sP=metallic>METALLIC_THRESHOLD;
let iW=dN&&roughness<.15&&trust>0.&&validation.x>0.&&
(cE<.95||length(parallax)>.15)&&
(!rO(x,p.current,id,revision,record)||
!rO(virtualTap,p.source,id,revision,record));
if(iW&&(zB(x,p.current,id.x)||zB(virtualTap,p.source,id.x))){
validation=vec2f(0.,OPTICAL_SILHOUETTE);
}

let footprint=max(.5,cameras[p.current].lens.x*roughness*roughness);

let vS=dN&&!sP&&roughness>0.&&roughness<.15;
let yU=smoothstep(select(footprint,.5,vS),2.*footprint,length(parallax));
var iV=select(mix(cE,1.,yU),1.,!dN||roughness>=.15);

let code=gA(record);
if(iV<1.&&validation.x>0.&&weight>0.&&tap.support>=.95&&
code>0u&&code<65535u){
let qr=exp2((f32(code)-1.)/256.-120.);
let Fu=1.-smoothstep(.03,.20,qr/surface(x,p.current,0u).w);
let wp=1.-smoothstep(.15,.50,length(parallax));
iV=mix(iV,1.,.75*Fu*wp);
}
let amount=dominant*validation.x*iV;
let rX=vG(tap.at,tl);
let zv=endpoint(tap.at,p.source);
let slip=length(ED);
let Ch=select(0.,kk(record,zv),all(zv.xy==record.xy));
let mismatch=select(0.,dominant*smoothstep(.25,2.,slip)*(1.-Ch),Bm);

let fade=mix(1.,smoothstep(.05,.20,roughness),smoothstep(.25,2.,select(slip,length(parallax),dN)));
let fallback=select(1.,fade,sP||dN);
let xJ=mix(1.,(1.-amount)*(1.-mismatch)*fallback,trust);
var surfaceWeight=select(weight*min(cE,xJ),0.,validation.y==OPTICAL_SILHOUETTE);
${t?`var reflectedLightingLimited = false;
  `:""}if(surfaceWeight>0.){ ${t?`
let lighting=lightingConfidence(x,tap.at,true);
reflectedLightingLimited=lighting<.95;
surfaceWeight*=lighting;
`:"surfaceWeight *= lightingConfidence(x,tap.at,true);"} }
var virtualW=Eh*amount*trust;
if(virtualW>0.){ ${t?`
let lighting=lightingConfidence(x,virtualTap,true);
reflectedLightingLimited=reflectedLightingLimited||lighting<.95;
virtualW*=lighting;
`:"virtualW *= lightingConfidence(x,virtualTap,true);"}${e?" virtualW *= sampleWeight(virtualTap,p.source,fullCoverage(x,virtualTap));":""} }
${t?`  if(weight>0.){diagnosticTap(index,1u);diagnosticReason(index,13u,tap.recovered);}
let qP=gA(record)!=0u&&dominant>.01;
if(qP&&surfaceWeight+virtualW>0.){diagnosticTap(index,2u);}
diagnosticReason(index,6u,qP&&(sP||dN)&&fade<.95&&trust>.05);
diagnosticReason(index,7u,qP&&trust<.95);
diagnosticReason(index,8u,qP&&validation.x<=0.&&validation.y!=OPTICAL_SILHOUETTE);
diagnosticReason(index,9u,validation.y==OPTICAL_SILHOUETTE);
diagnosticReason(index,10u,dN&&cE<.95);
diagnosticReason(index,12u,reflectedLightingLimited);
`:""}${s===void 0?"":`  
let wg=cameras[p.source].lens.w;
if(wg> ${F}.&&roughness>0.&&ni(x,p.current)){
let FV= ${F}./wg;
if(surfaceWeight>0.&&ni(tap.at,p.source)){surfaceWeight*=FV;}
if(virtualW>0.&&ni(virtualTap,p.source)){virtualW*=FV;}
}
`}  total[index]+=vec4f((tl-rX)*weight,weight);

var mA=rX;
var mF=reflection(virtualTap,p.source);

if(iW||vS){

let AM=smoothstep(footprint,2.*footprint,length(parallax));
var sZ=select(mix(cE,1.,AM),1.,!dN||roughness>=.15);
if(sZ<1.&&validation.x>0.&&weight>0.&&tap.support>=.95&&
code>0u&&code<65535u){
let qr=exp2((f32(code)-1.)/256.-120.);
let Fu=1.-smoothstep(.03,.20,qr/surface(x,p.current,0u).w);
let wp=1.-smoothstep(.15,.50,length(parallax));
sZ=mix(sZ,1.,.75*Fu*wp);
}
let BO=dominant*validation.x*sZ;
let Dd=mix(1.,(1.-BO)*(1.-mismatch)*fallback,trust);
var uK=select(weight*min(cE,Dd),0.,iW);
var uL=select(Eh*BO*trust,0.,iW);
if(uK>0.){uK*=lightingConfidence(x,tap.at,true);}
if(uL>0.){uL*=lightingConfidence(x,virtualTap,true);}
let tR=uK==0.&&surfaceWeight>0.;
let tT=uL==0.&&virtualW>0.;
if(tR||tT){
var lo=reflection(x,p.current);
var hi=lo;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let at=x+vec2i(dx,dy);
if(any(at<vec2i(0))||any(at>=vec2i(p.size))){continue;}
if(!bY(at,p.current,id,revision)||any(endpoint(at,p.current).xy!=record.xy)){continue;}
let rgb=reflection(at,p.current);
lo=min(lo,rgb);
hi=max(hi,rgb);
}
}
if(tR){mA=clamp(mA,lo,hi);}
if(tT){mF=clamp(mF,lo,hi);}
}
}
reflectedTotal[index]+=vec4f(mA*surfaceWeight+
mF*virtualW,surfaceWeight+virtualW);
if((p.mode&32u)!=0u){
let offset=p.size.x*p.size.y;
countReflectionTap(index,u32(validation.y));
reflectedTotal[index+offset]+=vec4f(f32(weight>0.),f32(virtualW>0.),f32(EZ.z>0.),1.);
}
}
`}const j=4096,X=32,Me=`
const GUIDE_MASK=65535u;
const CENTER_HIT=1u<<18u;
const NEARER_FOREGROUND=1u<<19u;
const HDR_OVERFLOW=1u<<20u;
const HDR_MISSING=1u<<21u;
const CLEAR_TRANSMISSION=1u<<22u;
`,N="r32uint",Be=4,oe=`
const METALLIC_THRESHOLD=0.10;
fn oW(roughness:vec2f,gloss:u32,reflections:bool)->u32{
let r=select(0.,roughness.x,abs(roughness.x)<=3.402823e38);
if(reflections&&!(roughness.y>METALLIC_THRESHOLD)){
if(gloss>>8u==0u){return u32(round(clamp(r,0.,1.)*65535.));}
return((gloss&255u)*257u)|((gloss>>8u)<<16u);
}

let tF=u32(round(clamp(roughness.y,0.,1.)*65530.));
let metallic=select(min(tF,6553u),max(tF,6554u),
roughness.y>METALLIC_THRESHOLD);
return u32(round(clamp(r,0.,1.)*65535.))|(metallic<<16u);
}
fn mP(record:u32)->vec3f{
let upper=record>>16u;
let metallic=upper>6553u;
return vec3f(f32(record&65535u)/65535.,f32(upper)/65530.,select(f32(upper)/255.,0.,metallic));
}
`,L=`${Me}
fn cr(at:vec2i,slot:u32)->u32{
return u32(textureLoad(motions,at,i32(slot),0).w);
}
fn gJ(at:vec2i,slot:u32)->vec4f{
let sample=textureLoad(motions,at,i32(slot),0);
return vec4f(sample.xyz,f32(u32(sample.w)&3u));
}
`,$e=`
const OVERFLOW_BUCKETS=${j}u;
struct Overflow{index:atomic<u32>,color:vec4f}
fn sr(index:u32,probe:u32,slot:u32)->u32{
return slot*OVERFLOW_BUCKETS+((index*2654435761u+probe)&(OVERFLOW_BUCKETS-1u));
}
`,zt=`
fn sR(at:vec2i,slot:u32,width:u32)->vec4f{
let value=textureLoad(hdr,at,i32(slot),0);
if((cr(at,slot)&HDR_OVERFLOW)==0u){return value;}
let key=u32(at.y)*width+u32(at.x)+1u;
for(var probe=0u;probe<OVERFLOW_BUCKETS;probe++){
let xl=sr(key,probe,slot);
let found=atomicLoad(&overflow[xl].index);
if(found==key){return overflow[xl].color;}
if(found==0u){break;}
}
return vec4f(0);
}
`,Ue=`
fn bs(at:vec2i,slot:u32,field:u32)->vec4f{
let surface=textureLoad(surfaces,at,i32(slot*2u+1u),0);
let hit=f32((cr(at,slot)&CENTER_HIT)!=0u);
if(field==1u){return vec4f(surface.w,0,0,hit);}
return vec4f(surface.xyz,hit);
}
`,St=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
struct Camera{vp:mat4x4f,lens:vec4f}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var surfaces:texture_2d_array<f32>;
@group(0)@binding(2)var ids:texture_2d_array<u32>;
@group(0)@binding(3)var<storage,read>cameras:array<Camera>;

fn mM(x:vec2i,frame:u32)->vec3u{return textureLoad(ids,x,i32(frame),0).xyz;}
fn dP(x:vec2i,frame:u32)->u32{return textureLoad(ids,x,i32(frame),0).w;}
fn bY(x:vec2i,frame:u32,id:vec3u,revision:u32)->bool{return all(mM(x,frame)==id)&&dP(x,frame)==revision;}
@group(0)@binding(6)var motions:texture_2d_array<f32>;
${L}
${Ue}
fn inside(q:vec2f)->bool{return all(q>=vec2f(0))&&all(q<=vec2f(p.size)-1.0);}
fn nearest(q:vec2f)->vec2i{return clamp(vec2i(floor(q+0.5)),vec2i(0),vec2i(p.size)-1);}
fn ft(q:vec2f,frame:u32,id:vec3u,revision:u32)->vec4f{
if(!inside(q)){return vec4f(0);}
let origin=vec2i(floor(q));let phase=fract(q);var value=vec4f(0);var weightSum=0.0;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=origin+vec2i(dx,dy);if(any(at>=vec2i(p.size))){continue;}
let sample=gJ(at,frame);
if(sample.w!=3.0||!bY(at,frame,id,revision)){continue;}
let weight=select(1.0-phase.x,phase.x,dx==1)*select(1.0-phase.y,phase.y,dy==1);
value+=sample*weight;weightSum+=weight;
}}
if(weightSum<=0.0){return vec4f(0);}
return vec4f(value.xyz/weightSum,3.0);
}
fn hS(q:vec2f,frame:u32,field:u32,id:vec3u,revision:u32)->vec4f{
if(!inside(q)){return vec4f(0);}
let origin=vec2i(floor(q));let phase=fract(q);var value=vec4f(0);var weightSum=0.0;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=origin+vec2i(dx,dy);if(any(at>=vec2i(p.size))||!bY(at,frame,id,revision)){continue;}
let sample=bs(at,frame,field);if(sample.w<=0.0){continue;}
let weight=select(1.0-phase.x,phase.x,dx==1)*select(1.0-phase.y,phase.y,dy==1);
value+=sample*weight;weightSum+=weight;
}}
if(weightSum<=0.0){return vec4f(0);}
value/=weightSum;
if(field==2u){value=vec4f(normalize(value.xyz),1.0);}
return value;
}
fn trace(q0:vec2f,id:vec3u,delta:i32,first:u32,capacity:u32)->vec4f{
let revision=dP(nearest(q0),first);
var q=q0;var depth=hS(q,first,1u,id,revision).x;var n=hS(q,first,2u,id,revision).xyz;
for(var step=0;step<abs(delta);step++){
let hw=i32(first)+select(-step,step+1,delta>0);
let nq=u32((hw+i32(capacity))%i32(capacity));
let xW=u32((hw-1+i32(capacity))%i32(capacity));
let EE=hS(q,select(xW,nq,delta<0),2u,id,revision);
if(EE.w<=0.0||dot(n,EE.xyz)<0.95){return vec4f(q,depth,0);}
var next=q;var motion=vec4f(0);
if(delta<0){
motion=ft(q,nq,id,revision);if(motion.w!=3.0){return vec4f(q,depth,0);}
next=q+motion.xy;depth=motion.z;
}else{
motion=ft(q,nq,id,revision);if(motion.w!=3.0){return vec4f(q,depth,0);}
next=q-motion.xy;
var found=true;
for(var iteration=0;iteration<4;iteration++){
let edge=ft(next,nq,id,revision);if(edge.w!=3.0){found=false;break;}
next=q-edge.xy;motion=edge;
}
if(!found){return vec4f(q,depth,0);}
let edge=ft(next,nq,id,revision);
if(edge.w!=3.0||length(next+edge.xy-q)>=0.05){return vec4f(q,depth,0);}
let hN=hS(next,nq,1u,id,revision);
if(hN.w<=0.0){return vec4f(q,depth,0);}
depth+=hN.x-motion.z;
}
if(!inside(next)){return vec4f(q,depth,0);}
let Fw=hS(next,select(nq,xW,delta<0),2u,id,revision);
if(Fw.w<=0.0||dot(n,Fw.xyz)<0.95){return vec4f(q,depth,0);}
q=next;n=Fw.xyz;
}
return vec4f(q,depth,1);
}
`,_t=St+`
@group(0)@binding(4)var<storage,read_write>mapping:array<vec4f>;
@group(0)@binding(5)var<storage,read_write>counts:array<atomic<u32>>;
fn reject(x:vec2i,q:vec4f,y:vec2i)->u32{
let pos=bs(x,p.a,0u);let id=mM(x,p.a);
let revision=dP(x,p.a);
if(!(pos.w>0.5)){return 0u;}
if(!(q.w>0.5&&inside(q.xy)&&q.z>0.0)){return 1u;}
if(!bY(y,p.b,id,revision)){return 2u;}
let depth=bs(y,p.b,1u);
if(!(depth.w>0.5&&abs(depth.x-q.z)<=0.015*max(q.z,depth.x))){return 3u;}
let n=bs(x,p.a,2u);let o=bs(y,p.b,2u);
if(!(n.w>0.5&&o.w>0.5)){return 4u;}
return 9u;
}
var<workgroup>uE:array<atomic<u32>,20>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u,@builtin(local_invocation_index)local:u32){
if(all(g.xy<p.size)){
let x=vec2i(g.xy);let path=trace(vec2f(x),mM(x,p.a),p.delta,p.a,p.pad);
let q=vec4f(path.xy,path.z,path.w);let y=nearest(q.xy);
let reason=reject(x,q,y);
let at=select(vec2f(-1),q.xy,reason>=2u);
mapping[g.y*p.size.x+g.x]=vec4f(at,select(0.0,1.0,reason==9u),f32(reason));
if(p.axis==1u){
atomicAdd(&uE[reason],1u);
if(g.x>=1000u&&g.y<330u){atomicAdd(&uE[reason+10u],1u);}
}
}
workgroupBarrier();
if(p.axis==1u&&local<20u){
let count=atomicLoad(&uE[local]);
if(count>0u){atomicAdd(&counts[local],count);}
}
}
`,qt=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var images:texture_2d_array<f32>;
@group(0)@binding(2)var<storage,read_write>total:array<vec4f>;
@group(0)@binding(3)var<storage,read_write>output:array<vec4f>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let color=textureLoad(images,vec2i(g.xy),i32(p.a),0);
let idx=g.y*p.size.x+g.x;
if(p.stage==0u){total[idx]=vec4f(color.rgb,1.0);return;}
output[idx]=vec4f(total[idx].rgb/total[idx].w,color.w);
}
`,Rt=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var inputImage:texture_2d_array<f32>;
@group(0)@binding(2)var outputImage:texture_storage_2d_array<rgba16float,write>;
fn reflect(x:i32,n:i32)->i32{return select(select(x,2*n-x-2,x>=n),-x,x<0);}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let x=vec2i(g.xy);var value=vec3f(0);var weights=0.0;
for(var k=-5;k<=5;k++){
let at=x+select(vec2i(k,0),vec2i(0,k),p.axis==1u);
let uv=vec2i(reflect(at.x,i32(p.size.x)),reflect(at.y,i32(p.size.y)));
let weight=exp(-0.5*pow(f32(abs(k))/1.2,2.0));
value+=textureLoad(inputImage,uv,i32(select(p.a,0u,p.axis==1u)),0).xyz*weight;weights+=weight;
}
textureStore(outputImage,x,i32(select(0u,p.a,p.axis==1u)),vec4f(value/weights,1));
}
`,Ie=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>input:array<vec4f>;
@group(0)@binding(2)var dst:texture_storage_2d_array<rgba16float,write>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
var color=input[g.y*p.size.x+g.x];
if(p.stage==4u){
let linear=max(color.rgb,vec3f(0));
let encoded=select(1.055*pow(linear,vec3f(1.0/2.4))-0.055,12.92*linear,linear<=vec3f(0.0031308));
color=vec4f(clamp(encoded,vec3f(0),vec3f(1))*255.0,255);
}
textureStore(dst,vec2i(g.xy),i32(p.a),color);
}
`,ne=r=>`
fn dP(id:u32)->u32{
var low=0u;var high=${r};
for(var iteration=0u;iteration<32u&&low<high;iteration++){
let mid=low+(high-low)/2u;let entry=revisions[mid];
if(entry.x==id){return entry.y;}
if(entry.x<id){low=mid+1u;}else{high=mid;}
}
return 0u;
}
`,Et=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>input:array<vec4u>;
@group(0)@binding(2)var<storage,read>revisions:array<vec2u>;
@group(0)@binding(3)var dst:texture_storage_2d_array<rgba32uint,write>;${ne("p.pad")}@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let identity=input[g.y*p.size.x+g.x];
textureStore(dst,vec2i(g.xy),i32(p.a),vec4u(identity.xyz,dP(identity.z)));
}
`,ce=`struct Params{size:vec2u,slot:u32,samples:u32,guideSlot:u32,revisionCount:u32}
@group(0)@binding(0)var<uniform>p:Params;
${Ae}
fn sourceIndex(at:vec2u)->u32{
return(p.size.y-1u-at.y)*p.size.x+at.x;
}`,Pt=`${ce}
@group(0)@binding(1)var<storage,read>center:array<AovResolvedCenter>;
@group(0)@binding(2)var<storage,read>accumulation:array<AovResolvedAccumulation>;
@group(0)@binding(3)var albedo:texture_2d<f32>;
@group(0)@binding(4)var color:texture_2d<f32>;
`,Ot=`${ce}
@group(0)@binding(1)var<storage,read>center:array<AovResolvedCenter>;
@group(0)@binding(2)var<storage,read>accumulation:array<AovResolvedAccumulation>;
@group(0)@binding(3)var<storage,read>albedo:array<vec4f>;
@group(0)@binding(4)var<storage,read>color:array<vec4f>;
`,Tt=`
struct Params{size:vec2u,slot:u32,centerRecords:u32,reflections:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>depth:array<vec4f>;
@group(0)@binding(2)var<storage,read>normal:array<vec4f>;
@group(0)@binding(3)var<storage,read>roughness:array<vec4f>;
@group(0)@binding(4)var<storage,read>albedo:array<vec4f>;
@group(0)@binding(5)var<storage,read>color:array<vec4f>;
@group(0)@binding(6)var<storage,read>motion:array<vec4f>;
`;function De(r,e=!1){const t=r?5:7;return`${e?Ot:r?Pt:Tt}@group(0)@binding(${t})var surfaceOut:texture_storage_2d_array<rgba16float,write>;
@group(0)@binding(${t+1})var hdrOut:texture_storage_2d_array<rgba16float,write>;
@group(0)@binding(${t+2})var motionOut:texture_storage_2d_array<rgba32float,write>;
${$e}
@group(0)@binding(${t+3})var<storage,read_write>overflow:array<Overflow>;
@group(0)@binding(${t+4})var materialOut:texture_storage_2d_array<${N},write>;
${Me}
${oe}
fn nearestHalf(value:f32)->f32{
let magnitude=abs(value);if(magnitude==0.||magnitude>65504.){return value;}
let step=select(exp2(floor(log2(magnitude))-10.),exp2(-24.),magnitude<exp2(-14.));
let scaled=magnitude/step;let lower=floor(scaled);let fraction=scaled-lower;
let EW=select(0.,1.,fraction>.5||(fraction==.5&&(u32(lower)&1u)==1u));
return sign(value)*(lower+EW)*step;
}
fn xR(value:vec4f)->vec4f{return vec4f(nearestHalf(value.x),nearestHalf(value.y),nearestHalf(value.z),nearestHalf(value.w));}
fn qH(at:vec2u)->vec2f{
${r?`  let primary=center[sourceIndex(at)+p.size.x*p.size.y];
return vec2f(bitcast<f32>(primary.identity.w),f32(primary.motion.w>0.0));`:`  if(p.centerRecords!=0u){
let source=2u*(p.size.x*p.size.y+(p.size.y-1u-at.y)*p.size.x+at.x);
return vec2f(depth[source].w,depth[source+1u].w);
}
return depth[at.y*p.size.x+at.x].xw;`}
}
fn yH(at:vec2i,hN:f32)->bool{
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let bG=at+vec2i(dx,dy);
if(any(bG<vec2i(0))||any(bG>=vec2i(p.size))){continue;}
let sample=qH(vec2u(bG));
if(sample.y>.5&&sample.x>0.&&sample.x<.96*hN){return true;}
}
}
return false;
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let i=g.y*p.size.x+g.x;
let at=vec2i(g.xy);
let layer=i32(p.slot);
let jj=qH(g.xy);
${r?`  let source=sourceIndex(g.xy);
let normalDepth=bitcast<vec4f>(center[source+p.size.x*p.size.y].identity);
let hit=jj.y>.5;
let surface=vec4f(normalDepth.xyz,jj.x);`:`  let gloss=select(0u,u32(max(0.,jj.y-1.)),p.centerRecords!=0u);
let hit=jj.y>.5;
let surface=vec4f(normal[i].xyz,jj.x);`}
textureStore(surfaceOut,at,layer*2,xR(surface));
textureStore(surfaceOut,at,layer*2+1,surface);

${r?`  let pixel=accumulation[source];
let hits=pixel.position.w;
let scale=select(0.0,1.0/max(hits,1.0),hits>0.0);
let r=vec4f(pixel.geometry.yzw*scale,hits/f32(max(p.samples,1u)));
textureStore(materialOut,at,layer,vec4u(oW(r.xy,0u,false),0,0,0));
let uo= ${e?"albedo[source] / f32(p.samples)":"textureLoad(albedo, at, 0)"};
let peak=max(uo.x,max(uo.y,uo.z));`:`  let r=roughness[i];
textureStore(materialOut,at,layer,vec4u(oW(r.xy,gloss,p.centerRecords!=0u&&p.reflections!=0u),0,0,0));
let peak=max(albedo[i].x,max(albedo[i].y,albedo[i].z));`}
let guide=u32(floor(255.*sqrt(clamp(peak,0.,1.))+.5));
let coverage=u32(floor(255.*clamp(r.w,0.,1.)+.5));
${r?`  let motion=center[source].motion;
let m=vec4f(motion.xy,motion.w,select(0.0,3.0,motion.w!=0.0));`:"  let m = motion[i];"}
var flags=u32(m.w)|(guide<<10u)|(coverage<<2u)|
select(0u,CENTER_HIT,hit);
${r?"":`  if(p.centerRecords!=0u&&jj.y== ${mt}){flags|=CLEAR_TRANSMISSION;}
`}  if(hit&&yH(at,jj.x)){flags|=NEARER_FOREGROUND;}

let rgba= ${e?"vec4f(color[source].rgb / select(f32(p.samples), albedo[source].w, albedo[source].w > 0.0), color[source].a / f32(p.samples))":r?"textureLoad(color, at, 0)":"color[i]"};
let Ha=vec4f(xR(vec4f(clamp(rgba.rgb,vec3f(-65504),vec3f(65504)),0.)).rgb,rgba.a);
if(any(!(abs(rgba)<=vec4f(65504)))){
flags|=HDR_MISSING;
let key=i+1u;
for(var probe=0u;probe<OVERFLOW_BUCKETS;probe++){
let xl=sr(key,probe,p.slot);
loop{
let CH=atomicCompareExchangeWeak(&overflow[xl].index,0u,key);
if(CH.exchanged){
overflow[xl].color=vec4f(rgba.rgb,select(nearestHalf(rgba.a),rgba.a,abs(rgba.a)>65504.));
flags=(flags&~HDR_MISSING)|HDR_OVERFLOW;
break;
}
if(CH.old_value!=0u){break;}
}
if((flags&HDR_OVERFLOW)!=0u){break;}
}
}
textureStore(hdrOut,at,layer,Ha);

textureStore(motionOut,at,layer,vec4f(m.xyz,f32(flags)));
}
`}const Gt=De(!1),At=De(!0);function kt(r){const e=r?"var<storage, read>":"var",t=r?"array<vec4f>":"texture_2d<f32>";return`${ce}
@group(0)@binding(1)var<storage,read>center:array<AovResolvedCenter>;
@group(0)@binding(2)var<storage,read>revisions:array<vec2u>;
@group(0)@binding(3) ${e} albedo: ${t};
@group(0)@binding(4) ${e} normal: ${t};
@group(0)@binding(5)var ids:texture_storage_2d_array<rgba32uint,write>;
@group(0)@binding(6)var guides:texture_storage_2d_array<rgba16float,write>;
${ne("p.revisionCount")}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let identity=center[sourceIndex(g.xy)].identity;
textureStore(ids,at,i32(p.slot),vec4u(identity.xyz,dP(identity.z)));
let sI=i32(p.guideSlot*2u);
${r?`let source=sourceIndex(g.xy);
let n=normal[source].xyz;
let nrm=select(vec4f(0),vec4f(n/f32(p.samples)*.5+.5,1),dot(n,n)>.1);
textureStore(guides,at,sI,albedo[source]/f32(p.samples));
textureStore(guides,at,sI+1,nrm);`:`
textureStore(guides,at,sI,textureLoad(albedo,at,0));
textureStore(guides,at,sI+1,textureLoad(normal,at,0));`}
}
`}const Ct=kt(!1);class We{device;label;buffer;constructor(e,t){this.device=e,this.label=t,this.buffer=this.create(8),this.device.queue.writeBuffer(this.buffer,0,new Uint32Array(2))}create(e){return this.device.createBuffer({label:this.label,size:e,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST})}write(e){const t=Math.max(8,e.length*8);if(t>this.buffer.size){const s=this.buffer;this.buffer=this.create(t),this.device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>s.destroy())}const i=new Uint32Array(Math.max(2,e.length*2));for(let s=0;s<e.length;s++)i[s*2]=e[s][0],i[s*2+1]=e[s][1];return this.device.queue.writeBuffer(this.buffer,0,i),this.buffer}dispose(){this.buffer.destroy()}}const I={buffer:{type:"read-only-storage"}},ze={buffer:{type:"uniform"}},D={texture:{sampleType:"unfilterable-float"}},E=r=>({storageTexture:{format:r,viewDimension:"2d-array"}});class ue{device;width;height;capacity;guideCapacity;offAxis;bytes;frames=new Map;jitters=new Map;resources=new Map;guideFrames=new Map;revisions;capturePipeline;guidePipeline;idPipeline;reflectionPipeline;reflections;eligibleReflectionPipeline;eligibilitySlots=new Set;params;surface;motion;material;id;raw;guides;meta;overflow;customGuides;static async create(e,t,i,s,a,o,n=!1,c=!1,u=!1,l=!1){const d=new ue(e,t,i,s,a,c);try{return await d.init(o,n,u,l),d}catch(p){throw d.dispose(),p}}constructor(e,t,i,s,a,o){this.device=e,this.width=t,this.height=i,this.capacity=s,this.guideCapacity=a,this.offAxis=o,this.bytes=t*i*16}texture(e,t,i="rgba16float"){const s=this.device.createTexture({label:e,size:[this.width,this.height,t],format:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_SRC}),a=i===N?Be:i==="rgba16float"?8:16;return this.resources.set(s,this.width*this.height*t*a),s}buffer(e,t,i=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC){const s=this.device.createBuffer({label:e,size:t,usage:i});return this.resources.set(s,t),s}createPipeline(e,t,i){const s=this.device.createShaderModule({label:e,code:t}),a=i?this.device.createPipelineLayout({bindGroupLayouts:[this.device.createBindGroupLayout({entries:i.map((o,n)=>({...o,binding:n,visibility:GPUShaderStage.COMPUTE}))})]}):"auto";return this.device.createComputePipelineAsync({label:e,layout:a,compute:{module:s,entryPoint:"main"}})}async init(e,t,i,s){const a=this.device;this.surface=this.texture("Temporal surface history",this.capacity*2),this.motion=this.texture("Temporal motion and surface flags",this.capacity,"rgba32float"),this.material=this.texture("Temporal surface materials",this.capacity,N),this.id=this.texture("Temporal IDs and material revisions",this.capacity,"rgba32uint"),this.raw=this.texture("Temporal HDR history",this.capacity),this.guides=this.texture("Temporal spatial guides",this.guideCapacity*2),this.meta=this.buffer("Temporal cameras",this.capacity*80),this.overflow=this.buffer("Temporal HDR overflow",this.capacity*j*X),this.params=this.buffer("Temporal capture parameters",32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),this.revisions=new We(a,"Temporal material revision table"),e&&(this.customGuides=Array.from({length:this.guideCapacity},()=>({albedo:this.buffer("Temporal custom albedo guide",this.bytes),normal:this.buffer("Temporal custom normal guide",this.bytes)}))),s?[this.capturePipeline,this.guidePipeline]=await Promise.all([this.createPipeline("Temporal AOV record capture",At,[ze,I,I,D,D,E("rgba16float"),E("rgba16float"),E("rgba32float"),{buffer:{type:"storage"}},E(N)]),this.createPipeline("Temporal AOV identity and guide capture",Ct,[ze,I,I,D,D,E("rgba32uint"),E("rgba16float")])]):(this.capturePipeline=await this.createPipeline("Temporal history capture",Gt),this.guidePipeline=await this.createPipeline("Temporal guide capture",Ie),this.idPipeline=await this.createPipeline("Temporal ID capture",Et)),t&&(this.reflections={radiance:this.texture("Temporal reflected radiance",this.capacity),endpoint:this.texture("Temporal reflection endpoints and motion",this.capacity,"rgba32uint")},this.reflectionPipeline=await this.createPipeline("Temporal reflection capture",we(!1,this.offAxis,!1,!0)),i&&await this.enableEndpointEligibility())}get endpointEligibilityBytes(){return H(this.width*this.height)*this.capacity}async enableEndpointEligibility(){const e=this.reflections;if(!e||e.eligibility)return;const t=await this.createPipeline("Temporal reflection capture with endpoint eligibility",we(!1,this.offAxis,!0)),i=this.device;i.pushErrorScope("out-of-memory");const s="Temporal reflection endpoint eligibility",a=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;let o;try{o=i.createBuffer({label:s,size:this.endpointEligibilityBytes,usage:a})}finally{const n=await i.popErrorScope();if(n)throw o?.destroy(),n}o&&(this.resources.set(o,this.endpointEligibilityBytes),e.eligibility=o,this.eligibleReflectionPipeline=t)}hasEndpointEligibility(e){return this.eligibilitySlots.has(this.slot(e))}slot(e){return e%this.capacity}guideSlot(e){return e%this.guideCapacity}jitter(e){return this.jitters.get(this.slot(e))}jitterMotion(e,t){const i=this.jitter(e),s=this.jitter(t);return i&&s?[i[0]-s[0],s[1]-i[1]]:[0,0]}captureAovRecords(e,t,i,s){const{queue:a}=this.device,o=this.slot(e),n=this.guideSlot(e),{center:c,accumulation:u,samples:l}=i.records,d=this.revisions.write(s);a.writeBuffer(this.params,0,new Uint32Array([this.width,this.height,o,l,n,s.length]));const p=this.device.createCommandEncoder({label:"Temporal AOV capture"}),f=j*X;p.clearBuffer(this.overflow,o*f,f);const h=i.albedo.createView(),v=m=>m.createView({dimension:"2d-array"});this.encode(p,this.capturePipeline,[c,u,h,i.color.createView(),v(this.surface),v(this.raw),v(this.motion),this.overflow,v(this.material)]),this.encode(p,this.guidePipeline,[c,d,h,i.normal.createView(),v(this.id),v(this.guides)]),a.submit([p.finish()]),this.writeCamera(t,o),t.jitter?this.jitters.set(o,t.jitter):this.jitters.delete(o),this.frames.set(o,e),this.guideFrames.set(n,e)}async capture(e,t,i,s=[],a,o){const n=this.device;if(this.reflections&&!a)throw new Error("Temporal capture is missing reflection inputs.");const c=this.slot(e),u=this.guideSlot(e),l=(a?.samples??0)>F?this.reflections?.eligibility:void 0,d=n.createCommandEncoder({label:"Clear temporal overflow and copy custom guides"}),p=j*X;if(d.clearBuffer(this.overflow,c*p,p),l){const v=H(this.width*this.height);d.clearBuffer(l,c*v,v)}const f=this.customGuides?.[u];f&&(d.copyBufferToBuffer(i.albedo,0,f.albedo,0,this.bytes),d.copyBufferToBuffer(i.normal,0,f.normal,0,this.bytes)),n.queue.submit([d.finish()]),this.dispatch(this.capturePipeline,[c,+!!o,+!!a],[o??i.centerDepth,i.centerNormal,i.roughness,i.albedo,i.color,i.motion,this.surface,this.raw,this.motion,this.overflow,this.material]),this.writeCamera(t,c,l?a.samples:0),this.reflections&&a&&this.dispatch(l?this.eligibleReflectionPipeline:this.reflectionPipeline,[c,a.samples],[a.radiance,a.albedo,a.records,i.color,this.reflections.radiance,this.reflections.endpoint,this.meta,...l?[l]:[]]);const h=this.revisions.write(s);this.dispatch(this.idPipeline,[c,0,0,0,0,s.length],[i.id,h,this.id]),this.dispatch(this.guidePipeline,[u*2,0,0,0],[i.albedo,this.guides]),this.dispatch(this.guidePipeline,[u*2+1,0,0,0],[i.normal,this.guides]),l?this.eligibilitySlots.add(c):this.eligibilitySlots.delete(c),this.frames.set(c,e),this.guideFrames.set(u,e)}getCustomGuides(e){const t=this.guideSlot(e);if(!this.customGuides||this.guideFrames.get(t)!==e)throw new Error("Missing custom guides for frame "+e);return this.customGuides[t]}dispatch(e,t,i){const s=this.device;s.queue.writeBuffer(this.params,0,new Uint32Array([this.width,this.height,...t]));const a=s.createCommandEncoder();this.encode(a,e,i.map(o=>o instanceof GPUBuffer?o:o.createView({dimension:"2d-array"}))),s.queue.submit([a.finish()])}encode(e,t,i){const a=this.device.createBindGroup({layout:t.getBindGroupLayout(0),entries:[this.params,...i].map((n,c)=>({binding:c,resource:n instanceof GPUBuffer?{buffer:n}:n}))}),o=e.beginComputePass({label:t.label});o.setPipeline(t),o.setBindGroup(0,a),o.dispatchWorkgroups(Math.ceil(this.width/8),Math.ceil(this.height/8)),o.end()}writeCamera(e,t,i=0){this.device.queue.writeBuffer(this.meta,t*80,new Float32Array([...Array.from(e.viewProjection),this.height*e.projection[5]*.5,e.apertureRadius,e.focusDistance,i]))}memory(){return{total:[...this.resources.values()].reduce((e,t)=>e+t,0)+this.revisions.buffer.size}}dispose(){this.revisions?.dispose();for(const e of this.resources.keys())e.destroy();this.resources.clear()}}const V=.16,je=V/4,W=[0,0,0];function Lt(r){const e=[];for(const t of r){const{type:i}=t;if(i!=="AmbientLight"&&i!=="DirectionalLight"&&i!=="RectLight"&&i!=="SpotLight"||i==="RectLight"&&t.texture||i==="SpotLight"&&t.iesProfile)return;const s=i==="RectLight"?[...t.transform,...t.size,t.spread]:i==="SpotLight"?[...t.transform,t.radius,t.innerAngle,t.outerAngle]:[],a=i==="DirectionalLight"?Array.from(t.transform).slice(8,11):void 0;e.push({type:i,shape:s,axis:a,power:t.color.map(o=>o*t.intensity)})}return e}function Se(r,e,t,i){const s=r.map((c,u)=>e[u]-c),a=Math.max(...s.map(Math.abs));if(!a)return 0;const o=a/Math.max(...r,...e);if(o<V)return o;const n=(c,u)=>{if(!c||!u)return!1;const l=c.map((f,h)=>u[h]-f),d=Math.max(...l.map(Math.abs))/a,p=Math.min(Math.max(...r),Math.max(...e))===0;return d>=.65&&d<=(p?6:1.35)&&s.every((f,h)=>Math.abs(l[h]/d-f)<=.25*a)};return n(t,r)||n(e,i)?je:1/0}function _e(r,e,t,i){if(r.revision===e.revision)return 0;if(!r.sources||!e.sources||r.sources.length!==e.sources.length)return 1/0;let s=0;for(let a=0;a<r.sources.length;a++){const o=r.sources[a],n=e.sources[a];if(o.type!==n.type||o.shape.some((c,u)=>c!==n.shape[u]))return 1/0;o.axis&&n.axis&&(s=Math.max(s,4*Math.hypot(...o.axis.map((c,u)=>c-n.axis[u])))),s=Math.max(s,Se(o.power,n.power,t?.sources?.[a]?.power,i?.sources?.[a]?.power))}if(r.emissionRevision!==e.emissionRevision)for(const a of new Set([...r.emissions.keys(),...e.emissions.keys()]))s=Math.max(s,Se(r.emissions.get(a)??W,e.emissions.get(a)??W,t&&(t.emissions.get(a)??W),i&&(i.emissions.get(a)??W)));return s<V?s:1/0}class Mt{recent=[];epoch=0;steps=[];detail=[];add(e,t,i,s,a=0){this.epoch!==a&&(this.recent.length=0,this.epoch=a);const o={sources:Lt(e),revision:t,emissions:i,emissionRevision:s},n=this.recent.at(-1);return this.steps.push(n&&n.emissionRevision===s?_e(n,o):1/0),this.detail.push(this.steps.at(-1)),n&&this.recent.length>=2&&(this.detail[this.detail.length-2]=_e(this.recent.at(-2),n,this.recent.at(-3),o)),this.recent.push(o),this.recent.length>3&&this.recent.shift(),this.steps.at(-1)===0}weight(e,t,i=!1){let s=0;for(let a=Math.min(e,t)+1;a<=Math.max(e,t);a++){const o=(i?this.detail:this.steps)[a];s+=i&&Number.isFinite(o)?Math.min(je,o):o}return i?Math.exp(-((s/.55)**2)):s<V?Math.exp(-((s/.1)**2)):0}}class Bt{poses=new WeakMap;token=0;capture(e){const t=[];for(const i of e){if(i.instanceData||!i.visible)continue;const s=this.poses.get(i),{geometry:a,transform:o}=i,n=s&&(a!==s.geometry||a.version!==s.version||s.transform.some((c,u)=>c!==o[u]));(!s||n)&&this.poses.set(i,{geometry:a,transform:Array.from(o),version:a.version,token:++this.token}),n||t.push([i.aovId,this.poses.get(i).token])}return t.sort((i,s)=>i[0]-s[0])}}function $t(r,e){const t=Array.from(r);for(let a=0;a<4;a++)t[a*4+2]=a===2?-1:0,t[a*4+3]=a===3?1:0;const i=se(new Float64Array(16),t,e),s=ke(new Float64Array(16),i);if(!s)throw new Error("Stabilization requires an invertible camera.");return{matrix:i,inverse:s,perspective:r[11]!==0}}const A=r=>r*2+1,k=80;function Ut(r,e,t){return A(e)*(32*r+k)+(64*e+16)*r+16+Math.max(1,t)*8}const It=`
struct Params{size:vec2u,frame:u32,count:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>image:array<vec4f>;
@group(0)@binding(2)var surfaces:texture_2d_array<f32>;
@group(0)@binding(3)var ids:texture_2d_array<u32>;
@group(0)@binding(4)var<storage,read>revisions:array<vec2u>;
@group(0)@binding(5)var colors:texture_storage_2d<rgba16float,write>;
@group(0)@binding(6)var low:texture_storage_2d<rgba16float,write>;
@group(0)@binding(7)var keys:texture_storage_2d<rgba32uint,write>;
${ne("p.count")}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let color=image[g.y*p.size.x+g.x];
let id=textureLoad(ids,at,i32(p.frame),0);
let depth=textureLoad(surfaces,at,i32(p.frame*2u),0).w;
var token=dP(id.x);
var base=vec3f(0);
var weight=0.;

for(var y=-2;y<=2;y++){for(var x=-2;x<=2;x++){
let q=clamp(at+vec2i(x,y),vec2i(0),vec2i(p.size)-1);
let other=textureLoad(ids,q,i32(p.frame),0).x;
if(other!=id.x&&other!=0xffffffffu&&dP(other)==0u){token=0u;}
}}
for(var y=-4;y<=4;y++){for(var x=-4;x<=4;x++){
let Dr=vec2u(clamp(at+vec2i(x,y),vec2i(0),vec2i(p.size)-1));
let w=exp(-.125*f32(x*x+y*y));
base+=image[Dr.y*p.size.x+Dr.x].rgb*w;
weight+=w;
}}
textureStore(colors,at,color);
textureStore(low,at,vec4f(base/weight,1));
textureStore(keys,at,vec4u(token,id.zw,bitcast<u32>(depth)));
}
`,Dt=`
struct Params{size:vec2u,count:u32,perspective:u32}
struct Tap{transform:mat4x4f,layer:f32,perspective:f32,strength:f32,lighting:f32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>taps:array<Tap>;
@group(0)@binding(2)var colors:texture_2d_array<f32>;
@group(0)@binding(3)var low:texture_2d_array<f32>;
@group(0)@binding(4)var keys:texture_2d_array<u32>;
@group(0)@binding(5)var linearSampler:sampler;
@group(0)@binding(6)var<storage,read_write>result:array<vec4f>;

fn Ft(rgb:vec3f)->vec3f{return rgb-dot(rgb,vec3f(.299,.587,.114));}
fn DJ(x:f32)->f32{return x*x*x*x;}
fn peak(x:vec3f)->f32{return max(abs(x.x),max(abs(x.y),abs(x.z)));}

@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let i=g.y*p.size.x+g.x;
let layer=i32(taps[0].layer);
let at=vec2i(g.xy);
let key=textureLoad(keys,at,layer,0);
let center=textureLoad(colors,at,layer,0).rgb;
let depth=bitcast<f32>(key.w);
result[i]=vec4f(center,0);
if(key.x==0u||!(depth>0.&&depth<=65504.)){return;}
let size=vec2f(p.size);
let ndc=((vec2f(at)+.5)/size-.5)*vec2f(2,-2);
let point=vec4f(ndc*select(1.,depth,p.perspective!=0u),depth,1.);
let base=textureLoad(low,at,layer,0).rgb;
var guide=center;
var support=0.;
var displacement=0.;
var illumination=vec4f(0,0,0,1);
var tint=vec4f(0,0,0,1);
var GJ=vec3f(0);

for(var iteration=0;iteration<2;iteration++){
var sum=vec4f(center,1);
for(var k=1u;k<p.count;k++){
let tap=taps[k];
let pos=tap.transform*point;
if(!(pos.z>0.)){continue;}
let uv=pos.xy/select(1.,pos.z,tap.perspective>0.)*vec2f(.5,-.5)+.5;
let pixel=uv*size;
if(any(pixel<vec2f(.5))||any(pixel>size-.5)){continue;}
let slot=i32(tap.layer);
let other=textureLoad(keys,vec2i(pixel),slot,0);
if(any(other.xyz!=key.xyz)||abs(bitcast<f32>(other.w)-pos.z)>.015*pos.z){continue;}
let rgb=textureSampleLevel(colors,linearSampler,uv,slot,0.).rgb;
let shift=textureSampleLevel(low,linearSampler,uv,slot,0.).rgb-base;

if(iteration==0){
let gap=abs(slot-layer);
let dt=f32(min(gap,i32(arrayLength(&taps))-gap));
let local=vec4f(shift,1)*tap.strength/(1.+DJ(peak(shift)/26.));

illumination+=local*exp(-.5*dt*dt/(2.3*2.3));
tint+=local*exp(-.5*dt*dt/(1.4*1.4));
}
let bounded=clamp(shift,vec3f(-36),vec3f(36));
let correction=bounded+clamp(Ft(shift-bounded),vec3f(-10),vec3f(10));
let adjusted=rgb+(GJ-correction)*tap.lighting;
let limit=select(55.,44.,iteration==1);
let residual=peak(adjusted-guide);
let GA=peak(shift-.65*(guide-center));
let scale=mix(22.,47.,tap.lighting);
let valid=(1.-smoothstep(40.,64.,GA))*(1.-smoothstep(55.,85.,residual));
let w=valid*select(tap.strength*tap.strength,tap.strength,iteration==1)/
(1.+DJ(residual/limit)+DJ(GA/scale));
sum+=vec4f(adjusted,1)*w;
displacement=max(displacement,min(w*4.,1.)*length(pixel-vec2f(at)-.5));
}
let average=illumination.rgb/illumination.w;
GJ=average+Ft(tint.rgb/tint.w-average);
guide=sum.rgb/sum.w;
support=sum.w-1.;
}
result[i]=vec4f(guide,min(1.,support/6.)*min(1.,displacement/1.5));
}
`,Wt=`
struct Params{size:vec2u,count:u32,perspective:u32}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>input:array<vec4f>;
@group(0)@binding(2)var<storage,read_write>output:array<vec4f>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let i=g.y*p.size.x+g.x;
let color=input[i];
var support=color.w;
var base=vec3f(0);
for(var y=-1;y<=1;y++){for(var x=-1;x<=1;x++){
let q=vec2u(clamp(vec2i(g.xy)+vec2i(x,y),vec2i(0),vec2i(p.size)-1));
let value=input[q.y*p.size.x+q.x];
base+=value.rgb;
support=min(support,value.w);
}}
let detail=clamp(.55*(color.rgb-base/9.),vec3f(-6),vec3f(6));
output[i]=vec4f(clamp(color.rgb+detail*support,vec3f(0),vec3f(255)),255);
}
`;class le{history;radius;capture;gather;resolve;lights=new Mt;surfaces=new Bt;cameras=new Map;pending=new Map;table;colors;low;keys;params;taps;scratch;sampler;static async create(e,t){const i=e.device;async function s(a,o){const n=i.createShaderModule({label:a,code:o});return i.createComputePipelineAsync({label:a,layout:"auto",compute:{module:n,entryPoint:"main"}})}return new le(e,t,await s("Static surface capture",It),await s("Static surface reconstruction",Dt),await s("Static detail resolve",Wt))}constructor(e,t,i,s,a){this.history=e,this.radius=t,this.capture=i,this.gather=s,this.resolve=a;const{device:o,width:n,height:c,bytes:u}=e,l=A(t),d=(p,f)=>o.createTexture({label:p,format:f,size:[n,c,l],usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});this.colors=d("Static surface colors","rgba16float"),this.low=d("Local illumination","rgba16float"),this.keys=d("Stationary surface keys","rgba32uint"),this.sampler=o.createSampler({magFilter:"linear",minFilter:"linear"}),this.table=new We(o,"Stationary mesh intervals"),this.params=o.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.taps=o.createBuffer({size:l*k,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.scratch=o.createBuffer({size:u,usage:GPUBufferUsage.STORAGE})}record(e,t,i,s){this.cameras.set(e,$t(i,s)),this.pending.set(e,this.surfaces.capture(t.meshes))}dispatch(e,t){const{device:i,width:s,height:a}=this.history,o=i.createBindGroup({layout:e.getBindGroupLayout(0),entries:[{buffer:this.params},...t].map((u,l)=>({binding:l,resource:u}))}),n=i.createCommandEncoder(),c=n.beginComputePass();c.setPipeline(e),c.setBindGroup(0,o),c.dispatchWorkgroups(Math.ceil(s/8),Math.ceil(a/8)),c.end(),i.queue.submit([n.finish()])}store(e,t){const{device:i,width:s,height:a,surface:o,id:n}=this.history,c=this.pending.get(e);this.pending.delete(e);const u={dimension:"2d",baseArrayLayer:e%A(this.radius),arrayLayerCount:1};i.queue.writeBuffer(this.params,0,new Uint32Array([s,a,this.history.slot(e),c.length])),this.dispatch(this.capture,[{buffer:t},o.createView(),n.createView(),{buffer:this.table.write(c)},this.colors.createView(u),this.low.createView(u),this.keys.createView(u)])}filter(e,t,i){const{device:s,width:a,height:o,bytes:n}=this.history,c=this.cameras.get(e),u=A(this.radius),l=new Float32Array(u*k/4);let d=0;const p=h=>{if(i[h]!==i[e])return;const v=Math.abs(e-h),m=Math.cos(.5*Math.PI*v/(this.radius+1))**2*this.lights.weight(e,h,!0);if(m<.003)return;const g=this.cameras.get(h),y=d++*k/4;l.set(se(new Float64Array(16),g.matrix,c.inverse),y);const S=this.lights.weight(e,h);l.set([h%u,Number(g.perspective),m,.96*(1-S**2)],y+16)};p(e);for(let h=Math.max(0,e-this.radius);h<Math.min(t,e+this.radius+1);h++)h!==e&&p(h);this.cameras.delete(e-this.radius),s.queue.writeBuffer(this.taps,0,l),s.queue.writeBuffer(this.params,0,new Uint32Array([a,o,d,Number(c.perspective)])),this.dispatch(this.gather,[{buffer:this.taps},this.colors.createView(),this.low.createView(),this.keys.createView(),this.sampler,{buffer:this.scratch}]);const f=s.createBuffer({label:"Stabilized temporal output",size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});return this.dispatch(this.resolve,[{buffer:this.scratch},{buffer:f}]),f}dispose(){this.table.dispose(),this.colors.destroy(),this.keys.destroy(),this.low.destroy(),this.params.destroy(),this.taps.destroy(),this.scratch.destroy()}}const de=`
struct Params{size:vec2u,a:u32,b:u32,delta:i32,stage:u32,axis:u32,pad:u32}
@group(0)@binding(0)var<uniform>p:Params;
fn sq(x:f32)->f32{return x*x;}
fn bounded(x:vec2f)->bool{return all(x>=vec2f(0))&&all(x<=vec2f(p.size-1u));}
`,jt=de+`
@group(0)@binding(1)var source:texture_2d_array<f32>;
@group(0)@binding(2)var reduced:texture_storage_2d_array<rgba16float,write>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=textureDimensions(reduced))){return;}
let x=vec2i(g.xy)*2;
let end=vec2i(textureDimensions(source))-1;
var value=0.0;
for(var y=0;y<2;y++){
for(var k=0;k<2;k++){
let s=textureLoad(source,min(x+vec2i(k,y),end),i32(p.a),0).rgb;
value+=dot(s,vec3f(0.299,0.587,0.114));
}
}
textureStore(reduced,vec2i(g.xy),i32(p.a),vec4f(vec3f(value*0.25),1));
}
`,Ne=`
fn Ap(size:vec2u)->vec2u{return(size+2u)/3u;}
fn ET(x:vec2f)->vec2f{return(x-1.0)/3.0;}
`;function ie(r,e){return`
fn ${r}(x:vec2f,size:vec2u)->vec2f{
let uv=clamp(ET(x),vec2f(0),vec2f(size-1u));
let i=vec2u(floor(uv));let j=min(i+1u,size-1u);let f=fract(uv);
return mix(mix(${e}[i.y*size.x+i.x],${e}[i.y*size.x+j.x],f.x),
mix(${e}[j.y*size.x+i.x],${e}[j.y*size.x+j.x],f.x),f.y);
}
`}const Nt=de+Ne+`
@group(0)@binding(1)var image:texture_2d_array<f32>;
@group(0)@binding(2)var<storage,read>coarse:array<vec2f>;
@group(0)@binding(3)var<storage,read>geometry:array<vec4f>;
@group(0)@binding(4)var<storage,read_write>flow:array<vec2f>;
`+ie("sampleCoarse","coarse")+`
fn pixel(x:vec2i,frame:u32)->f32{
return textureLoad(image,clamp(x,vec2i(0),vec2i(textureDimensions(image))-1),i32(frame),0).r;
}
fn sample(x:vec2f,frame:u32)->f32{
let i=vec2i(floor(x));let f=fract(x);
return mix(mix(pixel(i,frame),pixel(i+vec2i(1,0),frame),f.x),
mix(pixel(i+vec2i(0,1),frame),pixel(i+vec2i(1,1),frame),f.x),f.y);
}
fn nC(center:vec2f,motion:vec2f)->f32{
var sum=0.0;var GI=0.0;
for(var y=-3;y<=4;y++){
for(var x=-3;x<=4;x++){
let at=center+vec2f(f32(x),f32(y));
let diff=sample(at+motion,p.b)-sample(at,p.a);
sum+=diff;GI+=diff*diff;
}
}
return(GI-0.98*sum*sum/64.0)/64.0;
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
let size=textureDimensions(image);let n=Ap(size);
if(any(g.xy>=n)){return;}
let center=min(vec2f(g.xy)*3.0+1.0,vec2f(size-1u));
let scale=f32(p.axis);
let full=clamp((center+0.5)*scale-0.5,vec2f(0),vec2f(p.size-1u));
let at=vec2u(round(full));
let geo=geometry[at.y*p.size.x+at.x];
var motion=vec2f(0);
if(p.axis<8u){
motion=2.0*sampleCoarse((center+0.5)*0.5-0.5,Ap((size+1u)/2u));
}
var best=nC(center,motion);
if(p.stage==5u){
motion=coarse[g.y*n.x+g.x];
best=nC(center,motion);
let own=motion;
var average=own;
var count=1.0;
for(var y=-1;y<=1;y++){
for(var x=-1;x<=1;x++){
if(x==0&&y==0){continue;}
let near=vec2u(clamp(vec2i(g.xy)+vec2i(x,y),vec2i(0),vec2i(n)-1));
let candidate=coarse[near.y*n.x+near.x];
let Be=dot(candidate-own,candidate-own);
let cost=nC(center,candidate)+0.015*Be;
if(cost<best){motion=candidate;best=cost;}
let weight=exp(-Be/0.6);
average+=candidate*weight;count+=weight;
}
}
average/=count;
if(nC(center,average)<=best+0.25){motion=average;}
}
if(p.stage!=5u&&geo.w>=2.0){
let candidate=(geo.xy-vec2f(at))/scale;
let error=nC(center,candidate);
if(error<best){motion=candidate;best=error;}
}

let seed=motion;
let step=select(1.0,2.0,p.axis==8u);
for(var y=-1;y<=1&&p.stage!=5u;y++){
for(var x=-1;x<=1;x++){
let offset=vec2f(f32(x),f32(y))*step;
let error=nC(center,seed+offset)+0.02*dot(offset,offset);
if(error<best){motion=seed+offset;best=error;}
}
}
let base=motion;
for(var iteration=0u;iteration<select(6u,2u,p.stage==5u);iteration++){
var gx=0.0;var gy=0.0;var dd=0.0;
var xx=0.0;var xy=0.0;var yy=0.0;var xd=0.0;var yd=0.0;
for(var y=-3;y<=4;y++){
for(var x=-3;x<=4;x++){
let at=center+vec2f(f32(x),f32(y));
let q=at+motion;
let diff=sample(q,p.b)-sample(at,p.a);
let dx=0.5*(sample(q+vec2f(1,0),p.b)-sample(q-vec2f(1,0),p.b));
let dy=0.5*(sample(q+vec2f(0,1),p.b)-sample(q-vec2f(0,1),p.b));
gx+=dx;gy+=dy;dd+=diff;
xx+=dx*dx;xy+=dx*dy;yy+=dy*dy;xd+=dx*diff;yd+=dy*diff;
}
}
xx+=3.0-gx*gx/64.0;xy-=gx*gy/64.0;yy+=3.0-gy*gy/64.0;
xd-=gx*dd/64.0;yd-=gy*dd/64.0;
let update=vec2f(yy*xd-xy*yd,xx*yd-xy*xd)/max(xx*yy-xy*xy,1e-5);
let bound=select(2.0,0.35,p.stage==5u);
motion=base+clamp(motion-base-clamp(update,vec2f(-1),vec2f(1)),vec2f(-bound),vec2f(bound));
}
flow[g.y*n.x+g.x]=motion;
}
`;function Ft(r=!1){return de+Ne+`
@group(0)@binding(1)var images:texture_2d_array<f32>;
@group(0)@binding(2)var blurred:texture_2d_array<f32>;
@group(0)@binding(3)var<storage,read>geometry:array<vec4f>;
@group(0)@binding(4)var<storage,read>forward:array<vec2f>;
@group(0)@binding(5)var<storage,read>backward:array<vec2f>;
@group(0)@binding(6)var<storage,read_write>total:array<vec4f>;
@group(0)@binding(7)var<storage,read_write>paths:array<u32>;
@group(0)@binding(8)var<storage,read>reverseGeometry:array<vec4f>;
@group(0)@binding(9)var identities:texture_2d_array<u32>;
@group(0)@binding(10)var<storage,read>changedMaterials:array<u32>;
`+ie("sampleForward","forward")+ie("sampleBackward","backward")+`
fn sample(image:texture_2d_array<f32>,x:vec2f,frame:u32)->vec3f{
let uv=clamp(x,vec2f(0),vec2f(p.size-1u));
let i=vec2i(floor(uv));let j=min(i+1,vec2i(p.size)-1);let f=fract(uv);
let a=textureLoad(image,i,i32(frame),0).rgb;
let b=textureLoad(image,vec2i(j.x,i.y),i32(frame),0).rgb;
let c=textureLoad(image,vec2i(i.x,j.y),i32(frame),0).rgb;
let d=textureLoad(image,j,i32(frame),0).rgb;
return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let i=g.y*p.size.x+g.x;
let row=p.b*p.pad;let xt=changedMaterials[row];let material=textureLoad(identities,vec2i(g.xy),i32(p.axis),0).z;
if(xt==0xffffffffu){paths[i]=0u;return;}
var low=0u;var high=xt;var changed=false;
for(var iteration=0u;iteration<32u&&low<high;iteration++){
let mid=low+(high-low)/2u;let id=changedMaterials[row+1u+mid];
if(id==material){changed=true;break;}if(id<material){low=mid+1u;}else{high=mid;}
}
if(changed){paths[i]=0u;return;}
let x=vec2f(g.xy);let n=Ap((p.size+1u)/2u);
let flow=sampleForward((x+0.5)*0.5-0.5,n)*2.0;
let wI=x+flow;
let geo=geometry[i];
let center=textureLoad(blurred,vec2i(g.xy),i32(p.a),0).rgb;
let imageDiff=abs(sample(blurred,wI,p.b)-center);
let geoDiff=abs(sample(blurred,geo.xy,p.b)-center);
let distance=length(geo.xy-wI);
${r?`
var flatPatch=p.stage!=0u&&geo.z>0.;
if(flatPatch){
let source=sample(blurred,geo.xy,p.b);
for(var axis=0;axis<2;axis++){
let step=select(vec2f(2,0),vec2f(0,2),axis==1);
for(var side=-1;side<=1;side+=2){
let offset=f32(side)*step;
let change=max(abs(sample(blurred,x+offset,p.a)-center),abs(sample(blurred,geo.xy+offset,p.b)-source));
if(max(change.r,max(change.g,change.b))>10.){flatPatch=false;}
}
}
}
`:""}  let qW=geo.z>0.0&&(${r?"flatPatch || ":""}distance<=0.5||
(distance<=1.5&&dot(geoDiff-imageDiff,vec3f(1.0/3.0))<=0.5));
let y=select(wI,geo.xy,qW);
var reverse=sampleBackward((y+0.5)*0.5-0.5,n)*2.0;
${r?`  var validRoundTrip=false;
`:""}  if(qW){
let at=vec2u(round(y));
let wY=reverseGeometry[at.y*p.size.x+at.x];
if(wY.z>0.0&&length(wY.xy-x)<=1.0){
reverse=wY.xy-vec2f(at);
${r?`      validRoundTrip=true;
`:""}    }
}
let zd=exp(-sq(length(y-x+reverse)/2.2));
let difference=select(imageDiff,geoDiff,qW);
${r?"var":"let"} weight=exp(-sq(f32(p.delta)/2.25)-sq(dot(difference,vec3f(1.0/24.0))))*zd;
${r?`  if(p.stage!=0u){

if(!validRoundTrip||(!flatPatch&&distance>1.25)){paths[i]=0u;return;}
if(flatPatch){
weight=exp(-sq(f32(p.delta)/2.25)-sq(dot(difference,vec3f(1.0/39.0))))*zd;
}
let local=abs(sample(images,y,p.b)-textureLoad(images,vec2i(g.xy),i32(p.a),0).rgb);
let peak=max(local.r,max(local.g,local.b));
weight*=bitcast<f32>(p.stage)*(1.-smoothstep(10.,30.,peak));
}
`:""}  total[i]+=vec4f(sample(images,y,p.b)*weight,weight);
paths[i]=select(select(2u,1u,qW),0u,weight<0.001);
}
`}const b=[2,4,8];class fe{history;capacity;static async create(e,t,i=0,s=!1){const a=new fe(e,t,i);try{return await a.init(s),a}catch(o){throw a.dispose(),o}}constructor(e,t,i){this.history=e,this.capacity=t;const{device:s,width:a,height:o,bytes:n}=e;Object.assign(this,{device:s,width:a,height:o,bytes:n,materialCapacity:Math.max(1,i)}),this.resources=new Map}texture(e,t,i="rgba16float",s=this.width,a=this.height){const o=this.device.createTexture({label:e,size:[s,a,t],format:i,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC|GPUTextureUsage.STORAGE_BINDING});return this.resources.set(o,s*a*t*(i==="rgba16float"?8:16)),o}buffer(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC){const i=this.device.createBuffer({size:e,usage:t});return this.resources.set(i,e),i}async init(e){const t=this.device,i=this.capacity;this.map=this.buffer(this.bytes),this.counts=this.buffer(80),this.total=this.buffer(this.bytes),this.output=this.buffer(this.bytes),this.params=this.buffer(32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),this.changedMaterials=this.buffer(i*(this.materialCapacity+1)*4),this.display=this.texture("OIDN display history",i),this.blurTemp=this.texture("Horizontal blur scratch",1),this.blurred=this.texture("Blurred display history",i),this.pyramid=b.map(d=>this.texture("Image match pyramid",i,"rgba16float",Math.ceil(this.width/d),Math.ceil(this.height/d))),this.reverseMap=this.buffer(this.bytes),this.paths=this.buffer(this.bytes/4),this.forward=b.map(d=>this.flowGrid(d)),this.backward=b.map(d=>this.flowGrid(d)),this.empty=this.buffer(8),this.forwardRefined=this.flowGrid(b[0]),this.backwardRefined=this.flowGrid(b[0]);const s={buffer:{type:"uniform"}},a={buffer:{type:"storage"}},o={buffer:{type:"read-only-storage"}},n={texture:{sampleType:"unfilterable-float",viewDimension:"2d-array"}},c={texture:{sampleType:"uint",viewDimension:"2d-array"}},u={storageTexture:{access:"write-only",format:"rgba16float",viewDimension:"2d-array"}},l={reproject:[_t,[s,n,c,o,a,a,n]],accumulate:[qt,[s,n,a,a]],snapshot:[Ie,[s,o,u]],combine:[Ft(e),[s,n,n,o,o,o,a,a,o,c,o]],match:[Nt,[s,n,o,o,a]],pyramid:[jt,[s,n,u]],blur:[Rt,[s,n,u]]};this.pipelines={};for(const[d,[p,f]]of Object.entries(l)){const h=t.createShaderModule({label:d,code:p}),v=(await h.getCompilationInfo()).messages.filter(g=>g.type==="error");if(v.length)throw Error(d+": "+v.map(g=>g.message).join(`
`));const m=t.createBindGroupLayout({entries:f.map((g,y)=>({binding:y,visibility:GPUShaderStage.COMPUTE,...g}))});this.pipelines[d]=await t.createComputePipelineAsync({layout:t.createPipelineLayout({bindGroupLayouts:[m]}),compute:{module:h,entryPoint:"main"}})}}memory(){return{total:[...this.resources.values()].reduce((e,t)=>e+t,0)}}async ensureMaterialCapacity(e){const t=Math.max(1,e);if(t<=this.materialCapacity)return;await this.device.queue.onSubmittedWorkDone();const i=this.changedMaterials;this.resources.delete(i),this.materialCapacity=t,this.changedMaterials=this.buffer(this.capacity*(t+1)*4),i.destroy()}writeMaterialChanges(e,t){if(!this.changedMaterials)return;const i=new Uint32Array(t.length+1);i[0]=t.length,i.set(t,1);const s=(this.materialCapacity+1)*4;this.device.queue.writeBuffer(this.changedMaterials,this.slot(e)*s,i)}clearMaterialChanges(){if(!this.changedMaterials)return;const e=this.materialCapacity+1,t=new Uint32Array(this.capacity*e);for(let i=0;i<this.capacity;i++)t[i*e]=4294967295;this.device.queue.writeBuffer(this.changedMaterials,0,t)}slot(e){return(e%this.capacity+this.capacity)%this.capacity}paramsFor(e,t,i=0,s=0){return[this.width,this.height,this.slot(e),this.slot(t),t-e,i,s,this.capacity]}flowGrid(e){return this.buffer(Math.ceil(this.width/(e*3))*Math.ceil(this.height/(e*3))*8)}async dispatch(e,t,i,s,a=this.width,o=this.height){const n=this.device;n.queue.writeBuffer(this.params,0,new Uint32Array(i));const c=this.pipelines[e],u=n.createBindGroup({layout:c.getBindGroupLayout(0),entries:t.map((p,f)=>({binding:f,resource:p instanceof GPUBuffer?{buffer:p}:p.createView({dimension:"2d-array"})}))}),l=n.createCommandEncoder(),d=l.beginComputePass();d.setPipeline(c),d.setBindGroup(0,u),d.dispatchWorkgroups(Math.ceil(a/8),Math.ceil(o/8)),d.end(),n.queue.submit([l.finish()])}async mapping(e,t,i=!1,s=this.map){const a=this.history;for(let o=Math.min(e,t);o<=Math.max(e,t);o++)if(a.frames.get(a.slot(o))!==o)throw Error("Missing history "+o);i&&this.device.queue.writeBuffer(this.counts,0,new Uint32Array(20)),await this.dispatch("reproject",[this.params,a.surface,a.id,a.meta,s,this.counts,a.motion],[this.width,this.height,a.slot(e),a.slot(t),t-e,4,Number(i),a.capacity],"post-geometry")}async match(e,t,i,s,a){for(let n=b.length-1;n>=0;n--){const c=b[n];await this.dispatch("match",[this.params,this.pyramid[n],i[n+1]??this.empty,s,i[n]],this.paramsFor(e,t,4,c),"match-1/"+c,Math.ceil(this.width/(3*c)),Math.ceil(this.height/(3*c)))}const o=b[0];await this.dispatch("match",[this.params,this.pyramid[0],i[0],s,a],this.paramsFor(e,t,5,o),"match-propagate",Math.ceil(this.width/(3*o)),Math.ceil(this.height/(3*o)))}async reconstruct(e,t,i,s,a){const o=[],n=new Map,c=t.filter(l=>{if(s[e]===s[l])return o.push(l),!0;const d=a?.weight(e,l)??0;return d>0&&n.set(l,d),d>0}),u=new Map;for(const l of c){const d=i.get(l);u.set(l,[...i.get(e)].filter(([p,f])=>d?.get(p)!==f).map(([p])=>p))}return await this.filter(e,c,!1,void 0,u,n),o}async filter(e,t,i=!1,s,a=new Map,o){this.clearMaterialChanges();const n=[this.params,this.display,this.total,this.output];await this.dispatch("accumulate",n,this.paramsFor(e,e),"post-init");const c={};for(const u of t){await this.mapping(e,u,i),i&&(c[u-e]=Array.from(new Uint32Array(await this.read(this.counts,80)))),this.writeMaterialChanges(u,a.get(u)??[]),await this.mapping(u,e,!1,this.reverseMap),await this.match(e,u,this.forward,this.map,this.forwardRefined),await this.match(u,e,this.backward,this.reverseMap,this.backwardRefined);const l=new Uint32Array(Float32Array.of(o?.get(u)??0).buffer)[0],d=this.paramsFor(e,u,l,this.history.slot(e));d[7]=this.materialCapacity+1,await this.dispatch("combine",[this.params,this.display,this.blurred,this.map,this.forwardRefined,this.backwardRefined,this.total,this.paths,this.reverseMap,this.history.id,this.changedMaterials],d,"combine"),s&&await s(u,new Uint32Array(await this.read(this.paths,this.bytes/4)))}return await this.dispatch("accumulate",n,this.paramsFor(e,e,2),"post-resolve"),c}async prepareDisplay(e){await this.dispatch("blur",[this.params,this.display,this.blurTemp],this.paramsFor(e,e,0,0),"blur-x"),await this.dispatch("blur",[this.params,this.blurTemp,this.blurred],this.paramsFor(e,e,0,1),"blur-y");for(let t=0;t<b.length;t++){const i=this.pyramid[t];await this.dispatch("pyramid",[this.params,t?this.pyramid[t-1]:this.display,i],this.paramsFor(e,e),"pyramid-1/"+b[t],i.width,i.height)}}async setDisplayBuffer(e,t){await this.dispatch("snapshot",[this.params,t,this.display],this.paramsFor(e,e,4),"display-snapshot"),await this.prepareDisplay(e)}async read(e=this.output,t=this.bytes){const i=this.device,s=i.createBuffer({size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const a=i.createCommandEncoder();return a.copyBufferToBuffer(e,0,s,0,t),i.queue.submit([a.finish()]),await s.mapAsync(GPUMapMode.READ),s.getMappedRange().slice(0)}finally{s.destroy()}}dispose(){for(const e of this.resources.keys())e.destroy();this.resources.clear()}}const Fe=16,He=255,Ye=(r,e=!1,t=!1)=>`
fn om(at:vec2i,frame:u32,id:vec3u,revision:u32,center:vec4f)->bool{
if(any(at<vec2i(0))||any(at>=vec2i(p.size))){return false;}
let flags=cr(at,frame);
if((flags&(CENTER_HIT|HDR_MISSING))!=CENTER_HIT||((flags>>2u)&255u)<250u){return false;}
let key=textureLoad(ids,at,i32(frame),0);
if(any(key.xyz!=id)||key.w!=revision){return false;}
let guide=textureLoad(surfaces,at,i32(frame*2u),0);
return dot(guide.xyz,center.xyz)>=.97&&abs(guide.w-center.w)<.025*center.w;
}

fn uD(at:vec2i,frame:u32,reflectedSignal:bool)->vec3f{
${r?"if (reflectedSignal) { return reflection(at,frame); }":""}
return radiance(at,frame);
}

fn lightingConfidence(x:vec2i,y:vec2i,reflectedSignal:bool)->f32{
${t?`let tI=(p.mode&16u)!=0u;
let glass=!reflectedSignal&&!tI&&
(cr(x,p.current)&CLEAR_TRANSMISSION)!=0u;
if(!glass&&!tI){return 1.;}
if(glass&&kP(x).x>= ${te[1]}){return 1.;}`:"if ((p.mode & 16u) == 0u) { return 1.; }"}
let id=mM(x,p.current);
let revision=gZ(x,p.current);
let current=vec4f(surface(x,p.current,1u).xyz,surface(x,p.current,0u).w);
let source=vec4f(surface(y,p.source,1u).xyz,surface(y,p.source,0u).w);
let hG=vec3f(.2126,.7152,.0722);
var sum=vec3f(0);
var squares=vec3f(0);
var count=0.;

for(var dy=-4;dy<=4;dy+=2){for(var dx=-4;dx<=4;dx+=2){
${t?`
if(glass&&dx==0&&dy==0){continue;}
let offset=select(vec2i(dx,dy),vec2i(dx,dy)/2,glass);`:"let offset = vec2i(dx,dy);"}
let a=x+offset;
let b=y+offset;
if(!om(a,p.current,id,revision,current)||
!om(b,p.source,id,revision,source)){continue;}
let ca=uD(a,p.current,reflectedSignal);
let cb=uD(b,p.source,reflectedSignal);
let difference=clamp((cb-ca)/max(.02,dot(ca+cb,hG)),vec3f(-1),vec3f(1));
sum+=difference;
squares+=difference*difference;
count+=1.;
}}
if(count<4.){return 0.;}
let mean=sum/count;
let uW=sqrt(max(vec3f(0),squares/count-mean*mean)/(count-1.));
${t?Ht:""}  let jm=abs(mean)-.75*uW;
${e?"let strict=":"return "}1.-smoothstep(.015,.055,max(jm.x,max(jm.y,jm.z)));
${e?`  let reuse=f32(p.mode>> ${Fe}u)/${He}.;
if(reuse<=0.||count<8.||reflectedSignal){return strict;}

let Bc=abs(mean)-2.*uW;
let Gr=1.-smoothstep(.035,.11,max(Bc.x,max(Bc.y,Bc.z)));
return mix(strict,Gr,reuse);
`:""}}
`,Ht=`  if(glass){
let roughness=kP(x).x;
let Hl=1.-smoothstep(${te[0]}, ${te[1]},roughness);
let incident=length(tv(vec2f(x),p.current)-tv(vec2f(y),p.source));
let Hv=length(current.xyz-source.xyz);
let change=cameras[p.current].lens.x*max(incident,Hv);
let footprint=max(1.,cameras[p.current].lens.x*roughness*roughness);
let slip=max(0.,change/footprint-1.);
let jm=abs(mean)-1.5*uW;
let mismatch=smoothstep(.035,.14,max(jm.r,max(jm.g,jm.b)));
return mix(1.,(1.-mismatch)*inverseSqrt(1.+.1*slip),Hl);
}
`;function Yt(r){return r?128:80}function Y(r,e){return Math.ceil(r*e*16/256)*256}function Vt(r,e){return 2*Y(r,e?2:1)+(e?3*Y(r,1):0)}function Jt(r){return r?10:9}const Ve=12;function Wi(r){const e=new ArrayBuffer(Ve*4),t=new Uint32Array(e),i=new Float32Array(e);return t.set([r.width,r.height,r.slot,r.bank,r.step,r.last,r.maxStep]),i[7]=r.strength,e}const M=`
struct Params{size:vec2u,slot:u32,bank:u32,step:u32,last:u32,maxStep:u32,strength:f32,pad:vec4u}
@group(0)@binding(0)var<uniform>p:Params;
const ALBEDO_FLOOR=.02;
const SPECULAR_FLOOR=.01;
const LUMA=vec3f(.2126,.7152,.0722);
const MIRROR_ROUGHNESS=.2;

const NORMAL_POWER=32.;
const PLANE_TOLERANCE=1.;
fn pixel(at:vec2i)->u32{return u32(at.y)*p.size.x+u32(at.x);}
fn inside(at:vec2i)->bool{return all(at>=vec2i(0))&&all(at<vec2i(p.size));}
`,ji=`${M}
${Ae}
@group(0)@binding(1)var<storage,read>center:array<AovResolvedCenter>;
@group(0)@binding(2)var<storage,read>accumulation:array<AovResolvedAccumulation>;
@group(0)@binding(3)var<storage,read>radiance:array<vec4f>;
@group(0)@binding(4)var<storage,read>beautyAlbedo:array<vec4f>;
@group(0)@binding(5)var color:texture_2d<f32>;
@group(0)@binding(6)var<storage,read_write>specular:array<vec4f>;
@group(0)@binding(7)var<storage,read_write>lobe:array<vec4f>;
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let index=g.y*p.size.x+g.x;

let source=(p.size.y-1u-g.y)*p.size.x+g.x;
let hits=beautyAlbedo[source].w;
let samples=select(f32(p.step),hits,hits>0.);
let GM=max(textureLoad(color,vec2i(g.xy),0).rgb,vec3f(0.));
let reflected=clamp(radiance[source].rgb/max(samples,1.),vec3f(0.),GM);
let finite=all(abs(reflected)<=vec3f(65504.));
let reflectance=accumulation[source].specular;
let base=select(vec3f(0.),reflectance.xyz/max(reflectance.w,1.),reflectance.w>0.);
let record=center[2u*p.size.x*p.size.y+source].identity;

let distance=select(bitcast<f32>(record.z),0.,record.z==0u);
let qQ=select(distance,1e6,distance<0.);
let value=select(vec3f(0.),reflected,finite);
specular[index]=vec4f(value,dot(value/max(base,vec3f(SPECULAR_FLOOR)),LUMA));
lobe[index]=vec4f(base,qQ);
}
`,Kt=`
fn tv(q:vec2f)->vec3f{
let vp=cameras[p.slot].vp;
let right=vec3f(vp[0].x,vp[1].x,vp[2].x);
let up=vec3f(vp[0].y,vp[1].y,vp[2].y);
let perspective=vec3f(vp[0].w,vp[1].w,vp[2].w);
let wSquared=dot(perspective,perspective);
if(wSquared<1e-12){return normalize(cross(up,right));}
let forward=perspective/wSquared;
let offset=vec2f(dot(right,forward),dot(up,forward));
let oC=right-offset.x*perspective;
let qE=up-offset.y*perspective;
let ndc=(2.*(q+.5)/vec2f(p.size)-1.)*vec2f(1.,-1.)-offset;
return normalize(forward+ndc.x*oC/dot(oC,oC)+ndc.y*qE/dot(qE,qE));
}
`;function Ni(r){return`${M}
struct Camera{vp:mat4x4f,lens:vec4f}
@group(0)@binding(1)var<storage,read>accumulated:array<vec4f>;
@group(0)@binding(2)var<storage,read>albedoHistory:array<vec2u>;
@group(0)@binding(3)var surfaces:texture_2d_array<f32>;
@group(0)@binding(4)var motions:texture_2d_array<f32>;
@group(0)@binding(5)var materials:texture_2d_array<u32>;
@group(0)@binding(6)var<storage,read>cameras:array<Camera>;
@group(0)@binding(7)var<storage,read_write>illumination:array<vec4f>;
@group(0)@binding(8)var<storage,read_write>geometry:array<vec4f>;
@group(0)@binding(9)var<storage,read_write>normals:array<vec4f>;
@group(0)@binding(10)var<storage,read_write>albedo:array<vec4f>;
@group(0)@binding(11)var<storage,read>moments:array<vec4f>;
${r?`@group(0)@binding(12)var<storage,read>specularHistory:array<vec4f>;
@group(0)@binding(13)var<storage,read_write>lobe:array<vec4f>;
`:""}${L}
${oe}
${Kt}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let index=pixel(at);
let color=accumulated[index];
let surface=textureLoad(surfaces,at,i32(p.slot*2u),0);
let hit=(cr(at,p.slot)&CENTER_HIT)!=0u&&surface.w>0.&&dot(surface.xyz,surface.xyz)>1e-8;
let packed=albedoHistory[(p.bank*p.size.y+g.y)*p.size.x+g.x];
let base=max(vec3f(unpack2x16float(packed.x),unpack2x16float(packed.y).x),vec3f(ALBEDO_FLOOR));
let history=max(moments[${r?"2u*index":"index"}].z,1.);
if(!hit||color.a<=0.){

${r?"illumination[2u*index] = vec4f(color.rgb,0.); illumination[2u*index+1u] = vec4f(0.);":"illumination[index] = vec4f(color.rgb,0.);"}
albedo[index]=vec4f(1.,1.,1.,-1.);
geometry[index]=vec4f(0.);
normals[index]=vec4f(0.);
return;
}
let ray=tv(vec2f(at));
let vp=cameras[p.slot].vp;
let perspective=vec3f(vp[0].w,vp[1].w,vp[2].w);
let forward=select(ray,perspective*inverseSqrt(dot(perspective,perspective)),dot(perspective,perspective)>1e-12);

let Gz=surface.w/max(dot(ray,forward),1e-4);
let bG=tv(vec2f(at)+vec2f(1.,0.));
let footprint=max(Gz*length(bG-ray),1e-6);
let material=mP(textureLoad(materials,at,i32(p.slot),0).x);
let metal=material.y>METALLIC_THRESHOLD;
albedo[index]=vec4f(base,history);
geometry[index]=vec4f(ray*Gz,footprint);
${r?`  
let specular=select(clamp(specularHistory[index].rgb,vec3f(0.),max(color.rgb,vec3f(0.))),color.rgb,metal);

let Bb=metal&&material.x<MIRROR_ROUGHNESS;
let lX=lobe[index];
let pq=select(max(lX.rgb,vec3f(SPECULAR_FLOOR)),base,Bb);
illumination[2u*index]=vec4f(max(color.rgb-specular,vec3f(0.))/base,0.);
illumination[2u*index+1u]=vec4f(specular/pq,0.);
lobe[index]=vec4f(pq,lX.w);

normals[index]=vec4f(normalize(surface.xyz),material.x+select(0.,2.,metal));`:`
illumination[index]=vec4f(color.rgb/base,0.);

normals[index]=vec4f(normalize(surface.xyz),select(1.,smoothstep(.05,.35,material.x),metal));`}
}
`}const pe=`
@group(0)@binding(3)var<storage,read>geometry:array<vec4f>;
@group(0)@binding(4)var<storage,read>normals:array<vec4f>;
@group(0)@binding(5)var<storage,read>albedo:array<vec4f>;

fn zm(center:vec4f,centerNormal:vec3f,q:u32,offset:f32)->f32{
let Ez=abs(dot(centerNormal,geometry[q].xyz-center.xyz));
return exp(-Ez/(PLANE_TOLERANCE*center.w*(1.+offset)));
}

fn qc(center:vec4f,centerNormal:vec3f,q:u32,offset:f32)->f32{
return zm(center,centerNormal,q,offset)*pow(max(dot(centerNormal,normals[q].xyz),0.),NORMAL_POWER);
}
`;function Fi(r){const e=r?2:1;return`${M}
@group(0)@binding(1)var<storage,read_write>illumination:array<vec4f>;
@group(0)@binding(2)var<storage,read>moments:array<vec4f>;
${pe}
@group(0)@binding(6)var<storage,read_write>history:array<vec4f>;
${r?`@group(0)@binding(7)var<storage,read_write>specularHistory:array<vec4f>;
@group(0)@binding(8)var<storage,read>lobe:array<vec4f>;
`:""}const FAST_HISTORY=3.;
const HISTORY_CLAMP=3.;

fn Gm(q:u32,k:u32)->f32{return select(moments[${e}u*q].w,moments[${e}u*q+1u].z,k==1u);}

fn zc(at:vec2i,index:u32,k:u32)->vec3f{
let position=geometry[index];
let normal=normals[index].xyz;
var m=vec2f(0.);var total=0.;
for(var dy=-2;dy<=2;dy++){for(var dx=-2;dx<=2;dx++){
let q=at+vec2i(dx,dy);
if(!inside(q)){continue;}
let qi=pixel(q);
if(albedo[qi].w<0.){continue;}
let w=select(qc(position,normal,qi,length(vec2f(f32(dx),f32(dy)))),1.,dx==0&&dy==0);
let l=Gm(qi,k);
m+=vec2f(l,l*l)*w;total+=w;
}}
m/=max(total,1e-6);
let uW=sqrt(max(m.y-m.x*m.x,0.));
let value=illumination[${e}u*index+k];
let l=dot(value.rgb,LUMA);
let bound=clamp(l,m.x-HISTORY_CLAMP*uW,m.x+HISTORY_CLAMP*uW);
if(!(l>0.)||bound==l){return vec3f(0.);}
let clamped=value.rgb*(bound/l);
illumination[${e}u*index+k]=vec4f(clamped,value.a);
return clamped-value.rgb;
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let index=pixel(at);
let base=albedo[index];

if(base.w<=FAST_HISTORY){return;}
var change=zc(at,index,0u)*base.rgb;${r?`
let qz=zc(at,index,1u)*lobe[index].rgb;
change+=qz;

if(normals[index].w<2.&&any(qz!=vec3f(0.))){
let previous=specularHistory[index];
specularHistory[index]=vec4f(max(previous.rgb+qz,vec3f(0.)),previous.a);
}`:""}
let previous=history[index];
if(previous.a>0.&&any(change!=vec3f(0.))){history[index]=vec4f(max(previous.rgb+change,vec3f(0.)),previous.a);}
}
`}function Hi(r){const e=r?2:1;return`${M}
@group(0)@binding(1)var<storage,read>source:array<vec4f>;
@group(0)@binding(2)var<storage,read_write>destination:array<vec4f>;
${pe}
@group(0)@binding(6)var<storage,read>moments:array<vec4f>;
${r?`@group(0) @binding(7) var<storage,read> lobe: array<vec4f>;
`:""}const FIX_HISTORY=4.;

const SPECKLE_HISTORY=4.;

const SUPPORT_MIN=4.;
fn spread(m:vec2f)->f32{return max(m.y-m.x*m.x,0.);}

fn wb(q:u32)->vec3f{
return source[${e}u*q].rgb*albedo[q].rgb${r?"+source[2u*q+1u].rgb*lobe[q].rgb":""};
}
fn radiance(q:u32)->f32{return dot(wb(q),LUMA);}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let index=pixel(at);
let center=albedo[index];
if(center.w<0.){
for(var k=0u;k< ${e}u;k++){destination[${e}u*index+k]=source[${e}u*index+k];}
return;
}
var m=moments[${e}u*index].xy;
var value=source[${e}u*index].rgb;${r?`
var s=moments[2u*index+1u].xy;
var specular=source[2u*index+1u].rgb;`:""}
if(center.w<FIX_HISTORY){
let position=geometry[index];
let normal=normals[index].xyz;${r?`
let material=normals[index].w;
let Hk=material<2.&&material>=.35;`:""}
let EF=clamp(i32(FIX_HISTORY-center.w),1,2);
var sum=vec2f(0.);var color=vec3f(0.);${r?" var sumS = vec2f(0.); var colorS = vec3f(0.);":""} var total=0.;
for(var dy=-3;dy<=3;dy++){for(var dx=-3;dx<=3;dx++){
let q=at+vec2i(dx,dy)*EF;
if(!inside(q)){continue;}
let qi=pixel(q);
if(albedo[qi].w<0.){continue;}
let w=select(qc(position,normal,qi,length(vec2f(f32(dx),f32(dy)))*f32(EF)),1.,dx==0&&dy==0);
sum+=moments[${e}u*qi].xy*w;color+=source[${e}u*qi].rgb*w;${r?`
sumS+=moments[2u*qi+1u].xy*w;colorS+=source[2u*qi+1u].rgb*w;`:""} total+=w;
}}
m=sum/total;value=color/total;${r?`
s=sumS/total;
if(Hk){specular=colorS/total;}`:""}

let blend=1.-min((total-1.)/SUPPORT_MIN,1.);
if(blend>0.){
var mean=vec3f(0.);var count=0.;
for(var dy=-1;dy<=1;dy++){for(var dx=-1;dx<=1;dx++){
let q=at+vec2i(dx,dy);
if(!inside(q)){continue;}
mean+=wb(pixel(q));count+=1.;
}}
let yh= ${r?"specular*lobe[index].rgb":"vec3f(0.)"};
let own=value*center.rgb+yh;
value=max(mix(own,mean/count,blend)-yh,vec3f(0.))/center.rgb;
}
}
if(center.w<SPECKLE_HISTORY){

var low=3.0e38;var high=0.;
for(var dy=-1;dy<=1;dy++){for(var dx=-1;dx<=1;dx++){
let q=at+vec2i(dx,dy);
if((dx==0&&dy==0)||!inside(q)){continue;}
let l=radiance(pixel(q));low=min(low,l);high=max(high,l);
}}
let own=dot(value*center.rgb${r?"+specular*lobe[index].rgb":""},LUMA);
let bound=clamp(own,low,high);
if(own>0.&&high>=low&&bound!=own){
value*=bound/own;${r?" specular *= bound/own;":""}
}else if(!(own>0.)&&low>0.&&high>=low){
value=vec3f(low/max(dot(center.rgb,LUMA),1e-4));
}
}

destination[${e}u*index]=vec4f(value,spread(m));${r?`
destination[2u*index+1u]=vec4f(specular,spread(s));`:""}
}
`}function Yi(r){const e=r?2:1;return`${M}
@group(0)@binding(1)var<storage,read>source:array<vec4f>;
@group(0)@binding(2)var<storage,read_write>destination:array<vec4f>;
${pe}
@group(0)@binding(6)var<storage,read>accumulated:array<vec4f>;
@group(0)@binding(7)var<storage,read_write>output:array<vec4f>;
${r?`@group(0) @binding(8) var<storage,read> lobe: array<vec4f>;
`:""}const KERNEL=array<f32,3>(.375,.25,.0625);

fn rN(at:vec2i,k:u32)->f32{
var blurred=0.;var total=0.;
for(var dy=-1;dy<=1;dy++){for(var dx=-1;dx<=1;dx++){
let q=at+vec2i(dx,dy);
if(!inside(q)||albedo[pixel(q)].w<0.){continue;}
let w=select(.5,1.,dx==0)*select(.5,1.,dy==0);
blurred+=source[${e}u*pixel(q)+k].a*w;total+=w;
}}
return sqrt(max(blurred/max(total,1e-6),0.));
}
struct zR{sum:vec3f,variance:f32,total:f32}
fn accumulate(signal:ptr<function,zR>,value:vec4f,w:f32){
(*signal).sum+=value.rgb*w;(*signal).variance+=value.a*w*w;(*signal).total+=w;
}
fn resolve(signal:zR)->vec4f{
return vec4f(signal.sum/signal.total,signal.variance/(signal.total*signal.total));
}
fn oH(a:vec3f,b:vec3f,rN:f32)->f32{
return exp(-abs(dot(a-b,LUMA))/(4.*p.strength*rN+1e-6));
}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let at=vec2i(g.xy);
let index=pixel(at);
let base=albedo[index];
let value=source[${e}u*index];${r?`
let specular=source[2u*index+1u];`:""}

let qr=f32(p.maxStep)*min(1.,2.*inverseSqrt(max(base.w,1.)));
let step=f32(p.step);
${r?`  let material=normals[index].w;
let metal=material>=2.;
let roughness=material-select(0.,2.,metal);
let lX=lobe[index];
let position=geometry[index];

let FH=lX.w/(lX.w+length(position.xyz));
let mirror=metal&&roughness<MIRROR_ROUGHNESS;

let BF=max(smoothstep(0.,.35,roughness)*(.5+.5*FH),select(0.,.5,mirror));
let rl=!metal&&step<=qr;
let pZ=step<=qr*BF;
if(base.w<0.||!(rl||pZ)){
finish(index,value,specular,base,lX.rgb);return;
}
let normal=normals[index].xyz;
let Hp=rN(at,0u);
let Hr=rN(at,1u);
let Fa=max(roughness*roughness,.02);
var d=zR(vec3f(0.),0.,0.);
var s=zR(vec3f(0.),0.,0.);
let FL=i32(p.step);
for(var j=-2;j<=2;j++){for(var i=-2;i<=2;i++){
let q=at+vec2i(i,j)*FL;
if(!inside(q)){continue;}
let qi=pixel(q);
if(albedo[qi].w<0.){continue;}
let yD=KERNEL[abs(i)]*KERNEL[abs(j)];
let Ea=source[2u*qi];
let Eb=source[2u*qi+1u];
if(i==0&&j==0){accumulate(&d,Ea,yD);accumulate(&s,Eb,yD);continue;}
let offset=length(vec2f(f32(i),f32(j)))*step;
let Ez=zm(position,normal,qi,offset);
let cosine=max(dot(normal,normals[qi].xyz),0.);
if(rl){
accumulate(&d,Ea,yD*Ez*pow(cosine,NORMAL_POWER)*oH(Ea.rgb,value.rgb,Hp));
}
if(pZ){
let vW=normals[qi].w;
let AR=vW>=2.;
let AS=vW-select(0.,2.,AR);
let FQ=lobe[qi].w;
let DQ=exp(-(1.-cosine)/Fa)*exp(-8.*abs(AS-roughness))*select(0.,1.,AR==metal);
let EV=exp(-abs(FQ-lX.w)/((.1+2.*roughness)*lX.w+position.w*(1.+offset)));
accumulate(&s,Eb,yD*Ez*DQ*EV*oH(Eb.rgb,specular.rgb,Hr));
}
}}
finish(index,select(value,resolve(d),rl),select(specular,resolve(s),pZ),base,lX.rgb);
}
fn finish(index:u32,diffuse:vec4f,specular:vec4f,base:vec4f,pq:vec3f){
if(p.last==0u){destination[2u*index]=diffuse;destination[2u*index+1u]=specular;return;}
let original=accumulated[index];
output[index]=select(vec4f(diffuse.rgb*base.rgb+specular.rgb*pq,original.a),original,base.w<0.);
}
`:`  let radius=qr*normals[index].w;
if(base.w<0.||step>radius){finish(index,value,base);return;}
let Hq=rN(at,0u);
let position=geometry[index];
let normal=normals[index].xyz;
let FL=i32(p.step);
var signal=zR(vec3f(0.),0.,0.);
for(var j=-2;j<=2;j++){for(var i=-2;i<=2;i++){
let q=at+vec2i(i,j)*FL;
if(!inside(q)){continue;}
let qi=pixel(q);
if(albedo[qi].w<0.){continue;}
let other=source[qi];
var w=KERNEL[abs(i)]*KERNEL[abs(j)];
if(i!=0||j!=0){
w*=qc(position,normal,qi,length(vec2f(f32(i),f32(j)))*step)*oH(other.rgb,value.rgb,Hq);
}
accumulate(&signal,other,w);
}}
finish(index,resolve(signal),base);
}
fn finish(index:u32,value:vec4f,base:vec4f){
if(p.last==0u){destination[index]=value;return;}
let original=accumulated[index];
output[index]=select(vec4f(value.rgb*base.rgb,original.a),original,base.w<0.);
}
`}`}const Zt=3,Xt=`
fn surface(x:vec2i,frame:u32,field:u32)->vec4f{
let data=textureLoad(surfaces,x,i32(frame*2u),0);
let flags=cr(x,frame);
let hit=(flags&CENTER_HIT)!=0u;
if(field==0u){return vec4f(0,0,0,select(0.,data.w,hit));}
return vec4f(data.xyz,f32(hit));
}
fn mM(x:vec2i,frame:u32)->vec3u{
return textureLoad(ids,x,i32(frame),0).xyz;
}
@group(0)@binding(9)var motions:texture_2d_array<f32>;
${L}
fn jT(q:vec2f)->bool{return all(q>=vec2f(0))&&all(q<=vec2f(p.size)-1.0);}
fn gZ(x:vec2i,frame:u32)->u32{return select(0u,textureLoad(ids,x,i32(frame),0).w,(p.mode&4u)!=0u);}
fn bY(x:vec2i,frame:u32,id:vec3u,revision:u32)->bool{return all(mM(x,frame)==id)&&gZ(x,frame)==revision;}
fn ft(q:vec2f,frame:u32,id:vec3u,revision:u32)->vec4f{
if(!jT(q)){return vec4f(0);}let origin=vec2i(floor(q));let phase=fract(q);var value=vec4f(0);var total=0.;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=origin+vec2i(dx,dy);if(any(at>=vec2i(p.size))||!bY(at,frame,id,revision)){continue;}
let m=gJ(at,frame);if(m.w!=3.){continue;}
let w=select(1.-phase.x,phase.x,dx==1)*select(1.-phase.y,phase.y,dy==1);value+=m*w;total+=w;
}}
if(total<=0.){return vec4f(0);}return vec4f(value.xyz/total,3.);
}

fn wX(q:vec2f,hw:u32,prior:u32,id:vec3u,revision:u32)->vec4f{
let previous=ft(q,prior,id,revision);
let zf=q-select(vec2f(0.0),previous.xy,previous.w==3.0);
let qq=ft(zf,hw,id,revision);
if(qq.w==3.0&&ft(q-qq.xy,hw,id,revision).w==3.0){
return qq;
}
let center=vec2i(floor(clamp(zf,vec2f(0),vec2f(p.size)-1.0)+0.5));
let radius=select(4,2,previous.w==3.0);
var best=4.0;
var seed=vec4f(0.0);
for(var y=-radius;y<=radius;y++){
for(var x=-radius;x<=radius;x++){
let at=center+vec2i(x,y);
if(any(at<vec2i(0))||any(at>=vec2i(p.size))||!bY(at,hw,id,revision)){
continue;
}
let motion=gJ(at,hw);
if(motion.w!=3.0){continue;}
let residual=vec2f(at)+motion.xy-q;
let error=dot(residual,residual);
if(error<best){
best=error;
seed=motion;
}
}
}
return seed;
}
fn oU(q:vec2f,hw:u32,id:vec3u,revision:u32,seed:vec4f)->vec4f{
if(seed.w!=3.0){return vec4f(0.0);}
var next=q-seed.xy;
for(var iteration=0;iteration<4;iteration++){
let edge=ft(next,hw,id,revision);
if(edge.w!=3.0){return vec4f(0.0);}
next=q-edge.xy;
}
let edge=ft(next,hw,id,revision);
if(edge.w!=3.0||length(next+edge.xy-q)>=0.05){return vec4f(0.0);}
return vec4f(next,edge.z,1.0);
}
fn hS(q:vec2f,frame:u32,field:u32,id:vec3u,revision:u32)->vec4f{
if(!jT(q)){return vec4f(0);}let origin=vec2i(floor(q));let phase=fract(q);var value=vec4f(0);var total=0.;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=origin+vec2i(dx,dy);if(any(at>=vec2i(p.size))||!bY(at,frame,id,revision)){continue;}
let s=surface(at,frame,field);if(s.w<=0.){continue;}
let w=select(1.-phase.x,phase.x,dx==1)*select(1.-phase.y,phase.y,dy==1);value+=s*w;total+=w;
}}if(total<=0.){return vec4f(0);}value/=total;
if(field==1u){value=vec4f(normalize(value.xyz),1.);}return value;
}
fn tS(x:vec2f,id:vec3u,first:u32,delta:i32)->vec4f{
let revision=gZ(vec2i(x),first);
var q=x;var depth=hS(x,first,0u,id,revision).w;var normal=hS(x,first,1u,id,revision).xyz;
let capacity=i32(arrayLength(&cameras));
for(var step=0;step<abs(delta);step++){
let DO=i32(first)+select(-step,step+1,delta>0);let hw=u32((DO%capacity+capacity)%capacity);
let prior=(hw+u32(capacity)-1u)%u32(capacity);let src=select(prior,hw,delta<0);let dst=select(hw,prior,delta<0);
let yf=hS(q,src,1u,id,revision);
if(yf.w<=0.||dot(normal,yf.xyz)<.95){return vec4f(q,depth,0);}
let motion=ft(q,hw,id,revision);
var next:vec2f;
if(delta<0){
if(motion.w!=3.0){return vec4f(q,depth,0);}
next=q+motion.xy;
depth=motion.z;
}else{
var forward=oU(q,hw,id,revision,motion);
if(forward.w==0.0&&p.symmetric==1u){
let seed=wX(q,hw,prior,id,revision);
forward=oU(q,hw,id,revision,seed);
}
if(forward.w==0.0){return vec4f(q,depth,0);}
next=forward.xy;
let hN=hS(next,hw,0u,id,revision);
if(hN.w<=0.0){return vec4f(q,depth,0);}
depth+=hN.w-forward.z;
}
if(!jT(next)){return vec4f(q,depth,0);}let wt=hS(next,dst,1u,id,revision);
if(wt.w<=0.||dot(normal,wt.xyz)<.95){return vec4f(q,depth,0);}
q=next;normal=wt.xyz;
}
return vec4f(q,depth,1.);
}
fn Dx(x:vec2f,id:vec3u)->vec4f{return tS(x,id,p.current,p.delta);}
fn coc(depth:f32,frame:u32)->f32{
let lens=cameras[frame].lens;
return lens.x*lens.y*abs(1.0/max(depth,1e-4)-1.0/lens.z);
}
`,Je=(r=!1,e=!1)=>`
struct Params{size:vec2u,current:u32,source:u32,delta:i32,symmetric:u32,stage:u32,mode:u32,radiusMin:u32,radiusMax:u32${r?", guideBank: u32":""}${e?", jitterMotion: vec2f":""} }
struct Camera{vp:mat4x4f,lens:vec4f}
${$e}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var surfaces:texture_2d_array<f32>;
@group(0)@binding(2)var ids:texture_2d_array<u32>;
@group(0)@binding(3)var hdr:texture_2d_array<f32>;
@group(0)@binding(4)var<storage,read>cameras:array<Camera>;
@group(0)@binding(5)var<storage,read_write>total:array<vec4f>;
@group(0)@binding(6)var<storage,read_write>output:array<vec4f>;
@group(0)@binding(7)var<storage,read_write>overflow:array<Overflow>;
@group(0)@binding(8)var<storage,read_write>rejects:array<atomic<u32>>;
@group(0)@binding(10)var materials:texture_2d_array<u32>;

${oe}
fn kP(at:vec2i)->vec3f{
return mP(textureLoad(materials,at,i32(p.current),0).x);
}
fn surfaceRadius(radius:f32,material:vec3f)->f32{
if(material.y<=METALLIC_THRESHOLD||material.x>=.24){return radius;}
${r?`  
let Cw=min(radius,2.);
return max(Cw,(radius+1.)*smoothstep(.05,.24,material.x)-1.);`:"  return (radius + 1.) * smoothstep(.05, .24, material.x) - 1.;"}
}

${Xt}
${zt}
fn radiance(x:vec2i,frame:u32)->vec3f{return sR(x,frame,p.size.x).rgb;}
fn cf(x:vec2i,frame:u32)->bool{
return(cr(x,frame)&HDR_MISSING)!=0u;
}
fn nO(q:vec2f,id:vec3u,revision:u32)->vec3f{

if(p.symmetric==1u){return hS(q,p.source,1u,id,revision).xyz;}
let nearest=clamp(vec2i(floor(q+0.5)),vec2i(0),vec2i(p.size)-1);
return surface(nearest,p.source,1u).xyz;
}
fn tv(q:vec2f,frame:u32)->vec3f{
let vp=cameras[frame].vp;
let right=vec3f(vp[0].x,vp[1].x,vp[2].x);
let up=vec3f(vp[0].y,vp[1].y,vp[2].y);
let perspective=vec3f(vp[0].w,vp[1].w,vp[2].w);
let wSquared=dot(perspective,perspective);
if(wSquared<1e-12){return normalize(cross(up,right));}

let forward=perspective/wSquared;
let offset=vec2f(dot(right,forward),dot(up,forward));
let oC=right-offset.x*perspective;
let qE=up-offset.y*perspective;
let ndc=(2.*(q+.5)/vec2f(p.size)-1.)*vec2f(1.,-1.)-offset;
return normalize(forward+ndc.x*oC/dot(oC,oC)+ndc.y*qE/dot(qE,qE));
}

fn kg(material:vec3f)->bool{
return material.z>.005&&material.x<.15;
}
fn pf(x:vec2i,q:vec2f,material:vec3f)->f32{
if(!kg(material)){return 1.;}
let n=normalize(surface(x,p.current,1u).xyz);
let pG=nO(q,mM(x,p.current),gZ(x,p.current));
let current=reflect(tv(vec2f(x),p.current),n);
let bG=reflect(tv(q,p.source),pG);
let focal=cameras[p.current].lens.x;
let slip=focal*length(current-bG);
let tolerance=max(.15,.12*focal*material.x*material.x);
let GU=smoothstep(.005,.035,material.z)*(1.-smoothstep(.075,.15,material.x));
return 1.-GU*smoothstep(.035,tolerance,slip);
}
fn ps(at:vec2i,hJ:f32,CA:vec3f,id:vec3u,revision:u32)->u32{
let wR=surface(at,p.source,0u);
let pG=surface(at,p.source,1u);
if(!(wR.w>0.0001&&pG.w>0.0)){return 5u;}
if(!bY(at,p.source,id,revision)){return 7u;}
if(abs(wR.w-hJ)>0.015*hJ){return 8u;}
if(dot(pG.xyz,CA)<0.95){return 9u;}
return 0u;
}
fn yT(x:vec2i,q:vec3f,nearest:vec2i,partial:bool)->u32{
let pos=surface(x,p.current,0u);
if(!(pos.w>0.0001)){return 1u;}
if(!(all(q.xy>=vec2f(0))&&all(q.xy<=vec2f(p.size)-1.0)&&q.z>0.0)){return 3u;}

if((p.mode&128u)==0u&&!(abs(coc(pos.w,p.current)-coc(q.z,p.source))<=0.5)){return 4u;}
let id=mM(x,p.current);
let revision=gZ(x,p.current);
let ee=nO(q.xy,id,revision);
if(partial){return ps(nearest,q.z,ee,id,revision);}
let origin=vec2i(floor(q.xy));
for(var dy=0;dy<=1;dy++){for(var dx=0;dx<=1;dx++){
let at=min(origin+vec2i(dx,dy),vec2i(p.size)-1);
let reason=ps(at,q.z,ee,id,revision);
if(reason!=0u){return reason;}
}}
return 0u;
}
fn kL(x:vec2i,q:vec2f,nearest:vec2i,hJ:f32)->f32{
let origin=vec2i(floor(q));
let phase=fract(q);
let pos=surface(x,p.current,0u);
let normal=surface(x,p.current,1u);
let id=mM(x,p.current);
let revision=gZ(x,p.current);
let ee=nO(q,id,revision);
var coverage=0.0;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=min(origin+vec2i(dx,dy),vec2i(p.size)-1);
if(ps(at,hJ,ee,id,revision)==0u){
coverage+=select(1-phase.x,phase.x,dx==1)*select(1-phase.y,phase.y,dy==1);
}
}}

let offset=q-vec2f(nearest);
return select(0.35*coverage*exp(-16.*dot(offset,offset)),1.,coverage>.9999);
}
`,Ke=r=>`
fn fH(x:vec2i,frame:u32)->u32{
return(cr(x,frame)>>2u)&GUIDE_MASK;
}
fn hitCoverage(x:vec2i,frame:u32)->f32{
return f32(fH(x,frame)&255u)/255.;
}
fn rD(x:vec2i,tap:vec2i,pos:vec4f,rgb:vec3f)->vec3f{
let current=fH(x,p.current);
let source=fH(tap,p.source);
if(min(current&255u,source&255u)>246u){return rgb;}
let iM=f32(current>>8u);
let pp=f32(source>>8u);
if(min(iM,pp)<8.||abs(iM-pp)<1.){return rgb;}

let qr=i32(clamp(ceil(coc(pos.w,p.current))+1.,2.,4.));
let id=mM(x,p.current);
var background=vec3f(0);
var count=0.;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
if(dx==0&&dy==0){continue;}
let at=clamp(x+vec2i(dx,dy)*qr,vec2i(0),vec2i(p.size)-1);
let depth=surface(at,p.current,0u).w;
if(depth>0.&&any(mM(at,p.current)!=id)){return rgb;}
if(depth==0.&&(fH(at,p.current)&255u)<=8u){
background+=radiance(at,p.current);
count+=1.;
}
}
}
if(count<2.){return rgb;}
background/=count;
let ratio=clamp((iM*iM)/(pp*pp),.5,1.8);
let qq=max(vec3f(0),background+(rgb-background)*ratio);
return mix(rgb,qq,.75);
}

struct hK{at:vec2i,support:f32${r?", recovered: bool":""} }
fn Ba(x:vec2i,pos:vec4f,q:vec3f,original:hK)->hK{
let mc=surface(original.at,p.source,0u).w;
if(mc>.0001&&mc<q.z*.985){return original;}
let normal=surface(x,p.current,1u);
let id=mM(x,p.current);
let revision=gZ(x,p.current);
let coverage=hitCoverage(x,p.current);
var best=0.;
var at=original.at;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let tap=original.at+vec2i(dx,dy);
if(any(tap<vec2i(0))||any(tap>=vec2i(p.size))){continue;}
let ee=nO(q.xy,id,revision);
let why=ps(tap,q.z,ee,id,revision);
if(why!=0u&&why!=9u){continue;}
let source=surface(tap,p.source,0u);
let alignment=dot(ee,surface(tap,p.source,1u).xyz);
if(alignment<.80||abs(source.w-q.z)>.015*q.z){continue;}
let forward=vec2f(tap)-q.xy;
let zp=tS(vec2f(tap),id,p.source,-p.delta);
if(zp.w<=.5){continue;}
let reverse=zp.xy-vec2f(x);
let BK=max(dot(forward,forward),dot(reverse,reverse));
if(BK>2.25){continue;}
let fF=coverage-hitCoverage(tap,p.source);
let GF=exp(-1.5*BK-(1.-min(alignment,1.))*24.-fF*fF*18.);
if(GF>best){
best=GF;
at=tap;
}
}
}
let confidence=best*1.2*(4.-f32(abs(p.delta)))/3.;
let CZ=1.-smoothstep(.85,1.,min(coverage,hitCoverage(at,p.source)));
let hG=vec3f(.2126,.7152,.0722);
let lJ=max(.005,dot(radiance(x,p.current),hG));
let FF=max(.005,dot(radiance(at,p.source),hG));
let change=log(FF/lJ);
let support=confidence*exp(-CZ*(1.6*pow(max(change,0.),2.)+.2*pow(min(change,0.),2.)));
if(support>original.support){return hK(at,support${r?",true":""});}
return original;
}
`,Qt=`
fn silhouetteConfidence(x:vec2i,at:vec2i,pos:vec4f,rgb:vec3f)->f32{
if(p.symmetric==0u||(p.mode&4u)==0u||
(cr(at,p.source)&NEARER_FOREGROUND)==0u){return 1.;}
let hG=vec3f(.2126,.7152,.0722);
let history=dot(rgb,hG);
let current=max(.005,dot(radiance(x,p.current),hG));
if(history<=4.*current){return 1.;}
let id=mM(x,p.current);
let revision=gZ(x,p.current);
var peak=0.;
var supportedPeak=0.;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let bG=x+vec2i(dx,dy);
if(!jT(vec2f(bG))||!bY(bG,p.current,id,revision)||
abs(surface(bG,p.current,0u).w-pos.w)>.04*pos.w||
cf(bG,p.current)){continue;}
let value=dot(radiance(bG,p.current),hG);
supportedPeak=max(supportedPeak,min(peak,value));
peak=max(peak,value);
}
}
let allowed=4.*max(current,supportedPeak);
if(history<=allowed){return 1.;}
let zu=surface(at,p.source,0u).w;
let ud=max(coc(pos.w,p.current),coc(zu,p.source));
if(ud>=1.){return 1.;}
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let bG=at+vec2i(dx,dy);
if(!jT(vec2f(bG))){continue;}
let depth=surface(bG,p.source,0u).w;
if(depth>0.&&depth<.96*zu&&
dot(radiance(bG,p.source),hG)>=.9*history){
let Fy=max(ud,coc(depth,p.source));
let confidence=1.-smoothstep(.5,1.,Fy);
if(confidence>0.){
return 1.-confidence*smoothstep(allowed,2.*allowed,history);
}
}
}
}
return 1.;
}
`,ei=`
fn diagnosticBase(index:u32)->u32{return 16u+12u*index;}
fn diagnosticTap(index:u32,kind:u32){
let side=u32(p.delta>0);
let bit=1u<<u32(abs(p.delta)-1);
atomicOr(&rejects[diagnosticBase(index)+side+2u*kind],bit);
}
fn diagnosticReason(index:u32,reason:u32,Gq:bool){
if(Gq){
atomicAdd(&rejects[diagnosticBase(index)+6u+reason/4u],1u<<(8u*(reason%4u)));
}
}
fn observeConfidence(index:u32,reason:u32,confidence:f32)->f32{
diagnosticReason(index,reason,confidence<.95);
return confidence;
}
`,ti=(r=!1,e=!1,t,i=!1,s=!1)=>`
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
let pixel=g.xy${s?"*2u":""};if(any(pixel>=p.size)){return;}
let x=vec2i(pixel);let index=pixel.y*p.size.x+pixel.x;
if(p.stage==0u){
total[index]=vec4f(radiance(x,p.current),1.0);${e?`
let reflected=reflection(x,p.current);
total[index]=vec4f(total[index].rgb-reflected,1.0);
reflectedTotal[index]=vec4f(reflected,1.0);${t?`
    reflectedTotal[index] *= centerSampleWeight(x);`:""}
if((p.mode&32u)!=0u){reflectedTotal[index+p.size.x*p.size.y]=vec4f(0);reflectedTotal[index+2u*p.size.x*p.size.y]=vec4f(0);}`:""}${t?`
    total[index] *= centerSampleWeight(x);`:""}${r?`
albedoSum[index]=vec4f(AD(x,p.current)${t?"*centerSampleWeight(x)":""},0.);
normalSum[index]=vec4f(AE(x,p.current)${t?"*centerSampleWeight(x)":""},0.);`:""}
${i?`    for (var lane=0u; lane<12u; lane++) { atomicStore(&rejects[diagnosticBase(index)+lane],0u); }
`:""}    return;
}
if(p.stage==2u){output[index]=vec4f(total[index].rgb/total[index].a,sR(x,p.current,p.size.x).a);${e?`
output[index]+=vec4f(reflectedTotal[index].rgb/reflectedTotal[index].a,0.0);`:""}${r?`
albedoSum[index]/=total[index].a;
normalSum[index]/=total[index].a;`:""}${i?`
atomicStore(&rejects[diagnosticBase(index)+10u],bitcast<u32>(total[index].a));
${e?"atomicStore(&rejects[diagnosticBase(index)+11u],bitcast<u32>(reflectedTotal[index].a));":""}`:""} return;}
if(cf(x,p.current)){return;}
let pos=surface(x,p.current,0u);
if(pos.w<=0.0001){return;}
var radius=f32(p.radiusMax);
if((p.mode&1u)!=0u){radius=clamp(f32(p.radiusMin)+f32(p.radiusMax-p.radiusMin)*max(coc(pos.w,p.current)-2.0,0.0),f32(p.radiusMin),f32(p.radiusMax));}
let distance=abs(f32(p.delta));
if(distance>radius){return;}
let material=kP(x);

let surfaceWindow=select(radius,surfaceRadius(radius,material),(p.mode&4u)!=0u);
${i?`  diagnosticTap(index,0u); diagnosticReason(index,3u,distance > surfaceWindow);
`:""}  ${e?"":"if (distance > surfaceWindow) { return; }"}
let path=Dx(vec2f(x),mM(x,p.current));
let q=path.xyz;
if(path.w<=.5){${e?" countReflectionTap(index,1u);":""}${i?" diagnosticReason(index,0u,true);":""}return;}
let nearest=clamp(vec2i(floor(q.xy+0.5)),vec2i(0),vec2i(p.size)-1);
let partial=(p.mode&2u)!=0u;
let reason=yT(x,q,nearest,partial);
`,ii=`
@group(0)@binding(11)var guides:texture_2d_array<f32>;
@group(0)@binding(12)var<storage,read_write>albedoSum:array<vec4f>;
@group(0)@binding(13)var<storage,read_write>normalSum:array<vec4f>;
fn AD(at:vec2i,slot:u32)->vec3f{

return textureLoad(guides,at,i32(slot*2u),0).rgb;
}
fn AE(at:vec2i,slot:u32)->vec3f{
let n=textureLoad(guides,at,i32(slot*2u+1u),0);

return select(vec3f(0),(n.rgb-0.5)*2.0,n.a>0.0);
}
`,Q=(r,e=!1,t,i=!1,s=!1,a=!1,o=!1,n=!1,c=!1)=>`${Je()}
${i?ei:""}${r?ii:""}${Ke(!!t||i)}${Qt}
${t?`
@group(0)@binding(${11+(r?3:0)+(e?3:0)})var<storage,read>sampleTiles:array<u32>;
const SAMPLE_TILE_SIZE= ${t}u;
fn sampleTileGrid()->vec2u{
return(p.size+SAMPLE_TILE_SIZE-1u)/SAMPLE_TILE_SIZE;
}
fn rZ(slot:u32)->u32{
let grid=sampleTileGrid();
return slot*(grid.x*grid.y+1u);
}
fn sampleWeight(at:vec2i,slot:u32,ER:bool)->f32{
let tile=vec2u(at)/SAMPLE_TILE_SIZE;
let offset=rZ(slot);
let count=select(sampleTiles[offset],sampleTiles[offset+1u+tile.y*sampleTileGrid().x+tile.x],ER);
return f32(count)/f32(sampleTiles[rZ(p.current)]);
}

fn centerSampleWeight(at:vec2i)->f32{
return sampleWeight(at,p.current,${s?"true":"hitCoverage(at,p.current)>=1."});
}
fn fullCoverage(x:vec2i,at:vec2i)->bool{
return hitCoverage(x,p.current)>=1.&&hitCoverage(at,p.source)>=1.;
}
fn neighborSampleWeight(x:vec2i,tap:hK)->f32{
return sampleWeight(tap.at,p.source,fullCoverage(x,tap.at)&&tap.support>=1.&&!tap.recovered);
}
`:""}${e?wt(r?14:11,!!t,i,a,o?14+(r?3:0)+ +!!t:void 0):""}${Ye(e,n,!0)}${ti(r,e,t,i,c)}  var tap=hK(nearest,0.${t||i?",false":""});
if(reason==0u){
tap.support=1.;
if(partial){tap.support=kL(x,q.xy,nearest,q.z);}
}
if((distance<=surfaceWindow)&&partial&&abs(p.delta)<=${Zt} &&(reason>=5u||(reason==0u&&tap.support<1.))){
tap=Ba(x,pos,q,tap);
}
${i?`
diagnosticReason(index,1u,distance<=surfaceWindow&&tap.support<=0.);
diagnosticReason(index,2u,distance<=surfaceWindow&&tap.support>0.&&cf(tap.at,p.source));
diagnosticReason(index,11u,distance<=surfaceWindow&&tap.support>0.&&tap.support<.95);
diagnosticReason(index,14u,distance<=surfaceWindow&&reason==8u);
diagnosticReason(index,15u,distance<=surfaceWindow&&reason==9u);
`:""}${e?`  let accepted=distance<=surfaceWindow&&tap.support>0.&&!cf(tap.at,p.source);
if(distance<=surfaceWindow){atomicAdd(&rejects[select(reason,0u,accepted)],1u);}
let Eh=(radius+1.-distance)/(radius+1.);
var weight=0.;
if(accepted){weight=((surfaceWindow+1.-distance)/(surfaceWindow+1.))*tap.support${t?"*neighborSampleWeight(x,tap)":""}*${i?"observeConfidence(index,4u,lightingConfidence(x,tap.at,false))":"lightingConfidence(x,tap.at,false)"};}
let rgb=select(vec3f(0),rD(x,tap.at,pos,radiance(tap.at,p.source)),accepted);
var cE=1.;
if(accepted){
weight*= ${i?"observeConfidence(index,5u,silhouetteConfidence(x,tap.at,pos,rgb))":"silhouetteConfidence(x,tap.at,pos,rgb)"};
cE=pf(x,q.xy,material);
}
ua(x,index,tap,q,weight,rgb,Eh,material.y,cE,kg(material));`:`  if(tap.support<=0.||cf(tap.at,p.source)){atomicAdd(&rejects[reason],1u);return;}
atomicAdd(&rejects[0],1u);
var weight=(surfaceWindow+1.-distance)/(surfaceWindow+1.)*tap.support${t?"*neighborSampleWeight(x,tap)":""}*${i?"observeConfidence(index,4u,lightingConfidence(x,tap.at,false))":"lightingConfidence(x,tap.at,false)"};
let rgb=rD(x,tap.at,pos,radiance(tap.at,p.source));
weight*= ${i?"observeConfidence(index,5u,silhouetteConfidence(x,tap.at,pos,rgb))":"silhouetteConfidence(x,tap.at,pos,rgb)"};
${i?`  if (weight>0.) { diagnosticTap(index,1u); diagnosticReason(index,13u,tap.recovered); }
`:""}  total[index]+=vec4f(rgb*weight,weight);`}${r?`
if((p.mode&8u)!=0u){
albedoSum[index]+=vec4f(AD(tap.at,p.source)*weight,0.);
normalSum[index]+=vec4f(AE(tap.at,p.source)*weight,0.);
}`:""}
}
`,ri=`
const EDGE_FILL_WEIGHT_LIMIT=1.4;
const EDGE_FILL_PEAK_LIMIT=2.;

fn CN(rgb:vec3f)->f32{
return max(rgb.x,max(rgb.y,rgb.z));
}

fn vD(x:vec2i,pos:vec4f,center:vec3f,sum:vec4f,color:vec3f)->vec3f{
if(CN(center)>EDGE_FILL_PEAK_LIMIT){return color;}
let key=textureLoad(ids,x,i32(p.current),0);
let guide=fH(x,p.current);
let normal=surface(x,p.current,1u).xyz;
let offsets=array(vec2i(-1,0),vec2i(1,0),vec2i(0,-1),vec2i(0,1));
var count=0u;
var edge=false;
var rgb=vec3f(0.);
for(var i=0u;i<4u;i++){
let at=x+offsets[i];
if(any(at<vec2i(0))||any(at>=vec2i(p.size))){continue;}

let tap=radiance(at,p.current);
if(CN(tap)>EDGE_FILL_PEAK_LIMIT){return color;}
let yj=textureLoad(surfaces,at,i32(p.current*2u),0);
let ye=abs(yj.w-pos.w)<=.005*pos.w;
if(any(textureLoad(ids,at,i32(p.current),0)!=key)||
dot(normal,yj.xyz)<.97||!ye){
edge=edge||ye;
continue;
}
let zq=fH(at,p.current);
if((zq&255u)<250u||abs(f32(zq>>8u)-f32(guide>>8u))>3.||
cf(at,p.current)){continue;}
rgb+=tap;
count++;
}
if(!edge||count<3u){return color;}
let weight=EDGE_FILL_WEIGHT_LIMIT-sum.a;
return(sum.rgb+weight*(rgb/f32(count)))/(sum.a+weight);
}
`,ai=`
fn oo(x:vec2i,q:vec3f,nearest:vec2i,normal:vec3f,oM:bool)->vec4f{
let mc=surface(nearest,p.source,0u).w;
if(mc>.0001&&mc<q.z*.985){return vec4f(0.);}
let key=textureLoad(ids,x,i32(p.current),0);
let iM=f32(fH(x,p.current)>>8u);
var xn=select(.75,.81,oM);
var history=vec4f(0.);
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let at=nearest+vec2i(dx,dy);
if(!jT(vec2f(at))){continue;}
let offset=vec2f(at)-q.xy;
let distance=dot(offset,offset);
if(distance>=xn||any(textureLoad(ids,at,i32(p.source),0)!=key)||
(cr(at,p.source)&(NEARER_FOREGROUND|HDR_MISSING))!=0u){continue;}
let guide=textureLoad(surfaces,at,i32(p.source*2u),0);
if(dot(guide.xyz,normal)<.97||abs(guide.w-q.z)>.006*q.z){continue;}
let prior=previousWindow[u32(at.y)*p.size.x+u32(at.x)];
if(prior.a<=0.){continue;}
if(oM){
let packed=fH(at,p.source);
if((packed&255u)<250u||abs(f32(packed>>8u)-iM)>3.||
any(prior.rgb>vec3f(2.))){continue;}
}
xn=distance;
let weight=select(min(prior.a,2.)*.5,
.75*(1.-smoothstep(.3,.9,sqrt(distance)))*min(1.,prior.a),oM);
history=vec4f(prior.rgb,weight);
}
}
return history;
}
`,si=`
fn xq(x:vec2i,q:vec3f,nearest:vec2i)->vec4f{
let normal=hS(q.xy,p.source,1u,mM(x,p.current),gZ(x,p.current));
if(normal.w<=0.){return vec4f(0.);}
return oo(x,q,nearest,normal.xyz,false);
}
`,oi=`
fn recoverInteractiveEdge(x:vec2i,pos:vec4f)->vec4f{
if(p.delta!=-1||(p.mode&(256u|16u))!=256u||
(cr(x,p.current)&NEARER_FOREGROUND)!=0u){return vec4f(0.);}
let motion=gJ(x,p.current);
let landing=vec2f(x)+motion.xy;
if(motion.w!=3.||motion.z<=.0001||!jT(landing)||
abs(coc(pos.w,p.current)-coc(motion.z,p.source))>.5){return vec4f(0.);}
let nearest=vec2i(floor(landing+.5));
let prior=oo(x,vec3f(landing,motion.z),nearest,surface(x,p.current,1u).xyz,true);
return vec4f(prior.rgb*prior.a,prior.a);
}
`,ni=`
struct mQ{
sum:vec3f,
squares:vec3f,
count:f32,
hits:u32,
}

fn oh(stats:mQ,history:vec3f)->f32{
if(stats.count<5.){return 0.;}

let mean=stats.sum/stats.count;
let GZ=sqrt(max(vec3f(0.),stats.squares/stats.count-mean*mean)/(stats.count-1.));
let scale=max(vec3f(.02),max(mean,history));
let jm=max(vec3f(0.),abs(mean-history)-2.*GZ)/scale;
return 1.-smoothstep(.16,.38,max(jm.x,max(jm.y,jm.z)));
}

fn eh(at:vec2i,key:vec4u,guide:vec4f,stats:ptr<function,mQ>){
if(!jT(vec2f(at))||any(textureLoad(ids,at,i32(p.current),0)!=key)){return;}
let flags=cr(at,p.current);
if((flags&(NEARER_FOREGROUND|HDR_MISSING))!=0u||((flags>>2u)&255u)<250u){return;}
let tap=textureLoad(surfaces,at,i32(p.current*2u),0);
if(dot(tap.xyz,guide.xyz)<.98||abs(tap.w-guide.w)>.015*guide.w){return;}
let rgb=radiance(at,p.current);
(*stats).sum+=rgb;
(*stats).squares+=rgb*rgb;
(*stats).count+=1.;
(*stats).hits+=u32(any(rgb>vec3f(0.)));
}

fn lq(x:vec2i,history:vec3f,current:vec3f)->f32{
let key=textureLoad(ids,x,i32(p.current),0);
let guide=textureLoad(surfaces,x,i32(p.current*2u),0);
var stats=mQ(current,current*current,1.,u32(any(current>vec3f(0.))));
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
if(dx==0&&dy==0){continue;}
eh(x+vec2i(dx,dy),key,guide,&stats);
}
}
let vote=oh(stats,history);

if(vote>=.95||stats.count<5.||stats.hits>1u||any(history>vec3f(.04))){return vote;}
for(var d=-2;d<=2;d++){
eh(x+vec2i(d,-2),key,guide,&stats);
eh(x+vec2i(d,2),key,guide,&stats);
if(abs(d)==2){continue;}
eh(x+vec2i(-2,d),key,guide,&stats);
eh(x+vec2i(2,d),key,guide,&stats);
}
return select(vote,max(vote,oh(stats,history)),stats.hits>=2u);
}
`,ci=r=>`
${r?ni:""}
struct eY{
vote:f32,
corroboration:f32,
}

fn pi(x:vec2i,q:vec3f,nearest:vec2i,tap:hK,history:vec3f)->eY{

if(tap.support<1.||any(tap.at!=nearest)||hitCoverage(tap.at,p.source)<.98||
((cr(x,p.current)|cr(tap.at,p.source))&NEARER_FOREGROUND)!=0u){return eY(0.,0.);}
let offset=abs(q.xy-vec2f(nearest));
let normal=dot(surface(x,p.current,1u).xyz,surface(tap.at,p.source,1u).xyz);
let Ah=abs(surface(tap.at,p.source,0u).w-q.z)/q.z;
let hG=vec3f(.2126,.7152,.0722);
let current=radiance(x,p.current);
let y=dot(current,hG);
let oldY=dot(history,hG);
let contrast=max(y,oldY)/max(.02,min(y,oldY));
${r?`  let Fj=1.-smoothstep(.18,.45,max(offset.x,offset.y));
let sF=(1.-smoothstep(.0025,.009,Ah))*smoothstep(.97,.99,normal);
let Cb=1.-smoothstep(1.6,4.,contrast);
let BQ=Fj*Cb;
var corroboration=0.;
if(BQ<.95&&sF>.15){
corroboration=lq(x,history,current);
}
return eY(sF*max(BQ,corroboration),sF*corroboration);`:`  let albedo=abs(f32(fH(x,p.current)>>8u)-f32(fH(tap.at,p.source)>>8u));
let vote=(1.-smoothstep(.18,.45,max(offset.x,offset.y)))*(1.-smoothstep(.0025,.009,Ah))*
smoothstep(.97,.99,normal)*(1.-smoothstep(2.,6.,albedo))*(1.-smoothstep(1.6,4.,contrast));
return eY(vote,0.);`}
}
`,ui=(r,e,t)=>`
@group(0)@binding(13)var currentGuides:texture_2d_array<f32>;
@group(0)@binding(14)var<storage,read_write>albedoHistory:array<vec2u>;

fn mN(at:vec2i,bank:u32)->u32{
return(bank*p.size.y+u32(at.y))*p.size.x+u32(at.x);
}

fn sp(q:vec3f,x:vec2i,tap:hK,current:vec4f)->vec4f{
let clear=((cr(x,p.current)|cr(tap.at,p.source))&NEARER_FOREGROUND)==0u;
if((p.mode&(256u|16u))!=256u||tap.support<1.||hitCoverage(tap.at,p.source)<.98||!clear){
return current;
}
let source=albedoHistory[mN(tap.at,1u-p.guideBank)];
let bw=unpack2x16float(source.y);
let motion=length(q.xy-vec2f(x)${t?" - p.jitterMotion":""});
let cap=mix(f32(${r}),f32(${e}),smoothstep(.15,.75,motion));
let weight=min(bw.y,max(0.,cap-1.));
let previous=vec3f(unpack2x16float(source.x),bw.x);
return vec4f(mix(current.rgb,previous,weight/(1.+weight)),weight+1.);
}
`,Ze=r=>`
fn iD(bank:u32,stride:u32)->u32{
return bank*((stride*p.size.x*p.size.y+15u)/16u*16u);
}
fn uQ(index:u32)->u32{return iD(1u-p.guideBank,${r}u)+${r}u*index;}
fn ku(index:u32)->u32{return iD(p.guideBank,${r}u)+${r}u*index;}
`,Xe=`
const FAST_HISTORY=3.;
fn um(current:f32,previous:f32,weight:f32)->f32{
let Gm=min(weight,FAST_HISTORY-1.);
return(current+previous*Gm)/(1.+Gm);
}
`,li=`
@group(0)@binding(15)var<storage,read_write>moments:array<vec4f>;
${Ze(1)}${Xe}
fn xk(x:vec2i,rgb:vec3f,tap:vec4f,cap:f32)->vec4f{
let base=max(textureLoad(currentGuides,x,0,0).rgb,vec3f(.02));
let luminance=dot(rgb/base,vec3f(.2126,.7152,.0722));
let current=vec2f(luminance,luminance*luminance);
if(!(abs(luminance)<3.0e18)){return vec4f(0.,0.,1.,0.);}
let weight=max(tap.z,0.);
return vec4f((current+tap.xy)/(1.+weight),min(1.+weight,cap+1.),um(luminance,tap.w,weight));
}
`,di=`
@group(0)@binding(15)var<storage,read_write>moments:array<vec4f>;

@group(0)@binding(16)var<storage,read_write>specular:array<vec4f>;
${Ze(2)}${Xe}
fn wl(x:vec2i,index:u32,rgb:vec3f,sum:vec4f,tap:vec4f,tapSpecular:vec4f,tapSpecularMoments:vec4f,cap:f32){
let input=specular[iD(2u,1u)+index];
let base=max(textureLoad(currentGuides,x,0,0).rgb,vec3f(.02));
let diffuse=dot(max(rgb-input.rgb,vec3f(0.))/base,vec3f(.2126,.7152,.0722));
let recursive=tap.z>0.;
let weight=max(tap.z,0.);
let Fm=max(sum.a-1.,0.);
let fraction=clamp(input.rgb/max(rgb,vec3f(1e-6)),vec3f(0.),vec3f(1.));
let other=select((sum.rgb-rgb)*fraction,tapSpecular.rgb,recursive);
let value=(input.rgb+select(vec3f(0.),other,Fm>0.))/max(sum.a,1.);
specular[iD(p.guideBank,1u)+index]=vec4f(select(vec3f(0.),value,all(abs(value)<vec3f(3.0e18))),0.);
if(!(abs(diffuse)<3.0e18)||!(abs(input.a)<3.0e18)){
moments[ku(index)]=vec4f(0.,0.,1.,0.);
moments[ku(index)+1u]=vec4f(0.);
return;
}
moments[ku(index)]=vec4f((vec2f(diffuse,diffuse*diffuse)+tap.xy)/(1.+weight),min(1.+weight,cap+1.),
um(diffuse,tap.w,weight));

let previous=select(vec4f(0.),tapSpecularMoments/max(weight,1e-6),recursive);
moments[ku(index)+1u]=vec4f((vec2f(input.a,input.a*input.a)+previous.xy*weight)/(1.+weight),
um(input.a,previous.z,weight),0.);
}
`,fi=`
fn tn(x:vec2i)->vec4f{

let key=textureLoad(ids,x,i32(p.current),0);
let rawNormal=textureLoad(surfaces,x,i32(p.current*2u),0).xyz;
let AJ=dot(rawNormal,rawNormal);
var motion=gJ(x,p.current);
var q=vec2f(x)+motion.xy;
if(motion.w!=3.||!(AJ>1e-8)){return vec4f(0.);}
let normal=rawNormal*inverseSqrt(AJ);
let previous=select(p.current-1u,arrayLength(&cameras)-1u,p.current==0u);
let first=select(p.source,previous,p.delta==-2);
let landing=hS(q,first,1u,key.xyz,key.w);
if(landing.w<=0.||!(dot(normal,landing.xyz)>=.95)){return vec4f(0.);}
if(p.delta==-2){

motion=ft(q,first,key.xyz,key.w);
if(motion.w!=3.||!(dot(landing.xyz,landing.xyz)>=.95)){return vec4f(0.);}
q+=motion.xy;
let end=hS(q,p.source,1u,key.xyz,key.w);
if(end.w<=0.||!(dot(landing.xyz,end.xyz)>=.95)){return vec4f(0.);}
}
return vec4f(q,motion.z,1.);
}
`;function pi(r,e={}){const t=e._stationaryHistoryWeight??0,i=r?e._movingHistoryWeight??0:0,s=r&&e._fillEdges,a=r&&e._carryMixedHistory,o=r?e._guideHistory:void 0,n=!!o&&!!e._moments,c=n&&!!e._specular,u=Math.max(t,i),l=u>0?`max(f32(p.radiusMax),f32(${u}))`:"f32(p.radiusMax)",d=t>0||i>0,p=s||i>0,f=e._jittered===!0;return`${Je(!0,f)}
${fi}
${Ke(!1)}${Ye(!1)}
${r?`
@group(0)@binding(11)var<storage,read>previousWindow:array<vec4f>;
@group(0)@binding(12)var<storage,read_write>currentWindow:array<vec4f>;
`:""}
${o?ui(o.stationary,o.moving,f):""}
${n?c?di:li:""}
${s?ri+oi:""}
${a||s?ai:""}
${a?si:""}
${i>0?ci(!!e._validateMovingHistoryNeighborhood):""}
fn Aw(x:vec2i,pos:vec4f,radius:f32,useRecursive:bool${p?", roughNonMetal: bool":""}${a?", carried: ptr<function, vec4f>, mixedDirect: ptr<function, bool>":""}${o?", albedo: ptr<function, vec4f>":""}${n?", tapMoments: ptr<function, vec4f>":""}${c?", tapSpecular: ptr<function, vec4f>, tapSpecularMoments: ptr<function, vec4f>":""})->vec4f{
let vQ=(p.mode&64u)!=0u;
if(vQ&&(cr(x,p.current)&CENTER_HIT)!=0u){
atomicAdd(&rejects[1],1u);
}
if(pos.w<=.0001||cf(x,p.current)){return vec4f(0);}
let path=tn(x);
if(path.w<=.5){
${s?`    if (useRecursive && roughNonMetal) { return recoverInteractiveEdge(x,pos); }
`:""}    return vec4f(0);
}
let q=path.xyz;
${f?"var":"let"} nearest=clamp(vec2i(floor(q.xy+.5)),vec2i(0),vec2i(p.size)-1);
${f?`  
if(p.delta==-1&&length(q.xy-vec2f(x)-p.jitterMotion)<.10&&
yT(x,q,x,true)==0u&&hitCoverage(x,p.source)>=.98){
nearest=x;
}
`:""}
let reason=yT(x,q,nearest,true);
${a?`  if(!useRecursive&&(p.mode&(256u|16u))==256u&&hitCoverage(x,p.current)<.98&&
(cr(x,p.current)&NEARER_FOREGROUND)==0u&&reason!=3u&&reason!=4u){
*carried=xq(x,q,nearest);
}
`:""}  var tap=hK(nearest,0.);
if(reason==0u){tap.support=kL(x,q.xy,nearest,q.z);}
if(reason>=5u||(reason==0u&&tap.support<1.)){tap=Ba(x,pos,q,tap);}
if(tap.support<=0.||cf(tap.at,p.source)){return vec4f(0);}
${o?`  if(useRecursive&&all(tap.at==nearest)){*albedo=sp(q,x,tap,*albedo);}
`:""}  if(vQ){atomicAdd(&rejects[0],1u);}
let distance=abs(f32(p.delta));
var weight=(radius+1.-distance)/(radius+1.)*tap.support*lightingConfidence(x,tap.at,false);
var rgb=rD(x,tap.at,pos,radiance(tap.at,p.source));
${r?`  if(useRecursive&&(p.mode&256u)!=0u){
let sourceIndex=u32(tap.at.y)*p.size.x+u32(tap.at.x);
let previous=previousWindow[sourceIndex];
if(previous.a>0.){
rgb=previous.rgb;
${n?`      let tN=moments[uQ(sourceIndex)];
*tapMoments=vec4f(tN.xy,1.,tN.w);
`:""}${c?`      *tapSpecular=specular[iD(1u-p.guideBank,1u)+sourceIndex];
*tapSpecularMoments=moments[uQ(sourceIndex)+1u];
`:""}${d?`      let motion=length(q.xy-vec2f(x)${f?" - p.jitterMotion":""});
var cap=mix(radius,max(radius,f32(${t})),1.-smoothstep(.15,.75,motion));
${i>0?`      var softLimit=0.;
if(motion>.15&&roughNonMetal){
let confidence=pi(x,q,nearest,tap,previous.rgb);
cap=max(cap,mix(radius,max(radius,f32(${i})),confidence.vote));
if((p.mode&16u)==0u){softLimit=.75*smoothstep(.3,.7,confidence.corroboration);}
}
`:""}

let retained= ${i>0?"mix(min(previous.a,cap),previous.a,softLimit)":"min(previous.a,cap)"};
weight*=retained*(cap/(cap+1.))/(radius/(radius+1.));`:"      weight *= previous.a;"}
}${a?` else{
*mixedDirect=hitCoverage(tap.at,p.source)<.98;
}`:""}
}
`:""}${n?`  if((*tapMoments).z>0.){*tapMoments=vec4f((*tapMoments).xy*weight,weight,(*tapMoments).w);}
`:""}${c?`  if((*tapMoments).z>0.){*tapSpecular*=weight;*tapSpecularMoments*=weight;}
`:""}  return vec4f(rgb*weight,weight);
}

@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let x=vec2i(g.xy);
let index=g.y*p.size.x+g.x;
let material=kP(x);
let zs=material.y>METALLIC_THRESHOLD&&material.x<.24;
if(p.stage==1u&&!zs){return;}

let pos=surface(x,p.current,0u);
let center=sR(x,p.current,p.size.x);
${o?`  var albedo=vec4f(textureLoad(currentGuides,x,0,0).rgb,1.);
`:""}  
let useRecursive=!zs&&pos.w>.0001&&!cf(x,p.current)&&hitCoverage(x,p.current)>=.98;
${a?`  var carried=vec4f(0.);
var mixedDirect=false;
`:""}${n?`  var tapMoments=vec4f(0.);
`:""}${c?`  var tapSpecular=vec4f(0.);
var tapSpecularMoments=vec4f(0.);
`:""}  var sum=vec4f(center.rgb,1.);
if(p.stage==1u){sum=total[index];}
if(p.delta<0){
${p?`    let roughNonMetal = material.y <= METALLIC_THRESHOLD && material.x >= .24;
`:""}    sum+=Aw(
x,pos,surfaceRadius(f32(p.radiusMax),material),useRecursive${p?",roughNonMetal":""}${a?",&carried,&mixedDirect":""}${o?",&albedo":""}${n?",&tapMoments":""}${c?",&tapSpecular,&tapSpecularMoments":""});
}
let color=sum.rgb/sum.a;
${s?`  
var filtered=color;
if(p.delta<0&&useRecursive&&!kg(material)&&sum.a<EDGE_FILL_WEIGHT_LIMIT){
filtered=vD(x,pos,center.rgb,sum,color);
}
output[index]=vec4f(filtered,center.a);`:"  output[index] = vec4f(color,center.a);"}
if(p.stage==0u){
total[index]=sum;
${o?`    albedoHistory[mN(x,p.guideBank)]=vec2u(pack2x16float(albedo.rg),pack2x16float(albedo.ba));
`:""}${n&&!c?`    moments[ku(index)]=xk(x,center.rgb,select(vec4f(0.),tapMoments,useRecursive),${l});
`:""}${c?`    wl(x,index,center.rgb,sum,select(vec4f(0.),tapMoments,useRecursive),tapSpecular,tapSpecularMoments,${l});
`:""}${a?`    
let accumulated=vec4f(color,min(sum.a,${l}));
let Ae=select(accumulated,vec4f(center.rgb,1.),mixedDirect);
currentWindow[index]=select(carried,Ae,useRecursive);
`:r?`    currentWindow[index]=vec4f(color,select(0.,min(sum.a,${l}),useRecursive));
`:""}  }
}
`}class he{history;adaptiveRadius;sampleTileSize;offAxis;interactive;jittered;adaptiveLighting;rejects;total;output;guides;albedoHistory;moments;specular;params;pipeline;recursive;recursiveFrame;endpointEligibilityPipeline;cameraCutPipeline;reflectionSum;experimentBuffer;tilesPerFrame;constructor(e,t,i,s,a,o,n,c,u=!1,l=!1,d=!1,p=!1){this.history=e,this.adaptiveRadius=t,this.sampleTileSize=s,this.offAxis=a,this.interactive=o,this.jittered=d,this.adaptiveLighting=p;const f=e.device,h=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;if(this.total=f.createBuffer({label:"Direct window weighted sum",size:e.bytes,usage:h}),this.output=f.createBuffer({label:"Direct window normalized output",size:e.bytes,usage:h}),n&&(this.recursive=[f.createBuffer({label:"Recursive temporal history A",size:e.bytes,usage:GPUBufferUsage.STORAGE}),f.createBuffer({label:"Recursive temporal history B",size:e.bytes,usage:GPUBufferUsage.STORAGE})]),c&&(this.albedoHistory=f.createBuffer({label:"Recursive temporal albedo history",size:e.bytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC})),c&&u){const v=e.width*e.height,m=Y(v,l?2:1);if(this.moments={bankBytes:m,buffer:f.createBuffer({label:"Interactive luminance moments",size:2*m,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC})},l){const g=Y(v,1);this.specular={bankBytes:g,buffer:f.createBuffer({label:"Interactive specular history and input",size:3*g,usage:h})}}}i&&(this.guides={albedo:f.createBuffer({label:"Direct window albedo",size:e.bytes,usage:h}),normal:f.createBuffer({label:"Direct window normal",size:e.bytes,usage:h})}),e.reflections&&(this.reflectionSum=f.createBuffer({label:"Reflected radiance weighted sum",size:e.bytes,usage:h})),this.tilesPerFrame=s?Math.ceil(e.width/s)*Math.ceil(e.height/s):0,s&&(this.experimentBuffer=f.createBuffer({label:"Offline temporal sampling",size:e.capacity*(this.tilesPerFrame+1)*4,usage:h})),this.rejects=f.createBuffer({label:"Direct window validation counts",size:64,usage:h}),this.params=f.createBuffer({label:"Direct window parameters",size:d?64:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}static async create(e,t=!1,i=!1,s,a=!1,o=!1,n=0,c,u=!1){const l=o&&n>0,d=new he(e,t,i,s,a,o,l,l&&!!c?._guideHistory,!!c?._moments,!!c?._moments&&!!c._specular,!!c?._jittered,u);try{return d.pipeline=await d.createPipeline(o?pi(!!d.recursive,c):Q(i,!!e.reflections,s,!1,!1,a,!1,u)),(e.reflections||s)&&(d.cameraCutPipeline=await d.createPipeline(Q(i))),e.reflections?.eligibility&&await d.enableEndpointEligibility(),d}catch(p){throw d.dispose(),p}}createPipeline(e){const t=this.history.device,i=t.createShaderModule({label:"Direct temporal window",code:e});return t.createComputePipelineAsync({layout:"auto",compute:{module:i,entryPoint:"main"}})}async enableEndpointEligibility(){this.endpointEligibilityPipeline??=await this.createPipeline(Q(!!this.guides,!0,this.sampleTileSize,!1,!1,this.offAxis,!0,this.adaptiveLighting))}get capacity(){return this.history.capacity}get experimentBytes(){return this.experimentBuffer?.size??0}setSampleTiles(e,t){const i=this.history;if(!this.experimentBuffer||t.tileSize!==this.sampleTileSize||t.width!==i.width||t.height!==i.height||t.targets.length!==this.tilesPerFrame||!Number.isInteger(t.baseSamples)||t.baseSamples<1)throw new Error("Temporal sample tiles do not match the window.");const s=i.slot(e)*(this.tilesPerFrame+1)*4;i.device.queue.writeBuffer(this.experimentBuffer,s,new Uint32Array([t.baseSamples])),i.device.queue.writeBuffer(this.experimentBuffer,s+4,t.targets)}async dispatch(e,t,i,s,a,o,n=!0,c=!1,u=0){const l=this.history,d=l.device,p=Number(this.adaptiveRadius)|2|Number(n)<<2|Number(!!this.guides&&n)<<3|Number(c)<<4|Number(i&&!n)<<7|Math.round(u*He)<<Fe;d.queue.writeBuffer(this.params,0,new Uint32Array([l.width,l.height,l.slot(e),l.slot(t),t-e,Number(i),s,p,a,o]));const f=[this.params,l.surface,l.id,l.raw,l.meta,this.total,this.output,l.overflow,this.rejects,l.motion,l.material];this.guides&&f.push(l.guides,this.guides.albedo,this.guides.normal),l.reflections&&n&&f.push(l.reflections.radiance,l.reflections.endpoint,this.reflectionSum),this.experimentBuffer&&n&&f.push(this.experimentBuffer);const h=n&&l.hasEndpointEligibility(e)?l.reflections?.eligibility:void 0;h&&f.push(h);const v=h?this.endpointEligibilityPipeline:n?this.pipeline:this.cameraCutPipeline??this.pipeline;this.submit(v,f)}dispatchInteractive(e,t,i,s,a,o){const n=this.history,c=i===0&&t===e-1&&this.recursiveFrame===t,u=4|Number(a)<<4|Number(o)<<6|Number(c)<<8,l=new ArrayBuffer(this.params.size);new Uint32Array(l).set([n.width,n.height,n.slot(e),n.slot(t),t-e,0,i,u,s,s,e%2]),this.jittered&&new Float32Array(l,48,2).set(n.jitterMotion(e,t)),n.device.queue.writeBuffer(this.params,0,l);const d=[this.params,n.surface,n.id,n.raw,n.meta,this.total,this.output,n.overflow,this.rejects,n.motion,n.material];if(this.recursive){const p=e%2;d.push(this.recursive[1-p],this.recursive[p])}this.albedoHistory&&d.push(n.guides,this.albedoHistory),this.moments&&d.push(this.moments.buffer),this.specular&&d.push(this.specular.buffer),this.submit(this.pipeline,d)}submit(e,t){const{device:i,width:s,height:a}=this.history,o=i.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((u,l)=>({binding:l,resource:u instanceof GPUBuffer?{buffer:u}:u.createView({dimension:"2d-array"})}))}),n=i.createCommandEncoder(),c=n.beginComputePass();c.setPipeline(e),c.setBindGroup(0,o),c.dispatchWorkgroups(Math.ceil(s/8),Math.ceil(a/8)),c.end(),i.queue.submit([n.finish()])}async filter(e,t,i,s=i?8:17,a=this.adaptiveRadius?16:s,o,n,c){const u=this.history.frames;if(u.get(this.history.slot(e))!==e)throw Error("Current frame is missing.");for(const l of t)if(u.get(this.history.slot(l))!==l)throw Error("Neighbor frame is missing: "+l);if(this.interactive){const l=a>0&&t.includes(e-1)?e-1:e;return n&&this.history.device.queue.writeBuffer(this.rejects,0,new Uint32Array(2)),this.dispatchInteractive(e,l,0,a,o?.[e]!==o?.[l],!!n),this.recursiveFrame=e,n&&this.read(this.rejects,8).then(d=>{const[p,f]=new Uint32Array(d);n(f,p)},()=>{}),a>=2&&t.includes(e-2)&&this.dispatchInteractive(e,e-2,1,a,o?.[e]!==o?.[e-2],!1),this.output}this.history.device.queue.writeBuffer(this.rejects,0,new Uint32Array(16)),await this.dispatch(e,e,i,0,s,a);for(const l of t)await this.dispatch(e,l,i,1,s,a,!0,o?.[e]!==o?.[l],c?.(e,l));return await this.dispatch(e,e,i,2,s,a),this.output}async read(e=this.output,t=e.size){const i=this.history.device,s=i.createBuffer({size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const a=i.createCommandEncoder();return a.copyBufferToBuffer(e,0,s,0,t),i.queue.submit([a.finish()]),await s.mapAsync(GPUMapMode.READ),s.getMappedRange().slice(0)}finally{s.destroy()}}recursiveHistory(e){return this.recursive?.[e%2]}memory(){const e=this.total.size+this.output.size+this.rejects.size+this.params.size,t=this.guides?this.guides.albedo.size+this.guides.normal.size:0,i=this.recursive?2*this.history.bytes:0,s=(this.moments?.buffer.size??0)+(this.specular?.buffer.size??0);return{total:e+t+i+s+(this.reflectionSum?.size??0)+(this.albedoHistory?.size??0)+this.experimentBytes}}dispose(){this.albedoHistory?.destroy(),this.moments?.buffer.destroy(),this.specular?.buffer.destroy(),this.recursive?.forEach(e=>e.destroy()),this.experimentBuffer?.destroy(),this.reflectionSum?.destroy(),this.guides?.albedo.destroy(),this.guides?.normal.destroy(),this.total.destroy(),this.output.destroy(),this.rejects.destroy(),this.params.destroy()}}const hi=`
struct Params{size:vec2u,slot:u32,capacity:u32,past:i32,future:i32,revisionStride:u32,geometrySlot:u32}
struct Camera{vp:mat4x4f,lens:vec4f}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var surfaces:texture_2d_array<f32>;
@group(0)@binding(2)var ids:texture_2d_array<u32>;
@group(0)@binding(3)var colors:texture_2d_array<f32>;
@group(0)@binding(4)var blurred:texture_2d_array<f32>;
@group(0)@binding(5)var<storage,read>cameras:array<Camera>;
@group(0)@binding(6)var<storage,read_write>output:array<vec4f>;
@group(0)@binding(7)var motions:texture_2d_array<f32>;
@group(0)@binding(8)var<storage,read>changedMaterials:array<u32>;

${L}
${Ue}
fn luminance(rgb:vec3f)->f32{return dot(rgb,vec3f(.2126,.7152,.0722));}
fn jT(q:vec2f)->bool{return all(q>=vec2f(0))&&all(q<=vec2f(p.size)-1.0);}
fn hW(q:vec2f)->vec2i{return clamp(vec2i(floor(q+.5)),vec2i(0),vec2i(p.size)-1);}
fn zL(id:u32,slot:u32)->bool{
let row=slot*p.revisionStride;let count=changedMaterials[row];var low=0u;var high=count;
if(count==0xffffffffu){return true;}
for(var iteration=0u;iteration<32u&&low<high;iteration++){
let mid=low+(high-low)/2u;let value=changedMaterials[row+1u+mid];
if(value==id){return true;}if(value<id){low=mid+1u;}else{high=mid;}
}
return false;
}
fn ft(q:vec2f,slot:u32,id:vec3u,revision:u32)->vec4f{
if(!jT(q)){return vec4f(0);}let origin=vec2i(floor(q));let phase=fract(q);var value=vec4f(0);var total=0.;
for(var dy=0;dy<2;dy++){for(var dx=0;dx<2;dx++){
let at=origin+vec2i(dx,dy);let identity=textureLoad(ids,at,i32(slot),0);if(any(at>=vec2i(p.size))||any(identity.xyz!=id)||identity.w!=revision){continue;}
let m=gJ(at,slot);if(m.w!=3.){continue;}
let w=select(1.-phase.x,phase.x,dx==1)*select(1.-phase.y,phase.y,dy==1);value+=m*w;total+=w;
}}if(total<=0.){return vec4f(0);}return vec4f(value.xyz/total,3.);
}
fn trace(dt:i32,x:vec2f,id:vec3u,revision:u32)->vec4f{
var q=x;var depth=bs(hW(q),p.geometrySlot,1).x;var normal=bs(hW(q),p.geometrySlot,2).xyz;
for(var step=0;step<abs(dt);step++){
let DO=i32(p.geometrySlot)+select(-step,step+1,dt>0);let cap=i32(arrayLength(&cameras));let hw=u32((DO%cap+cap)%cap);
let prior=(hw+u32(cap)-1u)%u32(cap);let src=select(prior,hw,dt<0);let dst=select(hw,prior,dt<0);
let GG=hW(q);let GH=textureLoad(ids,GG,i32(src),0);if(any(GH.xyz!=id)||GH.w!=revision||dot(normal,bs(GG,src,2).xyz)<.95){return vec4f(q,depth,0);}
var m=ft(q,hw,id,revision);if(m.w!=3.){return vec4f(q,depth,0);}var next=q;
if(dt<0){next=q+m.xy;depth=m.z;}else{
next=q-m.xy;var found=true;
for(var iteration=0;iteration<4;iteration++){let edge=ft(next,hw,id,revision);if(edge.w!=3.){found=false;break;}next=q-edge.xy;m=edge;}
if(!found){return vec4f(q,depth,0);}let edge=ft(next,hw,id,revision);
if(edge.w!=3.||length(next+edge.xy-q)>=.05){return vec4f(q,depth,0);}
depth+=bs(hW(next),hw,1).x-edge.z;
}
if(!jT(next)){return vec4f(q,depth,0);}let Fx=hW(next);
let GB=textureLoad(ids,Fx,i32(dst),0);if(any(GB.xyz!=id)||GB.w!=revision||dot(normal,bs(Fx,dst,2).xyz)<.95){return vec4f(q,depth,0);}
q=next;normal=bs(Fx,dst,2).xyz;
}return vec4f(q,depth,1);
}

`,qe=`
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=p.size)){return;}
let x=vec2i(g.xy);
let index=g.y*p.size.x+g.x;
let pos=bs(x,p.geometrySlot,0);
let depth=bs(x,p.geometrySlot,1);
let normal=bs(x,p.geometrySlot,2);
if(pos.w<=.5||depth.w<=.5||normal.w<=.5){return;}
let identity=textureLoad(ids,x,i32(p.geometrySlot),0);let id=identity.xyz;let revision=identity.w;
let low=textureLoad(blurred,x,i32(p.slot),0).rgb;
`,Qe=(r=!1,e=!1)=>`${hi}
${e?`
@group(0)@binding(9)var endpoints:texture_2d_array<u32>;
@group(0)@binding(10)var reflected:texture_2d_array<f32>;
fn bY(at:vec2i,slot:u32,id:vec3u,revision:u32)->bool{
let key=textureLoad(ids,at,i32(slot),0);
return all(key.xyz==id)&&key.w==revision;
}
${Ce}
`:""}
fn xK(q:vec2f,slot:u32,lJ:f32,contrast:f32)->f32{
let near=vec2i(floor(q+.5));
var peak=0.;
for(var dy=-1;dy<=1;dy++){
for(var dx=-1;dx<=1;dx++){
let at=clamp(near+vec2i(dx,dy),vec2i(0),vec2i(p.size)-1);
let color=luminance(textureLoad(colors,at,i32(slot),0).rgb);
let low=luminance(textureLoad(blurred,at,i32(slot),0).rgb);
let strength=smoothstep(.45,.8,(color-low)/max(contrast,1.));
peak=max(peak,strength*smoothstep(-8.,0.,color-lJ));
}
}
return peak;
}

${r?qe.replace("  let pos=",`  output[index+p.size.x*p.size.y]=vec4f(0);
  let pos=`):qe}
let current=output[index];
let lJ=luminance(current.rgb);
let contrast=max(0.,lJ-luminance(low));
var supported=0.;
var witnesses=0.;
var Cm=-1.;
var BN=0u;
var sum=vec3f(0);
var mass=0.0;
var po=0.0;
var maxY=-1.;
var tJ=vec3f(0.);
var maxWeight=0.;
var usable=0u;

for(var dt=-p.past;dt<=p.future;dt++){
if(dt==0){continue;}
let slot=u32((i32(p.slot)+dt+i32(p.capacity))%i32(p.capacity));
if(zL(id.z,slot)){continue;}
let rQ=i32(arrayLength(&cameras));
let geometrySlot=u32((i32(p.geometrySlot)+dt+rQ)%rQ);
let path=trace(dt,vec2f(x),id,revision);if(path.w<=.5){continue;}
let q=path.xy;
let ee=bs(hW(q),geometrySlot,2).xyz;
if(any(q<vec2f(0))||any(q>vec2f(p.size-1u))){continue;}
let landing=hW(q);let xO=bs(landing,geometrySlot,1);
if(xO.w<=.5||abs(xO.x-path.z)>.015*path.z||
abs(cameras[p.geometrySlot].lens.x*cameras[p.geometrySlot].lens.y*abs(1./max(depth.x,1e-4)-1./cameras[p.geometrySlot].lens.z)-
cameras[geometrySlot].lens.x*cameras[geometrySlot].lens.y*abs(1./max(path.z,1e-4)-1./cameras[geometrySlot].lens.z))>.5){continue;}

if(abs(dt)==1&&contrast>3.){
supported=max(supported,xK(q,slot,lJ,contrast));
${e?`      let record=endpoint(x,p.geometrySlot);
let roughness=gq(record).x;
if(roughness>0.&&roughness<=.12&&gA(record)>0u){
let landing=vk(x,id,revision,record,q,p.geometrySlot,dt);
if(landing.z>0.){
supported=max(supported,xK(landing.xy,slot,lJ,contrast));
}
}
`:""}    }
let origin=vec2i(floor(q));
let phase=fract(q);
var witness=0.;
var rgb=vec3f(0);
var FN=vec3f(0);
var coverage=0.0;
for(var dy=0;dy<2;dy++){
for(var dx=0;dx<2;dx++){
let y=min(origin+vec2i(dx,dy),vec2i(p.size)-1);
let Ey=textureLoad(ids,y,i32(geometrySlot),0);if(any(Ey.xyz!=id)||Ey.w!=revision){continue;}
let FR=bs(y,geometrySlot,0);
let wU=bs(y,geometrySlot,1);
let zk=bs(y,geometrySlot,2);
let GX=mix(.72,.95,smoothstep(.45,1.,length(vec2f(y)-q)));
if(FR.w<=.5||wU.w<=.5||zk.w<=.5||
abs(wU.x-path.z)>.015*max(wU.x,path.z)||
dot(ee,zk.xyz)<GX){continue;}
let weight=select(1-phase.x,phase.x,dx==1)*select(1-phase.y,phase.y,dy==1);
coverage+=weight;
let color=textureLoad(colors,y,i32(slot),0).rgb;
let CV=textureLoad(blurred,y,i32(slot),0).rgb;
rgb+=weight*color;
FN+=weight*CV;
if(weight>.16&&luminance(color)>=lJ-3.&&
luminance(color-CV)>=max(6.,.75*contrast)){witness=1.;}
}
}
if(coverage<.2){continue;}
let bG=rgb/coverage;
let difference=dot(abs(FN/coverage-low),vec3f(1./3.));
witnesses+=witness*select(.25,1.,abs(dt)<=1);
if(abs(dt)==1){
BN++;
Cm=max(Cm,luminance(bG));
}
let weight=coverage*exp(-pow(f32(abs(dt))/3.,2.))/(1.+pow(difference/18.,2.));
if(weight>.08){usable++;}
if(luminance(bG)>maxY){
maxY=luminance(bG);
tJ=weight*bG;
maxWeight=weight;
}
sum+=weight*bG;
mass+=weight;
po+=weight*luminance(bG)*luminance(bG);
}
if(mass<=0.0){return;}

var mean=sum/mass;
if(usable>=4u&&witnesses<.5&&mass-maxWeight>1.){
mean=mix(mean,(sum-tJ)/(mass-maxWeight),.65);
}
let residual=luminance(current.rgb)-luminance(mean);
let spread=sqrt(max(0.,po/mass-pow(luminance(sum/mass),2.)));

let GR=max(0.,residual-max(2.,.9*spread));
let local=luminance(current.rgb)-luminance(low);
let isolated=BN==select(1u,2u,p.future>0&&p.past>0)&&lJ-Cm>10.;
let Dm=select(1.,.45,isolated);
let strength=(1.-smoothstep(.5,2.,witnesses*Dm))*mass/(.30+mass)*clamp(GR/max(residual,.01),0.,1.)*
smoothstep(0.,7.,local);
let allowed=mix(strength,min(strength,.6/max(abs(residual),1.)),supported);
${r?`  output[index+p.size.x*p.size.y]=vec4f(residual*allowed,supported,strength,f32(usable));
`:""}  output[index]=vec4f(mix(current.rgb,mean,allowed),current.a);
}
`,vi=Qe();async function mi(r,e=!1){const t=r.createShaderModule({label:"Direct window impulse correction",code:e?Qe(!1,!0):vi}),i=(await t.getCompilationInfo()).messages.filter(o=>o.type==="error");if(i.length)throw Error(i.map(o=>o.message).join(`
`));const s=await r.createComputePipelineAsync({layout:"auto",compute:{module:t,entryPoint:"main"}}),a=r.createBuffer({size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return{dispose(){a.destroy()},filter(o,n,c){const u=n-Math.min(n,...c),l=Math.max(n,...c)-n,d=o.history;r.queue.writeBuffer(a,0,new Uint32Array([o.width,o.height,o.slot(n),o.capacity,u,l,o.materialCapacity+1,d.slot(n)]));const p=[a,d.surface,d.id,o.display,o.blurred,d.meta,o.output,d.motion,o.changedMaterials];e&&p.push(d.reflections.endpoint,d.reflections.radiance);const f=r.createBindGroup({layout:s.getBindGroupLayout(0),entries:p.map((m,g)=>({binding:g,resource:m instanceof GPUBuffer?{buffer:m}:m.createView({dimension:"2d-array"})}))}),h=r.createCommandEncoder(),v=h.beginComputePass();v.setPipeline(s),v.setBindGroup(0,f),v.dispatchWorkgroups(Math.ceil(o.width/8),Math.ceil(o.height/8)),v.end(),r.queue.submit([h.finish()])}}}function et(r){return r.mode==="offline"?r.historyRadius.max+r.postRadius+(r.stabilizationRadius??0):0}function gi(r,e){return r!==void 0&&e!==r+1}function Re(r,e){return r===0||e/r<.1}function yi(r,e,t=!1){return r<1?-1:t||e.mode==="interactive"?r-1:r-1-et(e)}function Ee(r,e,t,i){const s=[];for(let a=1;a<=i;a++){const o=r-a;o>=0&&s.push(o);const n=r+a;t.mode==="offline"&&n<e&&s.push(n)}return s}class xi{render;get target(){if(!this.render)throw new Error("The temporal presentation target is not ready.");return this.render}checkSize(e,t,i){if(!(!this.render||this.render.width===e&&this.render.height===t)){if(i)throw new Error("Temporal frame dimensions changed within a shot.");this.dispose()}}async ensure(e,t){if(this.render)return;const i=e._createTemporalReplay();try{await i.converge({samples:1,camera:t}),this.render=i}catch(s){throw i.dispose(),s}}dispose(){this.render?.dispose(),this.render=void 0}}const Pe=[0,0,0];function Oe(r,e){const t=Math.max(.01,...r,...e);return Math.max(Math.abs(r[0]-e[0]),Math.abs(r[1]-e[1]),Math.abs(r[2]-e[2]))>=t/3}function bi(r,e){for(const[t,i]of e)if(Oe(r.get(t)??Pe,i))return!0;for(const[t,i]of r)if(!e.has(t)&&Oe(i,Pe))return!0;return!1}function wi(r,e){return r!==void 0&&r.frameSequence===e.frameSequence-1&&r.sceneRevision===e.sceneRevision&&r.scene===e.scene&&r.cameraSource===e.cameraSource}function zi(r,e,t){const i=t.historyInvalidation==="auto",s=t.mode==="offline",a=!!e.emissions&&!!r?.emissions&&bi(r.emissions,e.emissions),o=(r?.emissionRevision??0)+(s&&a?1:0);return{cut:!!r&&(!!t.taa&&r.jittered!==e.jittered||gi(r.frameSequence,e.frameSequence)||i&&(e.scene!==r.scene||e.sceneRevision!==r.sceneRevision||e.cameraSource!==r.cameraSource||!s&&(r.lightingRevision!==e.lightingRevision||a))),repeatedOffset:r?.sampleSequenceOffset===e.sampleSequenceOffset,next:{frameSequence:e.frameSequence,scene:e.scene,cameraSource:e.cameraSource,sceneRevision:e.sceneRevision,sampleSequenceOffset:e.sampleSequenceOffset,jittered:e.jittered,lightingRevision:i?e.lightingRevision+o:0,emissions:e.emissions??r?.emissions,emissionRevision:o}}}const tt=16,Si=5,_i=4;function it(r){return Math.min(Si,r)}function qi(r){return Object.freeze({_stationaryHistoryWeight:r,_movingHistoryWeight:r,_validateMovingHistoryNeighborhood:!0,_fillEdges:!0,_carryMixedHistory:!0,_guideHistory:Object.freeze({stationary:Math.min(tt,r),moving:Math.min(_i,r)})})}const O=Object.freeze({iterations:5,strength:1,specular:!0});function Ri(r,e,t){for(const o of Object.keys(r))if(o!=="type"&&!(o in O))throw new Error(`Unknown atrous denoiser option ${o}.`);if(e!=="interactive")throw new Error("The atrous denoiser requires interactive mode.");if(t<1)throw new Error("The atrous denoiser requires a positive historyRadius.");const i=P(r.iterations??O.iterations,"iterations",1,5),s=r.strength??O.strength;if(typeof s!="number"||!(s>=.1&&s<=10))throw new RangeError("strength must be from 0.1 through 10.");const a=r.specular??O.specular;if(typeof a!="boolean")throw new TypeError("specular must be a boolean.");return Object.freeze({type:"atrous",iterations:i,strength:s,specular:a})}function P(r,e,t,i){if(!Number.isInteger(r)||r<t||r>i)throw new RangeError(`${e} must be an integer from ${t} through ${i}.`);return r}const Ei=Object.freeze({historyRadius:Object.freeze({min:8,max:16}),postRadius:3,stabilizeSparkle:!0,denoiser:Object.freeze({type:"oidn",model:"cleanAuxLarge"})}),Pi=Object.freeze({historyRadius:tt,postRadius:0,stabilizeSparkle:!1,denoiser:Object.freeze({type:"oidn",model:"small"})});function Oi(r={}){if(!r||typeof r!="object")throw new TypeError("Temporal denoiser options must be an object.");const e=new Set(["mode","historyRadius","taa","stabilizationRadius","postRadius","stabilizeSparkle","denoiser","accumulateGuides","reflectionMotion","historyInvalidation","memoryBudget"]);for(const g of Object.keys(r))if(!e.has(g))throw new Error(`Unknown temporal denoiser option ${g}.`);const t=r.mode??"offline";if(t!=="offline"&&t!=="interactive")throw new Error("mode must be 'offline' or 'interactive'.");const i=t==="offline"?Ei:Pi,s=r.historyRadius??i.historyRadius;let a;if(typeof s=="number"){const g=P(s,"historyRadius",0,32);a={min:g,max:g}}else{if(t!=="offline")throw new Error("Adaptive historyRadius is available only in offline mode.");const g=P(s.min,"historyRadius.min",0,32),y=P(s.max,"historyRadius.max",0,32);if(g>y)throw new RangeError("historyRadius.min must not exceed historyRadius.max.");a={min:g,max:y}}const o=P(r.postRadius??i.postRadius,"postRadius",0,3),n=r.stabilizeSparkle??i.stabilizeSparkle;if(typeof n!="boolean")throw new TypeError("stabilizeSparkle must be a boolean.");if(n&&o===0)throw new Error("stabilizeSparkle requires postRadius greater than zero.");const c=r.denoiser===void 0?i.denoiser:r.denoiser;if(c&&c.type==="jnlm")throw new Error("JNLM cannot denoise a temporal window.");if(c&&"schedule"in c)throw new Error("Temporal spatial denoiser schedule is fixed.");const u=c?.type==="atrous"?Ri(c,t,a.max):c&&Object.freeze({...c}),l=r,d=l.taa??!1;if(typeof d!="boolean")throw new TypeError("taa must be a boolean.");if(d&&u?.type!=="atrous")throw new Error("taa requires the interactive atrous denoiser.");const p=(g,y=!1)=>{if(typeof y!="boolean")throw new TypeError(`${g} must be a boolean.`);if(y&&t!=="offline")throw new Error(`${g} is available only in offline mode.`);return y},f=p("accumulateGuides",l.accumulateGuides),h=p("reflectionMotion",l.reflectionMotion),v=r.historyInvalidation??"auto";if(v!=="auto"&&v!=="manual")throw new Error("historyInvalidation must be 'auto' or 'manual'.");if(r.memoryBudget!==void 0&&(!Number.isSafeInteger(r.memoryBudget)||r.memoryBudget<0))throw new RangeError("memoryBudget must be a non-negative safe integer.");const m=P(l.stabilizationRadius??0,"stabilizationRadius",0,32);if(m&&(t!=="offline"||u?.type!=="oidn"||!o||v!=="auto"))throw new Error("stabilizationRadius requires offline OIDN with positive postRadius and automatic history invalidation.");return Object.freeze({mode:t,...m?{stabilizationRadius:m}:{},historyRadius:Object.freeze(a),postRadius:o,stabilizeSparkle:n,denoiser:u,...d?{taa:!0}:{},accumulateGuides:f,reflectionMotion:h,historyInvalidation:v,memoryBudget:r.memoryBudget})}const rt=40;function Vi(r,e,t,i,s,a,o,n,c=!1){const u=new ArrayBuffer(rt);return new Uint32Array(u,0,4).set([r,e,t,i]),new Float32Array(u,16,3).set([...s,o]),new Uint32Array(u,28,1)[0]=Number(n)|Number(c)<<1,a&&new Float32Array(u,32,2).set([a[0],-a[1]]),u}const Ji=`
struct Params{
size:vec2u,current:u32,previous:u32,
jitterMotion:vec2f,historyWeight:f32,flags:u32,jitter:vec2f,
}
@group(0)@binding(0)var<uniform>p:Params;
@group(0)@binding(1)var<storage,read>current:array<vec4f>;
@group(0)@binding(2)var<storage,read>history:array<vec4f>;
@group(0)@binding(3)var<storage,read_write>nextHistory:array<vec4f>;
@group(0)@binding(4)var<storage,read_write>output:array<vec4f>;
@group(0)@binding(5)var motions:texture_2d_array<f32>;
@group(0)@binding(6)var surfaces:texture_2d_array<f32>;
@group(0)@binding(7)var ids:texture_2d_array<u32>;
@group(0)@binding(8)var<storage,read>cameraCounts:array<u32>;
@group(0)@binding(9)var guides:texture_2d_array<f32>;
${L}

fn FJ(x:vec2i)->bool{
return all(x>=vec2i(0))&&all(x<vec2i(p.size));
}
fn pixel(x:vec2i)->u32{
let at=vec2u(clamp(x,vec2i(0),vec2i(p.size)-1));
return at.y*p.size.x+at.x;
}
fn guide(x:vec2i,frame:u32)->vec4f{
return textureLoad(surfaces,x,i32(frame*2u),0);
}
fn key(x:vec2i,frame:u32)->vec4u{
return textureLoad(ids,x,i32(frame),0);
}
fn zt(x:vec2i)->vec4f{
var color=current[pixel(x)];
if((p.flags&2u)!=0u){color.a=textureLoad(guides,x,0,0).a;}
return color;
}
fn encode(color:vec4f)->vec4f{
let rgb=sign(color.rgb)*log2(1.+.25*abs(color.rgb)*color.a);
let y=dot(rgb,vec3f(.25,.5,.25));
return vec4f(y,(rgb.r-rgb.b)*.5,rgb.g-y,color.a);
}
fn decode(color:vec4f)->vec4f{
let t=color.x-color.z;
let rgb=vec3f(t+color.y,color.x+color.z,t-color.y);
return vec4f(sign(rgb)*(exp2(abs(rgb))-1.)*(4./max(color.a,1e-5)),color.a);
}
fn ui(t:f32)->vec4f{
let t2=t*t;
let t3=t2*t;
return vec4f(-.5*t+t2-.5*t3,1.-2.5*t2+1.5*t3,
.5*t+2.*t2-1.5*t3,-.5*t2+.5*t3);
}
fn reproject(q:vec2f)->vec4f{
let nearest=round(q);
if(all(abs(q-nearest)<vec2f(.002))){return history[pixel(vec2i(nearest))];}
let origin=vec2i(floor(q))-1;
let phase=fract(q);
let wx=ui(phase.x);
let wy=ui(phase.y);
var result=vec4f(0.);
for(var y=0;y<4;y++){
for(var x=0;x<4;x++){
result+=wx[x]*wy[y]*history[pixel(origin+vec2i(x,y))];
}
}
return result;
}
fn vN(at:vec2i,surface:vec4f)->vec3f{
let motion=gJ(at,p.current);
if(motion.w!=3.){return vec3f(0.);}
let landing=vec2i(floor(vec2f(at)+motion.xy+.5));
if(!FJ(landing)||any(key(at,p.current)!=key(landing,p.previous))){return vec3f(0.);}
let previous=guide(landing,p.previous);

if(previous.w<=0.||dot(surface.xyz,previous.xyz)<.9){return vec3f(0.);}
return vec3f(motion.xy-p.jitterMotion,1.);
}

fn Ab(old:vec4f,mean:vec4f,uW:vec4f,low:vec4f,high:vec4f)->vec4f{
let lo=max(low,mean-1.25*uW);
let hi=min(high,mean+1.25*uW);
let center=(hi.xyz+lo.xyz)*.5;
let delta=old.xyz-center;
let FY=abs(delta)/max((hi.xyz-lo.xyz)*.5,vec3f(1e-5));
return vec4f(center+delta/max(1.,max(FY.x,max(FY.y,FY.z))),clamp(old.a,lo.a,hi.a));
}

@compute@workgroup_size(8,8)
fn main(@builtin(global_invocation_id)gid:vec3u){
if(any(gid.xy>=p.size)){return;}
let at=vec2i(gid.xy);
let i=pixel(at);
let source=zt(at);
let color=encode(source);
if(p.historyWeight==0.||((p.flags&1u)!=0u&&(cameraCounts[1]==0u||cameraCounts[0]*10u<cameraCounts[1]))){
nextHistory[i]=color;
output[i]=source;
return;
}

let surface=guide(at,p.current);
let st=vN(at,surface);
var front=at;
var jS=surface;
var Al=surface.w;
var DM=surface.w==0.;
var mean=vec4f(0.);
var squares=vec4f(0.);
var xs=vec4f(0.);
var low=color;
var high=color;
for(var y=-1;y<=1;y++){
for(var x=-1;x<=1;x++){
let q=clamp(at+vec2i(x,y),vec2i(0),vec2i(p.size)-1);
let tap=zt(q);
let sample=encode(tap);

let offset=abs(vec2f(f32(x),f32(y))+p.jitter);
let Eh=max(1.-offset,vec2f(0.));
xs+=(Eh.x*Eh.y)*vec4f(tap.rgb*tap.a,tap.a);
mean+=sample;
squares+=sample*sample;
low=min(low,sample);
high=max(high,sample);
let s=guide(q,p.current);
DM=DM||s.w==0.;
Al=max(Al,s.w);
if(s.w>0.&&(jS.w<=0.||s.w<jS.w*.97)){
front=q;
jS=s;
}
}
}

var motion=st;
var confidence=1.;
let edge=jS.w>0.&&(DM||Al>1.05*jS.w);
if(edge){
let foreground=vN(front,jS);
if(foreground.z>0.){

motion=foreground;
if(st.z==0.||length(st.xy-foreground.xy)>.25){
confidence=1.-smoothstep(.15,1.,length(foreground.xy));
}
}else{confidence=.25;}
}
let q=vec2f(at)+motion.xy;
let weight=p.historyWeight*confidence*(1.-smoothstep(.5,8.,length(motion.xy)));
let wc=vec4f(xs.rgb/max(xs.a,1e-5),xs.a);
let xv=encode(wc);
if(motion.z==0.||weight<=0.||any(q<vec2f(0.))||any(q>vec2f(p.size)-1.)){
nextHistory[i]=xv;
output[i]=wc;
return;
}

mean/=9.;
let uW=sqrt(max(vec4f(0.),squares/9.-mean*mean));
let previous=Ab(reproject(q),mean,uW,low,high);
let resolved=mix(xv,previous,weight);
nextHistory[i]=resolved;
output[i]=decode(resolved);
}
`;function at(r){return r.mode!=="interactive"||r.historyRadius.max<=0?!1:r.denoiser?.type==="atrous"||r.denoiser?.type==="oidn"&&r._accumulateInteractiveAlbedo===!0}const st=4096,ot=32,re=4,z=(r,e)=>Math.ceil(r/e);function nt(r){return r.postRadius?(r.mode==="offline"?2:1)*r.postRadius+1:0}function ct(r){const e=r.historyRadius.max;return r.mode==="interactive"?Math.min(e,2):e}function J(r){const e=ct(r),t=r.postRadius;return r.mode==="offline"?Math.max(2*e,e+2*t)+1:Math.max(e,t)+1}function ve(r){return r.accumulateGuides&&r.mode==="offline"&&r.denoiser?.type==="oidn"&&r.historyRadius.max>0}function C(r){return r.reflectionMotion&&r.mode==="offline"}function me(r,e){return C(r)&&e>F}function ut(r){return ve(r)?J(r):r.mode==="offline"?r.historyRadius.max+1:1}function lt(r,e,t,i=0,s=0){const a=r*e,o=J(t),n=ut(t),c=nt(t),u=o*(a*(56+Be)+80+st*ot)+n*a*16+32,l=t.mode==="interactive"&&t.historyRadius.max>0?a*32:0,d=at(t)?16*a:0,p=a*(ve(t)?64:32)+l+d+112,f=t.denoiser?.type==="atrous"&&t.denoiser.specular!==!1,h=t.denoiser?.type==="atrous"&&t.historyRadius.max>0?Vt(a,f)+a*Yt(f)+((t.denoiser.iterations??O.iterations)+3)*Ve*4:0,v=t.taa?a*48+rt+16:0,m=w.reduce((vt,ye)=>vt+z(r,ye)*z(e,ye)*8,0),g=Ti(r,e),y=c?c*(a*16+m)+a*76+g+120:0,T=(t.mode==="offline"?z(a,64)*4:0)+16+(t.stabilizeSparkle&&t.postRadius>0?32:0),G=t.mode==="offline"&&t.denoiser?.type==="oidn",ge=re*a*(G?96:80),B=t.mode==="offline"?t.postRadius:0,x=a*(B*64+32),_=t.denoiser?.type==="custom"?n*((t.denoiser.aovs?.length??0)+2)*a*16:0,$=Math.max(8,i*8),q=t.postRadius>0?c*Math.max(8,(i+1)*4):0,R=C(t)?a*(24*o+64):0,U=me(t,s)?H(a)*o:0;return(t.stabilizationRadius?Ut(a,t.stabilizationRadius,t._meshCount??0):0)+u+p+h+v+R+U+y+T+ge+x+_+$+q}const w=[2,4,8];function Ti(r,e){return[...w,...w,w[0],w[0]].reduce((i,s)=>i+z(r,s*3)*z(e,s*3)*8,0)}function dt(r,e,t,i,s,a){if(r>i.maxTextureDimension2D||e>i.maxTextureDimension2D)return!1;const o=J(t),n=nt(t);if(o*2>i.maxTextureArrayLayers||n>i.maxTextureArrayLayers)return!1;const c=r*e,u=c*16,l=o*st*ot,d=[...w,...w,w[0],w[0]].map(m=>z(r,m*3)*z(e,m*3)*8),p=Math.max(8,s*8),f=t.postRadius>0?n*Math.max(8,(s+1)*4):0,h=t.stabilizationRadius?A(t.stabilizationRadius):0;return h>i.maxTextureArrayLayers?!1:[h*k,h?Math.max(1,t._meshCount??0)*8:0,u,l,o*80,u/4,z(c,64)*4,p,f,...n?d:[],...C(t)?[c*96]:[],...me(t,a)?[H(c)*o]:[]].every(m=>Number.isSafeInteger(m)&&m<=Math.min(i.maxBufferSize,i.maxStorageBufferBindingSize))}function ft(r){const e=new Set,t=[];let i=r.stabilizationRadius;const s=(o,n)=>{const c=`${o.min}:${o.max}:${n}:${i}`;e.has(c)||(e.add(c),t.push({...r,stabilizationRadius:i,historyRadius:Object.freeze({...o}),postRadius:n}))};let a=r.historyRadius;for(s(a,r.postRadius);i;)i=Math.floor(i/2)||void 0,s(a,r.postRadius);for(const o of[8,4,2]){if(a.max<=o)continue;a={min:Math.min(a.min,o),max:o},s(a,r.postRadius)}for(const o of[2,1])r.postRadius>o&&s(a,o);if(a.max>1||r.postRadius>0){const o=Math.min(1,a.max);s({min:o,max:o},0)}return t}function Gi(r,e,t,i,s=0,a=0){if(!Number.isInteger(r)||r<1||!Number.isInteger(e)||e<1)throw new RangeError("Temporal dimensions must be positive integers.");const o=ft(t);let n=1/0;for(const c of o){const u=lt(r,e,c,s,a);if(n=Math.min(n,u),Number.isSafeInteger(u)&&dt(r,e,c,i,s,a)&&(t.memoryBudget===void 0||u<=t.memoryBudget))return Object.freeze({...pt(c),bytes:u})}throw Number.isFinite(n)||(n=0),new RangeError(`Temporal memory budget or device limits cannot fit the minimum plan (${n} bytes).`)}function Ai(r,e,t,i,s,a=0,o=0){const n=ft(t),c=n.findIndex(u=>u.historyRadius.min===i.historyRadius.min&&u.stabilizationRadius===i.stabilizationRadius&&u.historyRadius.max===i.historyRadius.max&&u.postRadius===i.postRadius);if(!(c<0))for(const u of n.slice(c+1)){const l=lt(r,e,u,a,o);if(!(t.mode==="interactive"&&l>=i.bytes)&&Number.isSafeInteger(l)&&dt(r,e,u,s,a,o)&&(t.memoryBudget===void 0||l<=t.memoryBudget))return Object.freeze({...pt(u),bytes:l})}}function pt({historyRadius:r,postRadius:e,stabilizationRadius:t}){return{historyRadius:r,postRadius:e,...t?{stabilizationRadius:t}:{}}}function Te(r){const e=r.denoiser,t=r.mode==="interactive",i=t?qi(r.historyRadius.max):void 0,s=e?.type==="atrous"?{...i,_moments:!0,_specular:e.specular!==!1,_jittered:r.taa}:i,a=at({...r,_accumulateInteractiveAlbedo:!!s?._guideHistory}),o=a?s:s&&{...s,_guideHistory:void 0},n=a?s?._guideHistory:void 0,c=!!o?._moments;return Object.freeze({albedoHistory:a,...n?{guideHistory:Object.freeze({...n})}:{},moments:c,specular:c&&!!o?._specular,jittered:!!o?._jittered,...t?{baseRadius:it(r.historyRadius.max)}:{},trackEmission:r.mode==="offline"||!!i?._movingHistoryWeight,...o?{shader:Object.freeze(o)}:{}})}const ae=new WeakMap;class ht{index;width;height;_temporalFrame=!0;buffers;source;displayLinear;encodedCodes;temporalCoverage;device;presentation;storageWidth;storageHeight;valid=!0;constructor(e,t,i,s,a,o,n,c,u,l=!1){Object.assign(this,{device:e,presentation:t,index:i,width:t.width,height:t.height,storageWidth:s,storageHeight:a,buffers:o,source:n,displayLinear:c,encodedCodes:u,temporalCoverage:l})}async readPixels(e="denoised"){if(!this.valid)throw new Error("This temporal frame is no longer borrowed.");if(e!=="denoised"&&e!=="accumulated")throw new Error(`Unknown temporal pixel kind ${e}.`);const t=this.storageWidth*this.storageHeight*16,i=this.device.createBuffer({size:t,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const s=this.device.createCommandEncoder({label:"Temporal frame readback"});s.copyBufferToBuffer(this.buffers[e],0,i,0,t),this.device.queue.submit([s.finish()]),await i.mapAsync(GPUMapMode.READ);const a=new Float32Array(i.getMappedRange().slice(0));if(e==="denoised"&&this.encodedCodes)for(let o=0;o<a.length;o+=4){for(let n=0;n<3;n++){const c=Math.max(0,Math.min(1,a[o+n]/255));a[o+n]=c<=.04045?c/12.92:((c+.055)/1.055)**2.4}a[o+3]=1}return this.presentation._cropOutput({width:this.storageWidth,height:this.storageHeight,data:a})}finally{i.destroy()}}_buffer(e){if(!this.valid)throw new Error("This temporal frame is no longer borrowed.");return this.buffers[e]}_withPresentation(e){if(!this.valid)throw new Error("This temporal frame is no longer borrowed.");const t=this.presentation.engine.display,i=JSON.stringify(t._snapshotSettings())!==JSON.stringify(this.source.settings),s=!i&&ae.get(this.presentation)===this.source.color;let a;if(!s){ae.delete(this.presentation);const o=t._withSettings(this.source.settings,()=>this.presentation._composeExternalDenoiseInput({width:this.storageWidth,height:this.storageHeight,samples:this.source.samples,color:this.source.color,albedo:this.source.albedo,normal:this.source.normal}));i&&this.displayLinear&&(a=this.source.baseline??o.color)}return t._configure(this.presentation),this.presentation._setExternalDenoisedOutput(this.buffers.denoised,this.displayLinear,this.encodedCodes,a,s,this.temporalCoverage),e(this.presentation)}_release(){this.valid&&(this.valid=!1,this.buffers.denoised.destroy(),this.buffers.accumulated.destroy(),this.source.color.destroy(),this.source.albedo.destroy(),this.source.normal.destroy(),this.source.baseline?.destroy())}}const ki=(r,e=!1)=>`
struct Frame{size:vec2u,samples:u32,guideSlot:u32}
@group(0)@binding(0)var<uniform>frame:Frame;
@group(0)@binding(1)var<storage,read>accumulated:array<vec4f>;
@group(0)@binding(2)var guides:texture_2d_array<f32>;
@group(0)@binding(3)var<storage,read_write>color:array<vec4f>;
@group(0)@binding(4)var<storage,read_write>albedo:array<vec4f>;
@group(0)@binding(5)var<storage,read_write>normal:array<vec4f>;${r?`
@group(0)@binding(6)var<storage,read>windowAlbedo:array<vec4f>;
@group(0)@binding(7)var<storage,read>windowNormal:array<vec4f>;`:e?`
@group(0)@binding(6)var<storage,read>albedoHistory:array<vec2u>;`:""}
@compute@workgroup_size(8,8)fn main(@builtin(global_invocation_id)g:vec3u){
if(any(g.xy>=frame.size)){return;}
let at=vec2i(g.xy);let rgba=accumulated[g.y*frame.size.x+g.x];
let alb=textureLoad(guides,at,i32(${e?"0u":"frame.guideSlot*2u"}),0);${r?"":` let nrm=textureLoad(guides,at,i32(${e?"1u":"frame.guideSlot*2u+1u"}),0);`}
let n=f32(frame.samples);let hit=floor(alb.a*n+0.5);let dst=(frame.size.y-1-g.y)*frame.size.x+g.x;
color[dst]=vec4f(rgba.rgb*select(n,hit,hit>0.0),rgba.a*n);
${r?`
let src=g.y*frame.size.x+g.x;
albedo[dst]=vec4f(windowAlbedo[src].rgb*n,hit);
normal[dst]=vec4f(windowNormal[src].rgb*n,n);`:`${e?`let packed=albedoHistory[(frame.guideSlot*frame.size.y+g.y)*frame.size.x+g.x];
let base=vec3f(unpack2x16float(packed.x),unpack2x16float(packed.y).x);
albedo[dst]=vec4f(base*n,hit);`:"albedo[dst]=vec4f(alb.rgb*n,hit);"}
normal[dst]=vec4f(select(vec3f(0),(nrm.rgb-0.5)*2.0*n,nrm.a>0.0),n);`}
}`,Ci=`
@group(0)@binding(0)var<storage,read>position:array<vec4u>;
struct Counts{values:array<atomic<u32>>}
@group(0)@binding(1)var<storage,read_write>counts:Counts;
@compute@workgroup_size(64)fn main(@builtin(global_invocation_id)g:vec3u,@builtin(workgroup_id)group:vec3u){
if(g.x<arrayLength(&position)&&bitcast<f32>(position[g.x].w)>0.5){atomicAdd(&counts.values[group.x],1u);}
}`,Li=["centerDepth","centerNormal","roughness","motion","id"];function ee(r,e,t,i){const s=r.createBuffer({label:i,size:t,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),a=r.createCommandEncoder({label:i});return a.copyBufferToBuffer(e,0,s,0,t),r.queue.submit([a.finish()]),s}function Mi(r){return typeof GPUOutOfMemoryError<"u"&&r instanceof GPUOutOfMemoryError?!0:typeof r=="object"&&r!==null&&("name"in r&&r.name==="GPUOutOfMemoryError"||"message"in r&&/out of memory/i.test(String(r.message)))}class Bi{get latency(){return et(this.activeOptions)}get usesSpecularSplit(){return this.options.denoiser?.type==="atrous"&&this.options.denoiser.specular!==!1}get useAovRecords(){return this.options.mode==="interactive"&&this.options.denoiser?.type!=="custom"}options;activeOptions;get plan(){return this._plan}_plan;engine;attached;detachRender;history;window;post;sparkle;oidn;atrous;taa;frames=0;pushIndex=0;nextWindow=0;nextPost=0;stability;meshCapacity=0;nextOutput=0;finished=[];lent;disposed=!1;released=!1;operation;preparation;deviceLost=!1;deviceGeneration;watchedDevice;previousFrame;warnedOffset=!1;warnedBudget=!1;accumulated=new Map;spatialOutputs=new Map;epoch=0;epochs=[];lightingRevisions=[];materialRevisionFrames=new Map;globalIndices=[];sampleCounts=[];flatBackground=!1;displaySettings=[];customAovs=new Map;replay=new xi;composePipeline;motionCoveragePipeline;motionCoverageCounts;composeParams;presentationInputs=new Map;sampleTileSize;interactiveWindow;_onSpatialStage;constructor(e,t={}){this.engine=e,this.options=Oi(t),this.activeOptions=this.options,this.interactiveWindow=Te(this.options)}_configureOfflineSampling({tileSize:e}){if(this.assertAlive(),this.attached||this.history||this.options.mode!=="offline"||this.options.accumulateGuides||this.options.memoryBudget!==void 0||!Number.isSafeInteger(e)||e<1)throw new Error("Offline sampling experiments require an unattached offline window without accumulated guides and the default memory budget.");this.sampleTileSize=e}attach(e){if(this.assertAlive(),e.engine!==this.engine)throw new Error("Temporal denoiser and render must use the same engine.");if(this.attached&&this.attached!==e)throw new Error("A temporal denoiser can attach to only one render at a time.");if(this.attached===e)throw new Error("This render is already attached.");if(this.options.taa&&e.region)throw new Error("Preview TAA requires a full-frame render.");e.denoiser&&console.warn("The attached render has its own denoiser; temporal capture ignores that result.");const t=this.usesSpecularSplit,i=this.activeOptions.denoiser?.type==="custom"?this.activeOptions.denoiser.aovs??[]:t?["specularAlbedo"]:[],s=this.options.mode==="offline"?["centerPosition"]:[],a=this.activeOptions.denoiser?.type==="oidn"||this.activeOptions.denoiser?.type==="atrous",o=e._attachTemporal([...new Set([...Li,...s,...i])],C(this.activeOptions)||t,a,this.options.taa);return this.options.taa&&this.frames&&this.epoch++,this.attached=e,this.detachRender=()=>{if(this.attached===e){if(this.operation&&this.operation.kind!=="flush")throw new Error("Cannot detach while a temporal push is active.");o(),this.attached=void 0,this.detachRender=void 0}},this.detachRender}prepare(e){if(!this.disposed&&this.preparation?.render===e&&this.attached===e&&(!this.operation||this.operation.kind==="prepare"))return this.preparation.promise;let t;try{t=this.beginOperation("prepare")}catch(s){return Promise.reject(s)}const i=this.prepareOnce(e,t);return this.preparation={render:e,promise:i},i.catch(()=>{this.preparation?.promise===i&&(this.preparation=void 0)}),i}async prepareOnce(e,t){try{if(this.options.mode!=="interactive"||e!==this.attached||e.region||this.history||this.engine.backend!=="webgpu"||!this.engine.device)throw new Error("Interactive preparation requires a new, attached full-frame WebGPU render.");const{width:i,height:s}=e._temporalCaptureSize(),a=async()=>{for(;!this.disposed&&e._compileSampling()==="compiling";)await new Promise(o=>setTimeout(o,16))};await Promise.all([this.ensureResources(i,s,this.engine._temporalMaterialRevisionEntries.length,e.maxSamples),a()]),this.assertAlive(),await this.replay.ensure(e).catch(()=>{})}finally{t()}}async denoise(e){if(this.assertAlive(),this.options.mode!=="interactive")throw new Error("denoise() is available only in interactive mode; use push() and drain() in offline mode.");const t=this.beginOperation("push");try{this.releaseLent();for(const s of this.finished)s._release();this.finished.length=0,await this.pushLocked(e),this.assertAlive();const i=this.finished.shift();if(!i)throw new Error("The interactive temporal push produced no frame.");return this.lent=i}finally{t()}}async push(e){const t=this.beginOperation("push");try{await this.pushLocked(e)}finally{t()}}async pushLocked(e){if(this.releaseLent(),await this.engine.init(),this.assertAlive(),this.engine.backend!=="webgpu"||!this.engine.device)throw new Error("Temporal denoising requires WebGPU.");if(this.deviceLost||this.deviceGeneration!==void 0&&this.engine._deviceGeneration!==this.deviceGeneration)throw new Error("The WebGPU device was lost; create a new temporal denoiser.");if(e!==this.attached)throw new Error("Temporal push requires the attached render.");if(this.options.taa&&e.region)throw new Error("Preview TAA requires a full-frame render.");if(!e.converged)throw new Error("Temporal push requires a converged render.");if(this.finished.length>=re)throw new Error("Too many finished temporal frames are waiting; drain output before pushing.");this.replay.checkSize(e.width,e.height,this.frames>0);const t=e._temporalMetadata;if(!t.camera)throw new Error("Temporal push requires a completed converge call.");if(this.sampleTileSize!==void 0!==!!t.sampleTiles)throw new Error("The render and temporal window must use the same offline sampling mode.");const s=t.captureWidth??e.width,a=t.captureHeight??e.height,o=this.activeOptions.historyInvalidation==="auto",n=this.activeOptions.mode==="offline",c=o?this.engine._temporalMaterialRevisionEntries:[],u=o&&this.interactiveWindow.trackEmission,l={frameSequence:t.frameSequence,scene:t.scene,cameraSource:t.cameraSource,sceneRevision:t.sceneRevision,lightingRevision:t.lightingRevision,sampleSequenceOffset:t.sampleSequenceOffset,jittered:!!t.jitter,emissions:u?this.engine._temporalEmissions:void 0};if(await this.ensureResources(s,a,c.length,t.samples),this.assertAlive(),s!==this.history.width||a!==this.history.height)throw new Error("Temporal frame dimensions changed within a shot.");await this.replay.ensure(e,t.camera),this.assertAlive();const d=t,p=t.targetCamera??t.camera;if(this.taa&&Z(t.samples)&&!t.jitter)throw new Error("Converge the attached render before capturing a TAA frame.");const f=this.frames;t.sampleTiles&&this.window.setSampleTiles(f,t.sampleTiles);const h=t.samples,v=this.engine.display._snapshotSettings();await e._captureTemporal(async y=>{if(y.width!==s||y.height!==a)throw new Error("Temporal render dimensions changed during capture.");const S=d.projection??p.getProjectionMatrix(t.jitter?t.aspect:y.width/y.height),T=t.jitter?gt(S,t.jitter,y.width,y.height):S,G=be();ke(G,p.transform);const B={viewProjection:d.viewProjection??se(be(),T,G),projection:T,jitter:t.jitter,apertureRadius:d.apertureRadius??yt(p),focusDistance:d.focusDistance??p.focusDistance};if("records"in y){this.history.captureAovRecords(f,B,y,c),this.atrous?.captureSpecular(f,y);return}const x=y.aovs;if(this.activeOptions.denoiser?.type==="custom"){for(const _ of this.activeOptions.denoiser.aovs??[])if(!x[_])throw new Error(`Temporal capture is missing custom denoiser AOV ${_}.`)}if(await this.history.capture(f,B,{color:y.color,albedo:y.albedo,normal:y.normal,centerDepth:x.centerDepth,centerNormal:x.centerNormal,roughness:x.roughness,motion:x.motion,id:x.id},c,y.reflection,y.centerRecords),o&&n&&x.centerPosition&&this.activeOptions.historyRadius.max>0&&wi(this.previousFrame,l)&&this.epochs[f-1]===this.epoch&&await this.cameraCutCoverage(f,x.centerPosition)&&this.epoch++,this.activeOptions.denoiser?.type==="custom"&&this.activeOptions.denoiser.aovs?.length){const _={},$=this.engine.device.createCommandEncoder({label:"Temporal custom denoiser AOV capture"});for(const q of this.activeOptions.denoiser.aovs){const R=x[q];if(!R)throw new Error(`Temporal capture is missing custom denoiser AOV ${q}.`);const U=this.engine.device.createBuffer({label:`Temporal custom ${q} AOV`,size:R.size,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});$.copyBufferToBuffer(R,0,U,0,R.size),_[q]=U}this.engine.device.queue.submit([$.finish()]),this.customAovs.set(f,_)}this.stability?.record(f,this.engine._temporalScene,T,G)},t.frameSequence,this.useAovRecords);const m=zi(this.previousFrame,l,this.activeOptions);(m.cut||this.stability&&f>0&&JSON.stringify(this.displaySettings[f-1])!==JSON.stringify(v))&&this.epoch++,this.previousFrame=m.next,this.lightingRevisions[f]=m.next.lightingRevision,this.stability&&this.stability.lights.add(this.engine._temporalScene.lights,m.next.lightingRevision,l.emissions,m.next.emissionRevision,this.epoch)&&(this.lightingRevisions[f]=this.lightingRevisions[f-1]),m.repeatedOffset&&!this.warnedOffset&&(this.warnedOffset=!0,console.warn("Consecutive temporal frames use the same sampleSequenceOffset; correlated noise will not average out.")),this.activeOptions.postRadius>0&&this.materialRevisionFrames.set(f,new Map(c)),this.frames++,this.globalIndices[f]=this.pushIndex,this.pushIndex++,this.epochs[f]=this.epoch,this.sampleCounts[f]=h,this.displaySettings[f]=v;const g=t.scene?.background;this.flatBackground=Array.isArray(g)&&g[3]>=.99999,this.assertAlive(),await this.process(!1)}async*drain(){for(this.assertAlive();this.finished.length;){const e=this.finished.shift();try{yield e}finally{e._release()}}}async*flush(){const e=this.beginOperation("flush"),t=this.operation;t.running=!1;try{for(this.releaseLent();this.finished.length||this.nextOutput<this.frames;){if(!this.finished.length){t.running=!0;try{await this.process(!0)}finally{t.running=!1,this.settle()}this.assertAlive()}if(!this.finished.length)throw new Error("Temporal flush made no progress.");yield*this.drain(),this.assertAlive()}this.resetShot()}finally{e()}}cut(){this.assertAlive(),this.epoch++}dispose(){this.disposed=!0,this.settle()}beginOperation(e){if(this.assertAlive(),this.operation)throw new Error(this.operation.kind==="flush"?"A temporal flush is already active.":"A temporal push is already active.");const t={kind:e,running:!0};return this.operation=t,()=>{this.operation===t&&(this.operation=void 0),this.settle()}}settle(){if(!(!this.disposed||this.released||this.operation?.running)){this.released=!0,this.detachRender?.(),this.releaseLent();for(const e of this.finished)e._release();this.finished.length=0;for(const e of this.accumulated.values())e.destroy();this.accumulated.clear();for(const e of this.spatialOutputs.values())e.destroy();this.spatialOutputs.clear();for(const e of this.presentationInputs.values())for(const t of Object.values(e))t.destroy();this.presentationInputs.clear();for(const e of this.customAovs.values())for(const t of Object.values(e))t?.destroy();this.customAovs.clear(),this.releaseResources(),this.replay.dispose()}}releaseLent(){this.lent?._release(),this.lent=void 0}assertAlive(){if(this.disposed)throw new Error("Temporal denoiser is disposed.")}revisionMaterialCapacity=0;async ensureResources(e,t,i,s){const a=me(this.activeOptions,s),o=this.options.stabilizationRadius?this.engine._temporalScene?.meshes.length??0:0;if(this.history){if(this.stability&&o>this.meshCapacity){const p=this._plan.bytes+8*(o-this.meshCapacity),f=this.history.device.limits;if(p>(this.options.memoryBudget??1/0)||o*8>Math.min(f.maxBufferSize,f.maxStorageBufferBindingSize))throw new RangeError("Temporal memory budget or device limits cannot fit stationary mesh entries.");this._plan=Object.freeze({...this._plan,bytes:p}),this.meshCapacity=o}const d=Math.max(1,i);if(d>this.revisionMaterialCapacity){const p=d-this.revisionMaterialCapacity,f=this.activeOptions.mode==="offline"?this.activeOptions.postRadius*2+1:this.activeOptions.postRadius+1,h=p*8+(this.activeOptions.postRadius>0?p*f*4:0);if(this.options.memoryBudget!==void 0&&(this._plan?.bytes??0)+h>this.options.memoryBudget)throw new RangeError(`Temporal memory budget cannot fit material revision entries (${(this._plan?.bytes??0)+h} bytes).`);this._plan=Object.freeze({...this._plan,bytes:this._plan.bytes+h}),this.revisionMaterialCapacity=d,await this.post?.ensureMaterialCapacity(i)}if(a&&!this.history.reflections?.eligibility){const p=this.history.endpointEligibilityBytes,f=this._plan.bytes+p,{maxBufferSize:h,maxStorageBufferBindingSize:v}=this.history.device.limits;if(p>Math.min(h,v)||this.options.memoryBudget!==void 0&&f>this.options.memoryBudget)throw new RangeError(`Temporal memory budget or device limits cannot fit reflection endpoint eligibility (${f} bytes).`);await this.window.enableEndpointEligibility(),await this.history.enableEndpointEligibility(),this._plan=Object.freeze({...this._plan,bytes:f})}return}const n=this.engine.device;if(this.deviceGeneration!==void 0&&this.engine._deviceGeneration!==this.deviceGeneration)throw this.deviceLost=!0,new Error("The WebGPU device was lost; create a new temporal denoiser.");this.deviceGeneration??=this.engine._deviceGeneration,this.watchedDevice!==n&&(this.watchedDevice=n,n.lost.then(()=>{this.deviceLost=!0}));const c={...this.options,_meshCount:o,_accumulateInteractiveAlbedo:this.interactiveWindow.albedoHistory};this.meshCapacity=Math.max(1,o);let u=Gi(e,t,c,n.limits,i,s),l=!1;for(;;){this.activeOptions=Object.freeze({...c,stabilizationRadius:u.stabilizationRadius,historyRadius:u.historyRadius,postRadius:u.postRadius}),n.pushErrorScope("out-of-memory");let d;try{await this.allocateResources(e,t,i,a)}catch(v){d=v}let p;try{p=await n.popErrorScope()}catch(v){throw this.releaseResources(),this.activeOptions=this.options,v}const f=p??d;if(!f){this._plan=Object.freeze({...u,bytes:u.bytes+this.window.experimentBytes}),this.revisionMaterialCapacity=Math.max(1,i),!this.warnedBudget&&(u.historyRadius.min!==this.options.historyRadius.min||u.historyRadius.max!==this.options.historyRadius.max||u.postRadius!==this.options.postRadius||u.stabilizationRadius!==this.options.stabilizationRadius)&&(this.warnedBudget=!0,console.warn(`Temporal memory plan reduced to history ${u.historyRadius.min}–${u.historyRadius.max}, post ${u.postRadius}, stabilization ${u.stabilizationRadius??0} (${u.bytes} bytes).`));return}if(this.releaseResources(),!p&&!Mi(f)||l)throw this.activeOptions=this.options,f;const h=Ai(e,t,c,u,n.limits,i,s);if(!h)throw this.activeOptions=this.options,f;l=!0,u=h}}async allocateResources(e,t,i,s){const a=this.engine.device,{historyRadius:o,denoiser:n,mode:c}=this.activeOptions,u=ve(this.activeOptions),{albedoHistory:l}=this.interactiveWindow,{shader:d}=Te(this.activeOptions),p=C(this.activeOptions),f=!!this.attached?._temporalMetadata.projection;if(n?.type==="atrous"){const v=Jt(n.specular!==!1);if(a.limits.maxStorageBuffersPerShaderStage<v)throw new Error(`The atrous temporal denoiser${n.specular!==!1?" with specular":""} requires ${v} storage buffers per shader stage.`)}if(this.history=await ue.create(a,e,t,J(this.activeOptions),ut(this.activeOptions),n?.type==="custom",p,f,s,this.useAovRecords),this.window=await he.create(this.history,o.min!==o.max,u,this.sampleTileSize,f,c==="interactive",o.max,d,!!this.activeOptions.stabilizationRadius),this.activeOptions.postRadius>0){const v=this.activeOptions.mode==="offline"?this.activeOptions.postRadius*2+1:this.activeOptions.postRadius+1,m=this.activeOptions.stabilizationRadius;this.post=await fe.create(this.history,v,i,!!m),m&&(this.stability=await le.create(this.history,m)),this.activeOptions.stabilizeSparkle&&(this.sparkle=await mi(a,p))}if(this.activeOptions.denoiser?.type==="atrous"){const{PreviewAtrousGPU:v}=await xe(async()=>{const{PreviewAtrousGPU:S}=await import("./WGPUPreviewAtrous-DrnrvRMo.js");return{PreviewAtrousGPU:S}},__vite__mapDeps([0,1,2,3,4]),import.meta.url),{iterations:m,strength:g,specular:y}=this.activeOptions.denoiser;this.atrous=await v.create(this.history,this.window,{iterations:m,strength:g,specular:y})}if(this.activeOptions.taa){const{PreviewTaaGPU:v}=await xe(async()=>{const{PreviewTaaGPU:m}=await import("./WGPUPreviewTaa-RxmEDWa-.js");return{PreviewTaaGPU:m}},__vite__mapDeps([5,1,2,3,4]),import.meta.url);this.taa=await v.create(this.history)}if(this.activeOptions.denoiser?.type==="oidn"){const{type:v,...m}=this.activeOptions.denoiser;this.oidn=await bt(this.engine,m)}const h=a.createShaderModule({label:"Temporal composition pack",code:ki(u,l)});if(this.composePipeline=await a.createComputePipelineAsync({layout:"auto",compute:{module:h,entryPoint:"main"}}),c==="offline"){const v=a.createShaderModule({label:"Temporal motion coverage",code:Ci});this.motionCoveragePipeline=await a.createComputePipelineAsync({layout:"auto",compute:{module:v,entryPoint:"main"}}),this.motionCoverageCounts=a.createBuffer({label:"Temporal motion coverage counts",size:Math.ceil(e*t/64)*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})}this.composeParams=a.createBuffer({size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}async spatial(e,t){const i=this.engine.device,s=this.history.bytes,a=i.createBuffer({label:"Temporal spatial output",size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});if(this.oidn){const o=this.activeOptions.denoiser,n=o?.type==="oidn"&&o.hdr!==!1,c=this.composeForOIDN(e,n),u={width:this.history.width,height:this.history.height},l=this.activeOptions.mode==="interactive"&&o?.type==="oidn"?{priority:xt(o)}:void 0;if(n){const d=i.createBuffer({label:"Temporal OIDN HDR output",size:s,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});try{await this.oidn.denoise({...u,...c,output:d},l),this.engine.display._withSettings(this.displaySettings[e],()=>this.replay.target._composeExternalHDRDenoisedOutput(d,c.color,a))}finally{d.destroy()}}else await this.oidn.denoise({...u,...c,output:a},l)}else if(this.atrous)this.atrous.filter(e,t,a);else if(this.activeOptions.denoiser?.type==="custom"){const o=this.history.getCustomGuides(e),n=this.activeOptions.denoiser.denoiser;await this.engine._prepareCustomDenoiser(n,this.history.width,this.history.height);const c=new AbortController;try{await n.denoise({device:i,width:this.history.width,height:this.history.height,color:t,albedo:o.albedo,normal:o.normal,output:a,aovs:this.customAovs.get(e)},{signal:c.signal,schedule:"converged"})}finally{const u=this.customAovs.get(e);if(u){for(const l of Object.values(u))l?.destroy();this.customAovs.delete(e)}}}else{const o=i.createCommandEncoder();o.copyBufferToBuffer(t,0,a,0,s),i.queue.submit([o.finish()])}return a}async cameraCutCoverage(e,t){const i=this.engine.device,s=this.motionCoverageCounts,a=i.createBuffer({label:"Temporal motion coverage readback",size:s.size,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{const o=i.createBindGroup({layout:this.motionCoveragePipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:t}},{binding:1,resource:{buffer:s}}]}),n=i.createCommandEncoder({label:"Temporal motion coverage reduction"});n.clearBuffer(s);const c=n.beginComputePass();c.setPipeline(this.motionCoveragePipeline),c.setBindGroup(0,o),c.dispatchWorkgroups(Math.ceil(t.size/16/64)),c.end(),n.copyBufferToBuffer(s,0,a,0,s.size),i.queue.submit([n.finish()]),await a.mapAsync(GPUMapMode.READ);const u=new Uint32Array(a.getMappedRange().slice(0));let l=0;for(const f of u)l+=f;if(a.unmap(),l===0)return!0;this.engine.device.queue.writeBuffer(this.window.rejects,0,new Uint32Array(16)),await this.window.dispatch(e,e-1,!0,1,this.activeOptions.historyRadius.min,this.activeOptions.historyRadius.max,!1);const p=new Uint32Array(await this.window.read(this.window.rejects,64))[0];return Re(l,p)}finally{a.mapState==="mapped"&&a.unmap(),a.destroy()}}packExternal(e,t){const i=this.engine.device,s=this.history,a=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,o=m=>i.createBuffer({label:"Temporal presentation "+m,size:s.bytes,usage:a}),n={color:o("color"),albedo:o("albedo"),normal:o("normal")};this.presentationInputs.set(e,n);const c=this.sampleCounts[e],u=this.window,l=u.albedoHistory?e%2:s.guideSlot(e);i.queue.writeBuffer(this.composeParams,0,new Uint32Array([s.width,s.height,c,l]));const d=[this.composeParams,t,s.guides,n.color,n.albedo,n.normal],p=u.guides;p&&d.push(p.albedo,p.normal),u.albedoHistory&&d.push(u.albedoHistory);const f=i.createBindGroup({layout:this.composePipeline.getBindGroupLayout(0),entries:d.map((m,g)=>({binding:g,resource:m instanceof GPUBuffer?{buffer:m}:m.createView({dimension:"2d-array"})}))}),h=i.createCommandEncoder({label:"Temporal composition pack"}),v=h.beginComputePass();v.setPipeline(this.composePipeline),v.setBindGroup(0,f),v.dispatchWorkgroups(Math.ceil(s.width/8),Math.ceil(s.height/8)),v.end(),i.queue.submit([h.finish()])}composeForOIDN(e,t){const i=this.presentationInputs.get(e),s=this.sampleCounts[e],a=this.engine.display._withSettings(this.displaySettings[e],()=>this.replay.target._composeExternalDenoiseInput({width:this.history.width,height:this.history.height,samples:s,...i},t));return this.activeOptions.mode==="interactive"&&ae.set(this.replay.target,i.color),a}async process(e){if(!this.history)return;const t=yi(this.frames,{...this.activeOptions,postRadius:0,stabilizationRadius:0},e);for(;this.nextWindow<=t&&!this.disposed;){if(e&&this.finished.length)return;const i=this.nextWindow++,s=this.activeOptions.mode==="interactive"?it(this.activeOptions.historyRadius.max):this.activeOptions.historyRadius.max,a=Ee(i,this.frames,this.activeOptions,ct(this.activeOptions)).filter(m=>this.epochs[m]===this.epochs[i]),{mode:o,historyInvalidation:n,historyRadius:c}=this.activeOptions,u=this.window,l=this.epochs[i],d=o==="interactive"&&n==="auto"&&a[0]===i-1,p=await u.filter(i,a,o==="offline",c.min,s,this.lightingRevisions,d?(m,g)=>{this.window===u&&this.epoch===l&&Re(m,g)&&this.epoch++}:void 0,this.stability?(m,g)=>this.stability.lights.weight(m,g):void 0),f=this.engine.device;this.accumulated.set(i,ee(f,p,this.history.bytes,"Temporal accumulated history")),this.packExternal(i,p),this.activeOptions.denoiser&&this._onSpatialStage?.("denoise");let h=await this.spatial(i,p);const v=this.taa&&Z(this.sampleCounts[i]);if(v){const m=f.createBuffer({label:"Temporal antialiased output",size:this.history.bytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});try{this.taa.resolve(i,l,this.sampleCounts[i],h,m,u.rejects,d,this.flatBackground)}catch(g){throw m.destroy(),g}finally{h.destroy()}h=m}if(this._onSpatialStage?.("temporal"),!this.post)this.spatialOutputs.set(i,h);else try{if(this.taa){const m=this.presentationInputs.get(i),g=f.createBuffer({label:"Temporal TAA display input",size:this.history.bytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST});try{this.engine.display._withSettings(this.displaySettings[i],()=>{const y=this.replay.target._composeExternalDenoiseInput({width:this.history.width,height:this.history.height,samples:this.sampleCounts[i],...m},!0);this.replay.target._composeExternalHDRDenoisedOutput(h,y.color,g,!!v)}),await this.post.setDisplayBuffer(i,g)}finally{g.destroy()}}else await this.post.setDisplayBuffer(i,h)}finally{h.destroy()}await this.publishReady(this.activeOptions.mode==="interactive"?this.nextWindow-1:this.nextWindow-1-this.activeOptions.postRadius)}e&&await this.publishReady(this.nextWindow-1,!0)}async publishReady(e,t=!1){const{postRadius:i}=this.activeOptions,s=this.stability?.radius??0;for(;this.nextPost<=e||t&&this.nextOutput<this.nextPost;){if(this.operation?.kind==="flush"&&this.finished.length)return;if(this.finished.length>=re)throw new Error("Too many finished temporal frames are waiting; drain output before pushing.");const a=this.history.bytes,o=this.engine.device;if(this.nextPost<=e){const d=this.nextPost++;if(this.post){const p=Ee(d,this.nextWindow,this.activeOptions,i).filter(h=>this.epochs[h]===this.epochs[d]),f=await this.post.reconstruct(d,p,this.materialRevisionFrames,this.lightingRevisions,this.stability?.lights);this.sparkle?.filter(this.post,d,f),this.stability?.store(d,this.post.output),this.materialRevisionFrames.delete(d-i)}}if(this.nextOutput+s>=this.nextPost&&(!t||this.nextPost<=e))continue;const n=this.nextOutput++,c=this.stability?this.stability.filter(n,this.nextPost,this.epochs):this.post?ee(o,this.post.output,a,"Temporal finished output"):this.spatialOutputs.get(n);this.spatialOutputs.delete(n);const l={...this.presentationInputs.get(n),samples:this.sampleCounts[n],settings:this.displaySettings[n],baseline:void 0};if(this.activeOptions.mode==="offline"&&this.activeOptions.denoiser?.type==="oidn"){const d=this.engine.display._withSettings(l.settings,()=>this.replay.target._composeExternalDenoiseInput({width:this.history.width,height:this.history.height,samples:l.samples,color:l.color,albedo:l.albedo,normal:l.normal}));l.baseline=ee(o,d.color,a,"Temporal captured presentation baseline")}this.finished.push(new ht(o,this.replay.target,this.globalIndices[n],this.history.width,this.history.height,{denoised:c,accumulated:this.accumulated.get(n)},l,this.activeOptions.denoiser?.type==="oidn"||!!(this.taa&&this.post),this.activeOptions.postRadius>0,!!(this.taa&&!this.post&&Z(l.samples)))),this.accumulated.delete(n),this.presentationInputs.delete(n)}}resetShot(){this.previousFrame=void 0,this.frames=this.nextWindow=this.nextPost=this.nextOutput=this.epoch=0,this.epochs.length=0,this.lightingRevisions.length=0,this.materialRevisionFrames.clear(),this.globalIndices.length=0,this.sampleCounts.length=0,this.displaySettings.length=0;for(const e of this.accumulated.values())e.destroy();this.accumulated.clear();for(const e of this.spatialOutputs.values())e.destroy();this.spatialOutputs.clear();for(const e of this.presentationInputs.values())for(const t of Object.values(e))t.destroy();this.presentationInputs.clear();for(const e of this.customAovs.values())for(const t of Object.values(e))t?.destroy();this.customAovs.clear(),this.releaseResources(),this.replay.dispose(),this.activeOptions=this.options}releaseResources(){this.operation?.kind!=="prepare"&&(this.preparation=void 0),this.sparkle?.dispose(),this.sparkle=void 0,this.oidn?.dispose(),this.oidn=void 0,this.taa?.dispose(),this.taa=void 0,this.atrous?.dispose(),this.atrous=void 0,this.history?.dispose(),this.history=void 0,this.window?.dispose(),this.window=void 0,this.stability?.dispose(),this.stability=void 0,this.post?.dispose(),this.post=void 0,this.composeParams?.destroy(),this.composeParams=void 0,this.composePipeline=void 0,this.motionCoveragePipeline=void 0,this.motionCoverageCounts?.destroy(),this.motionCoverageCounts=void 0,this._plan=void 0,this.revisionMaterialCapacity=0}}const Ki=Object.freeze(Object.defineProperty({__proto__:null,DEFAULT_ATROUS_OPTIONS:O,TemporalDenoiser:Bi,TemporalFrame:ht},Symbol.toStringTag,{value:"Module"}));export{Ve as P,Fi as a,Hi as b,Ni as c,Yi as d,Wi as e,rt as f,Ji as g,Vi as h,ji as p,Ki as t};
