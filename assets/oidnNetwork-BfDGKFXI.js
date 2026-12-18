import{bQ as Vr}from"./mutracer-ByY8xMFu.js";import{r as Fi,a as Hi,D as qr,O as Kr}from"./oidn-DUINY5Um.js";import"./devlog-C8qsP1v-.js";import"./version-C7PFt30-.js";function Qr(n,e){return n.channels===e.channels}const ge=8;class It{autoUpdateOutputBuffer=!0;_label;_device;_outputBuffers={};_pipeline;_bindGroups=[];_needsUpdatePipeline=!0;_needsResizeBuffer=!0;_inputs=[];_outputs=[];_uniforms=[];_uniformBuffers={};_width=10;_height=10;_execWidth;_execHeight;_csCode="";_csMain;_csDefine;_groupOffsets={inputs:0,uniforms:1,outputs:2};constructor(e,t,i){this._label=e,this._device=t,this._csMain=i.csMain,this._csDefine=i.csDefine,this._inputs=i.inputs,this._outputs=i.outputs,this._uniforms=i.uniforms,this.autoUpdateOutputBuffer=i.autoUpdateOutputBuffer??!0,i.uniforms.forEach(r=>{this._uniformBuffers[r.label]=t.createBuffer({label:this._label,size:r.data.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this._device.queue.writeBuffer(this._uniformBuffers[r.label],0,r.data)})}setCSCode({csDefine:e,csMain:t}){this._csDefine=e,this._csMain=t,this._needsUpdatePipeline=!0}setSize(e,t){e=Math.ceil(e),t=Math.ceil(t);const i=e!==this._width||t!==this._height;this._width=e,this._height=t,i&&(this._needsResizeBuffer=!0,this._needsUpdatePipeline=!0)}setExecuteSize(e,t){e=Math.ceil(e),t=Math.ceil(t),this._execWidth=e,this._execHeight=t}setOutputParams(e){this.autoUpdateOutputBuffer&&this._updateOutputBuffers(e),this._needsUpdatePipeline=!0}setOutputBuffers(e){this._outputBuffers=Object.keys(e).reduce((t,i)=>(t[i]={buffer:e[i],params:{channels:4}},t),{})}setUniform(e,t){const i=this._uniformBuffers[e];this._device.queue.writeBuffer(i,0,t)}getOutput(e){return this._needsResizeBuffer&&this.autoUpdateOutputBuffer&&(this._resizeOutputBuffers(),this._needsResizeBuffer=!1),this._outputBuffers[e].buffer}bufferBytes(e=!0){let t=0;for(const i of Object.values(this._uniformBuffers))t+=i.size;if(e)for(const i of Object.values(this._outputBuffers))t+=i.buffer.size;return t}dispose(e=!0){Object.keys(this._uniformBuffers).forEach(t=>{this._uniformBuffers[t].destroy()}),e&&Object.keys(this._outputBuffers).forEach(t=>{this._outputBuffers[t].buffer.destroy()})}_createBuffer(e){const t=this._width*this._height*4*4;return this._device.createBuffer({label:this._label,size:Math.max(t,80),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})}_resizeOutputBuffers(){const e=this._outputBuffers;for(const t in e){const{buffer:i,params:r}=e[t];i.destroy(),e[t].buffer=this._createBuffer(r)}}_updateOutputBuffers(e){const t=this._outputBuffers;for(const i in e){const r=e[i];if(!Qr(r,t[i]?.params||{})){t[i]?.buffer.destroy();const o=this._createBuffer(r);t[i]={buffer:o,params:r}}}}_updatePipeline(e,t){if(!this._needsUpdatePipeline)return;this._needsUpdatePipeline=!1;const i=this._device,r=this._getFullCs(e,t);r!==this._csCode&&(this._csCode=r,this._pipeline=i.createComputePipeline({label:this._label,layout:"auto",compute:{module:i.createShaderModule({label:this._label,code:r}),entryPoint:"main"}}),this._updateBindGroups())}_getFullCs(e,t){const i=this._inputs,r=this._uniforms;let o=0;const s=this._groupOffsets={inputs:0,uniforms:0,outputs:0};return i.length>0&&o++,r.length>0&&(s.uniforms=o,o++),s.outputs=o,`
${i.sort().map((u,p)=>{const c=`@group(${s.inputs}) @binding(${p}) `,l=`in_${u}`;return t[u]==="texture"?`${c} var ${l}: texture_2d<f32>;`:`${c} var<storage, read> ${l}: array<vec${e[u].channels}f>;`}).join(`
`)}
${this._uniforms.map((u,p)=>`@group(${s.uniforms}) @binding(${p}) var<uniform> ${u.label}: ${u.type};`).join(`
`)}

${this._outputs.map((u,p)=>`@group(${s.outputs}) @binding(${p}) var<storage, read_write> out_${u}: array<vec${this._outputBuffers[u].params.channels}f>;`).join(`
`)}
${this._csDefine??""}
@compute @workgroup_size(${ge}, ${ge}, 1)
fn main(@builtin(global_invocation_id) globalId: vec3u) {
${this._csMain}
}
`}_updateBindGroups(){const e=[],t=this._device,i=this._groupOffsets;this._uniforms.length>0&&(e[i.uniforms]=t.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(i.uniforms),entries:this._uniforms.map((r,o)=>({binding:o,resource:{buffer:this._uniformBuffers[r.label]}}))})),this._bindGroups=e}createPass(e,t){this._needsResizeBuffer&&this.autoUpdateOutputBuffer&&(this._resizeOutputBuffers(),this._needsResizeBuffer=!1);const i=this._inputs.reduce((s,a)=>(s[a]=t[a].buffer?"buffer":"texture",s),{});this._updatePipeline(t,i);const r=this._groupOffsets;this._inputs.length>0&&(this._bindGroups[r.inputs]=this._device.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(r.inputs),entries:this._inputs.map((s,a)=>({binding:a,resource:t[s].buffer?{buffer:t[s].buffer}:t[s].texture.createView()}))})),this._bindGroups[r.outputs]=this._device.createBindGroup({label:this._label,layout:this._pipeline.getBindGroupLayout(r.outputs),entries:this._outputs.map((s,a)=>({binding:a,resource:{buffer:this._outputBuffers[s].buffer}}))});const o=e.beginComputePass();o.setPipeline(this._pipeline),this._bindGroups.forEach((s,a)=>{o.setBindGroup(a,s)}),o.dispatchWorkgroups(Math.ceil((this._execWidth??this._width)/ge),Math.ceil((this._execHeight??this._height)/ge),1),o.end()}}const wt=34028234663852886e22;function $t(n,e,t){return Number.isNaN(n)?0:Math.min(Math.max(n,e),t)}const Wt=`
const FLT_MAX = 3.4028234663852886e38;
fn sanitize(v: vec3f, lo: f32, hi: f32) -> vec3f {
  let bits = bitcast<vec3u>(v);
  let magnitude = bits & vec3u(0x7fffffffu);
  let negative = (bits & vec3u(0x80000000u)) != vec3u(0u);
  let infinite = select(vec3f(hi), vec3f(lo), negative);
  let clamped = select(clamp(v, vec3f(lo), vec3f(hi)), infinite, magnitude == vec3u(0x7f800000u));
  return select(clamped, vec3f(0.0), magnitude > vec3u(0x7f800000u));
}
`,xi=1412.83765,bi=1.64593172,ki=.431384981,Pi=-.00294139609,Si=.192653254,Bi=.00626026094,Ti=.998620152,Rn=15794576e-13,Nn=.0322087631,Xn=.00223151711,Yn=.370974749,Gn=65504,Fn=qn(Gn),Hn=1/Fn,jn=Fn,Ht=Math.log(Gn+1),Vn=1/Ht;function qn(n){return n<=Rn?xi*n:n<=Nn?bi*Math.pow(n,ki)+Pi:Si*Math.log(n+Bi)+Ti}function Zr(n){return n<=Xn?n/xi:n<=Yn?Math.pow((n-Pi)/bi,1/ki):Math.exp((n-Ti)/Si)-Bi}function Jr(n,e){return e==="log"?Math.log(n+1)*Vn:qn(n)*Hn}function eo(n,e){return e==="log"?Math.exp(n*Ht)-1:Zr(n*jn)}function to({data:n,channels:e,inputScale:t,transfer:i="pu"}){const r=new Float32Array(n);for(let o=0;o<r.length;o+=e)for(let s=0;s<3;s++)r[o+s]=Jr($t(r[o+s]*t,0,wt),i);return r}function io({data:n,channels:e,inputScale:t,transfer:i="pu"}){const r=new Float32Array(n),o=1/t;for(let s=0;s<r.length;s+=e)for(let a=0;a<3;a++)r[s+a]=eo($t(r[s+a],0,wt),i)*o;return r}function no({data:n,channels:e}){let t=0;for(let s=0;s<n.length;s+=e){const a=$t(n[s],0,wt),u=$t(n[s+1],0,wt),p=$t(n[s+2],0,wt),c=.212671*a+.71516*u+.072169*p;t+=Math.log2(c+1e-4)}const i=n.length/e,r=t/i;return .18/Math.pow(2,r)}const Kn=`
const a = ${xi};
const b = ${bi};
const c = ${ki};
const d = ${Pi};
const e = ${Si};
const f = ${Bi};
const g = ${Ti};
const y0 =${Rn};
const y1 =${Nn};
const x0 =${Xn};
const x1 =${Yn};

const normScale = ${Hn};
const rcpNormScale = ${jn};
`;function Qn(n){return`
${Kn}
const logXMax = ${Ht};
const logNormScale = ${Vn};
${n==="log"?"fn HDRForward(y: f32) -> f32 { return log(y + 1.0) * logNormScale; }":`fn HDRForward(y: f32) -> f32 {
  if (y <= y0) { return a * y * normScale; }
  else if (y <= y1) { return (b * pow(y, c) + d) * normScale; }
  else { return (e * log(y + f) + g) * normScale; }
}`}`}function Zn(n){return`
${Kn}
const logXMax = ${Ht};
${n==="log"?"fn HDRInverse(x: f32) -> f32 { return exp(x * logXMax) - 1.0; }":`fn HDRInverse(x: f32) -> f32 {
  let y = x * rcpNormScale;
  if (y <= x0) { return y / a; }
  else if (y <= x1) { return pow((y - d) / b, 1 / c); }
  else { return exp((y - g) / e) - f; }
}`}
`}class ci{x;y;width;height;constructor(e,t,i,r){this.x=e,this.y=t,this.width=i,this.height=r}}function Jn(n,e,t){return e?"let color = sanitize(vec3f(1.0 - col.a), 0.0, 1.0);":n?`let scaled = sanitize(col.rgb * ${t}, 0.0, FLT_MAX);
let color = vec3f(HDRForward(scaled.r), HDRForward(scaled.g), HDRForward(scaled.b));`:"let color = sanitize(col.rgb, 0.0, 1.0);"}function er(n,e){return`
// The network output may contain negative values or NaNs.
let denoised = sanitize(col.rgb, 0.0, ${n&&!e?"FLT_MAX":"1.0"});
if (${e}) {
  out_color[outIdx] = vec4f(raw.rgb, 1.0 - denoised.r);
}
else if (${n}) {
  out_color[outIdx] = vec4f(
    vec3f(HDRInverse(denoised.r), HDRInverse(denoised.g), HDRInverse(denoised.b)) / inputScale,
    // Pick the alpha
    raw.a
  );
}
else {
  out_color[outIdx] = vec4f(denoised, raw.a);
}
`}function ji(n,e,t=!1){return`
${Zn(e)}
${Wt}
struct Params {
  width: u32, networkWidth: u32, firstRow: u32, rows: u32, sourceRow: u32, inputScale: f32,
  outputX: u32, sourceX: u32, outputWidth: u32,
}
@group(0) @binding(0) var<storage, read> in_color: array<vec4f>;
@group(0) @binding(1) var<storage, read> in_raw: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> out_color: array<vec4f>;
@group(0) @binding(3) var<uniform> params: Params;

@compute @workgroup_size(${ge}, ${ge})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  if (gid.x >= params.outputWidth || gid.y >= params.rows) { return; }
  let row = gid.y + params.firstRow;
  let x = gid.x + params.outputX;
  let inIdx = (row - params.sourceRow) * params.networkWidth + x - params.sourceX;
  let outIdx = row * params.width + x;
  let col = in_color[inIdx];
  let raw = in_raw[outIdx];
  let inputScale = params.inputScale;
  ${er(n,t)}
}
`}function li(n,e,t,i,r=!1){const o=["color","albedo","normal"].slice(0,e),s=o.flatMap(p=>["r","g","b"].map(c=>`${p}.${c}`)),a=Math.ceil(s.length/4),u=n==="fp16"?"vec4<f16>":"vec4f";return`
${n==="fp16"?"enable f16;":""}
${Qn(i)}
${Wt}
struct Params {
  imageSize: vec2i,
  tileSize: vec2i,
  tileOffset: vec2i,
  inputScale: f32,
}
${o.map((p,c)=>`@group(0) @binding(${c}) var<storage, read> in_${p}: array<vec4f>;`).join(`
`)}
@group(0) @binding(${o.length}) var<storage, read_write> outData: array<${u}>;
@group(0) @binding(${o.length+1}) var<uniform> params: Params;

@compute @workgroup_size(${ge}, ${ge})
fn main(@builtin(global_invocation_id) gid: vec3u) {
  let xy = vec2i(gid.xy);
  if (any(xy >= params.tileSize)) { return; }
  let outIdx = (xy.y * params.tileSize.x + xy.x) * ${a};
  let position = xy + params.tileOffset;
  if (any(position < vec2i(0)) || any(position >= params.imageSize)) {
${Array.from({length:a},(p,c)=>`outData[outIdx + ${c}] = ${u}(0.0);`).join(`
    `)}
return;
  }
  let inIdx = position.y * params.imageSize.x + position.x;
  let col = in_color[inIdx];
  ${Jn(t,r,"params.inputScale")}
  ${o.slice(1).map(p=>`let ${p} = sanitize(in_${p}[inIdx].rgb, 0.0, 1.0);`).join(`
  `)}
  ${Array.from({length:a},(p,c)=>{const l=[0,1,2,3].map(d=>s[c*4+d]??"0.0");return`outData[outIdx + ${c}] = ${u}(vec4f(${l.join(", ")}));`}).join(`
  `)}
}`}const Vi=32;class ro{_device;_isHDR;_hdrTransfer;_inputPassAux;_inputPassColor;_outputPass;_copyPass;_packedInputPipelines=new Map;_packedInputUniform;_inputScale=1;_isInputTexture;_denoiseAlpha;constructor(e,t,i="pu"){this._device=e,this._isHDR=t,this._hdrTransfer=i;const r=[{label:"inputScale",type:"f32",data:new Float32Array([1])},{label:"inputSize",type:"vec2i",data:new Int32Array(2)},{label:"outputSize",type:"vec2i",data:new Int32Array(2)},{label:"inputOffset",type:"vec2i",data:new Int32Array(2)}];this._inputPassAux=new It("inputPassAux",this._device,{inputs:["color","albedo","normal"],outputs:["color","albedo","normal"],uniforms:r,csDefine:"",csMain:""}),this._inputPassColor=new It("inputPassColor",this._device,{inputs:["color"],outputs:["color"],uniforms:r,csDefine:"",csMain:""}),this._outputPass=new It("outputPass",this._device,{inputs:["color","raw"],outputs:["color"],uniforms:[{label:"inputScale",type:"f32",data:new Float32Array([1])},{label:"inputSize",type:"vec2i",data:new Int32Array(2)},{label:"outputSize",type:"vec2i",data:new Int32Array(2)},{label:"imageSize",type:"vec2i",data:new Int32Array(2)},{label:"inputOffset",type:"vec2i",data:new Int32Array(2)},{label:"outputOffset",type:"vec2i",data:new Int32Array(2)}],csDefine:"",csMain:""}),this._copyPass=new It("copyPass",this._device,{inputs:["color"],outputs:["color"],autoUpdateOutputBuffer:!1,uniforms:[{label:"size",type:"vec2i",data:new Int32Array(2)}],csMain:`
if (any(globalId.xy >= vec2u(size))) {
  return;
}
let outIdx = i32(globalId.x + globalId.y * u32(size.x));
out_color[outIdx] = textureLoad(in_color, globalId.xy, 0);
`}),this._inputPassAux.setOutputParams({color:{channels:3},albedo:{channels:3},normal:{channels:3}}),this._inputPassColor.setOutputParams({color:{channels:3}}),this._outputPass.setOutputParams({color:{channels:4}})}_updatePasses(e,t=!1){if(this._isInputTexture===e&&this._denoiseAlpha===t)return;this._isInputTexture=e,this._denoiseAlpha=t;const i=this._isHDR,r=Qn(this._hdrTransfer)+Wt;function o(u){return e?`textureLoad(in_${u}, vec2u(inputPosition), 0)`:`in_${u}[inIdx]`}function s(u){return`
let x = i32(globalId.x);
let y = i32(globalId.y);
if (x >= outputSize.x || y >= outputSize.y) {
  return;
}
let outIdx = y * outputSize.x + x;
let inputPosition = vec2i(x, y) + inputOffset;
// Padding is zero in network space, including when denoising inverted alpha.
if (any(inputPosition < vec2i(0)) || any(inputPosition >= inputSize)) {
  ${u.map(c=>`out_${c}[outIdx] = vec3f(0.0);`).join(`
  `)}
  return;
}
`}const a=`
let inIdx = inputPosition.y * inputSize.x + inputPosition.x;
let col = ${o("color")};

${Jn(i,t,"inputScale")}
out_color[outIdx] = color;
`;this._inputPassAux.setCSCode({csDefine:r,csMain:`
${s(["color","albedo","normal"])}
${a}
let alb = ${o("albedo")};
let nor = ${o("normal")};
// Normals arrive [0, 1]-encoded, so OIDN's [-1, 1] clamp becomes [0, 1].
out_normal[outIdx] = sanitize(nor.rgb, 0.0, 1.0);
out_albedo[outIdx] = sanitize(alb.rgb, 0.0, 1.0);
  `}),this._inputPassColor.setCSCode({csDefine:r,csMain:`
${s(["color"])}
${a}
`}),this._outputPass.setCSCode({csDefine:Zn(this._hdrTransfer)+Wt,csMain:`
let x = i32(globalId.x);
let y = i32(globalId.y);
if (x >= outputSize.x || y >= outputSize.y) {
  return;
}
let inIdx = (y + inputOffset.y) * inputSize.x + x + inputOffset.x;
let outIdx = (y + outputOffset.y) * imageSize.x + x + outputOffset.x;
let col = in_color[inIdx];
let raw = ${e?"textureLoad(in_raw, globalId.xy + vec2u(outputOffset), 0)":"in_raw[outIdx]"};

${er(i,t)}
`})}setInputScale(e){if(e===this._inputScale)return;this._inputScale=e;const t=new Float32Array([e]);this._inputPassAux.setUniform("inputScale",t),this._inputPassColor.setUniform("inputScale",t),this._outputPass.setUniform("inputScale",t)}setImageSize(e,t){this._outputPass.setUniform("imageSize",new Int32Array([e,t])),this._outputPass.setSize(e,t),this._copyPass.setSize(e,t),this._copyPass.setUniform("size",new Int32Array([e,t]))}setInputTile(e){const t=new Int32Array([e.width,e.height]);this._outputPass.setUniform("inputSize",t)}setOutputTile(e,t){const i=this._outputPass,r=new Int32Array([e.width,e.height]),o=e.x-t.x,s=e.y-t.y;i.setUniform("outputSize",r),i.setUniform("inputOffset",new Int32Array([o,s])),i.setUniform("outputOffset",new Int32Array([e.x,e.y])),i.setExecuteSize(r[0],r[1])}forward(e,t,i,r,o,s,a,u){const p=r instanceof GPUTexture;this._updatePasses(p,a);const c=o&&s?this._inputPassAux:this._inputPassColor;c.setUniform("inputSize",new Int32Array([e,t])),c.setUniform("inputOffset",new Int32Array([i.x,i.y])),c.setUniform("outputSize",new Int32Array([i.width,i.height])),c.setSize(i.width,i.height);const l=u??this._device.createCommandEncoder();function d(h){return h instanceof GPUTexture?{texture:h,channels:4}:{buffer:h,channels:4}}return o&&s?this._inputPassAux.createPass(l,{color:d(r),albedo:d(o),normal:d(s)}):this._inputPassColor.createPass(l,{color:d(r)}),u||this._device.queue.submit([l.finish()]),o&&s?{color:this._inputPassAux.getOutput("color"),albedo:this._inputPassAux.getOutput("albedo"),normal:this._inputPassAux.getOutput("normal")}:{color:this._inputPassColor.getOutput("color")}}forwardPacked(e,t,i,r,o,s,a,u=!1){const p=this._device;this._updatePasses(!1,u);const c=`${r}/${t.length}/${u}`;let l=this._packedInputPipelines.get(c);if(!l){const m=li(r,t.length,this._isHDR,this._hdrTransfer,u);l=p.createComputePipeline({label:"oidn/forward-packed",layout:"auto",compute:{module:p.createShaderModule({code:m}),entryPoint:"main"}}),this._packedInputPipelines.set(c,l)}const d=this._packedInputUniform??=p.createBuffer({label:"oidn/forward-packed/params",size:Vi,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),h=new ArrayBuffer(Vi);new Int32Array(h,0,6).set([o,s,a.width,a.height,a.x,a.y]),new Float32Array(h,24,1)[0]=this._inputScale,p.queue.writeBuffer(d,0,h);const f=p.createBindGroup({layout:l.getBindGroupLayout(0),entries:[...t,i,d].map((m,$)=>({binding:$,resource:{buffer:m}}))}),g=e.beginComputePass({label:"oidn/forward-packed"});g.setPipeline(l),g.setBindGroup(0,f),g.dispatchWorkgroups(Math.ceil(a.width/ge),Math.ceil(a.height/ge)),g.end()}inverse(e,t,i){const r=this._device,o=i??r.createCommandEncoder(),s=this._outputPass;return s.createPass(o,{color:{buffer:e,channels:4},raw:t instanceof GPUBuffer?{buffer:t,channels:4}:{texture:t,channels:4}}),i||this._device.queue.submit([o.finish()]),s.getOutput("color")}copyInputDataToOutput(e,t){const i=t??this._device.createCommandEncoder(),o=this._outputPass.getOutput("color"),s=this._copyPass;e instanceof GPUTexture?(s.setOutputBuffers({color:o}),s.createPass(i,{color:{texture:e,channels:4}})):i.copyBufferToBuffer(e,0,o,0,o.size),t||this._device.queue.submit([i.finish()])}bufferBytes(){return this._inputPassAux.bufferBytes()+this._inputPassColor.bufferBytes()+this._outputPass.bufferBytes()+this._copyPass.bufferBytes(!1)+(this._packedInputUniform?.size??0)}dispose(){this._packedInputUniform?.destroy(),this._packedInputPipelines.clear(),this._outputPass.dispose(),this._inputPassAux.dispose(),this._inputPassColor.dispose(),this._copyPass.dispose(!1)}}const oo=256,so=432,ao=16,uo=16,K=16;function Me(n,e){return Math.ceil(n/e)*e}function Ii(n,e){return Math.floor(n/e)*e}function pi(n,e,t){const i=Math.round(t*n/e),r=Math.round((t+1)*n/e);return{start:i,end:r}}function qe(n,e,t,i=0){const r=Ii(n,K),o=Me(e,K),s=Me(t,K),a=Math.max(i,o-r),u=Math.min(r,s-a);return{start:u,end:u+a}}function qi(n){n.sort((r,o)=>r-o);const e=n[n.length-1];let t=e,i=e*n.length;for(let r=1;r<n.length;r++){const o=n[r-1],s=o*r+e*(n.length-r);s<i&&(t=o,i=s)}return{smaller:t,largest:e,total:i}}function Mi(n,e,t,i){if(!Number.isInteger(n)||n<=0||!Number.isInteger(e)||e<=0)throw new Error("Tile grid dimensions must be positive integers");if(!Number.isFinite(t)||t<=0)throw new Error("Maximum tile size must be positive");if(!Number.isFinite(i)||i<0)throw new Error("Tile overlap must be non-negative");const r=Math.max(K,Ii(t,K)),o=Me(i,K),s=Math.max(1,Math.ceil(n/r)),a=Math.max(1,Math.ceil(e/r)),u=[];let p=0,c=0;for(let f=0;f<a;f++){const g=pi(e,a,f);for(let m=0;m<s;m++){const $=pi(n,s,m),y={start:m===0?$.start:Math.max(0,$.start-o),end:m===s-1?$.end:Math.min(n,$.end+o)},v={start:f===0?g.start:Math.max(0,g.start-o),end:f===a-1?g.end:Math.min(e,g.end+o)},w=qe(y.start,y.end,n),x=qe(v.start,v.end,e),_={x:$.start,y:g.start,width:$.end-$.start,height:g.end-g.start},b={x:w.start,y:x.start,width:w.end-w.start,height:x.end-x.start};p=Math.max(p,_.width),c=Math.max(c,_.height),u.push({column:m,row:f,input:b,output:_})}}const l=()=>new Set(u.map(({input:f})=>`${f.width}x${f.height}`));if(l().size>2){const f=qi(u.slice(0,s).map(({input:v})=>v.width)),g=qi(u.filter(({column:v})=>v===0).map(({input:v})=>v.height)),m=f.largest*s*g.total,$=g.largest*a*f.total,y=m<=$;for(const{input:v}of u){const w=y||v.width>f.smaller?f.largest:f.smaller,x=!y||v.height>g.smaller?g.largest:g.smaller,_=qe(v.x,v.x+v.width,n,w),b=qe(v.y,v.y+v.height,e,x);v.x=_.start,v.width=_.end-_.start,v.y=b.start,v.height=b.end-b.start}}const d=l(),h=u.reduce((f,{input:g})=>f+g.width*g.height,0);return{columns:s,rows:a,overlap:o,maxOutputWidth:p,maxOutputHeight:c,inputPixelCount:h,inputShapeCount:d.size,tiles:u}}function tr(n){return Me(n/2,K)}function co(n,e,t){const i=Me(t,K),r=Array.from({length:e},(a,u)=>{const p=pi(n,e,u),c=u===0?p.start:Math.max(0,p.start-i),l=u===e-1?p.end:Math.min(n,p.end+i);return{output:p,input:qe(c,l,n)}}),o=Math.max(...r.map(({input:a})=>a.end-a.start)),s=r.map(({output:a,input:u})=>({inputX:qe(u.start,u.end,n,o).start,outputX:a.start,outputWidth:a.end-a.start}));return{inputWidth:o,overlap:e>1?i:0,windows:s}}function ei(n,e,t){return Math.min(Math.max(n,e),t)}function lo(n,e){const t=[...n].sort((i,r)=>i-r);return t[Math.ceil(t.length*e)-1]}class Ki{enabled;maxTileSize;minTileSize;targetTileTimeMs;_tileSize;_adjustmentStep;_smoothedTileTimeMs;_completeExecutionsSinceChange=0;constructor(e,t=!0){const i=typeof t=="object"?t:{};this.enabled=t!==!1,this.maxTileSize=Math.max(K,Ii(e,K)),this.minTileSize=ei(Me(i.minTileSize??oo,K),K,this.maxTileSize),this.targetTileTimeMs=Math.max(1,i.targetTileTimeMs??ao),this._adjustmentStep=Math.max(K,Me(i.adjustmentStep??uo,K)),this._tileSize=this.enabled?ei(Me(i.initialTileSize??so,K),this.minTileSize,this.maxTileSize):this.maxTileSize}get tileSize(){return this._tileSize}observe(e){if(!this.enabled||e.length===0)return!1;const t=e.filter(s=>Number.isFinite(s)&&s>=0);if(t.length===0)return!1;const i=t.length>=3?t.slice(1):t,r=lo(i,.75);if(this._smoothedTileTimeMs=this._smoothedTileTimeMs===void 0?r:this._smoothedTileTimeMs*.65+r*.35,this._completeExecutionsSinceChange++,this._completeExecutionsSinceChange<2)return!1;let o=this._tileSize;return this._smoothedTileTimeMs>this.targetTileTimeMs*1.25?o-=this._adjustmentStep:this._smoothedTileTimeMs<this.targetTileTimeMs*.65&&(o+=this._adjustmentStep),o=ei(Me(o,K),this.minTileSize,this.maxTileSize),o===this._tileSize?!1:(this._tileSize=o,this._smoothedTileTimeMs=void 0,this._completeExecutionsSinceChange=0,!0)}}const Qi=256*1024*1024,po=16*1024,ho=1.2;function jt(n){return[...new Map(n.tiles.map(({input:e})=>[`${e.width}x${e.height}`,{width:e.width,height:e.height}])).values()]}function Zi(n){return Math.max(...jt(n).map(({width:e,height:t})=>e*t))}class fo{width;height;_tileTimePerPixel;_recentRates=[];_active;_candidates;_allocationPixelLimit=1/0;_ranWholeTile=!1;constructor(e,t){this.width=e,this.height=t}get hasWarmTimings(){return this._recentRates.length>=2}observe(e,t,i=!1){e.tiles.length===1&&(this._ranWholeTile=!0);const r=this._candidates?.find(u=>u.plan===e);if((r!==this._active||i)&&(this._active=r,this._recentRates.length=0),i){this._tileTimePerPixel=void 0;return}const o=t.length>=3?1:0,s=t.slice(o).map((u,p)=>{const{input:c}=e.tiles[o+p];return u/(c.width*c.height)}).filter(u=>Number.isFinite(u)&&u>0).sort((u,p)=>u-p);if(!s.length)return;const a=s[Math.ceil(s.length*.75)-1];this._recentRates.push(a),this._recentRates.length>3&&this._recentRates.shift(),this._tileTimePerPixel=this._tileTimePerPixel===void 0?a:this._tileTimePerPixel*.65+a*.35}rejectAllocation(e){this._allocationPixelLimit=Math.min(this._allocationPixelLimit,Zi(e)-1)}select(e,t,i,r,o,s,a=!1){const u=this._tileTimePerPixel;if(e.tiles.length<=1)return;const{_recentRates:p,_active:c}=this,l=({plan:m,largestPixels:$})=>$<=this._allocationPixelLimit&&m.tiles.length<e.tiles.length&&m.inputPixelCount<e.inputPixelCount,d=c&&l(c);if(u===void 0||!this.hasWarmTimings)return d?c.plan:void 0;const h=this._candidates??=this._buildCandidates(e.overlap,t,r,o,s),f=Math.max(u,...p.slice(-2)),g=h.find(m=>{const $=a&&!this._ranWholeTile&&m.plan.tiles.length===1;return l(m)&&m.largestPixels*f*($?1:ho)<=i});return d&&(p.length<3||u*c.largestPixels<=i||p.some(m=>m*c.largestPixels<=i))?g&&h.indexOf(g)<h.indexOf(c)?g.plan:c.plan:g?.plan}_buildCandidates(e,t,i,r,o){const{width:s,height:a}=this,u=Math.min(i.maxStorageBufferBindingSize,i.maxBufferSize),p=i.maxComputeWorkgroupsPerDimension,c=Math.max(80,s*a*16),l=c+r+po,d=[];if(c>u||l>=Qi)return d;const h=m=>Math.ceil(m/K)*K,f=new Map;let g=h(Math.max(s,a));for(;g>t;){const m=Mi(s,a,g,e);if(g=h(Math.max(s/m.columns,a/m.rows))-K,Math.ceil(Math.max(m.maxOutputWidth,m.maxOutputHeight)/ge)>p)continue;let y=l,v=!0;for(const w of jt(m)){const x=`${w.width}x${w.height}`;f.has(x)||f.set(x,o(w.width,w.height));const _=f.get(x);if(!_||_.largestStorageBuffer>u||_.maxWorkgroups>p||Math.ceil(Math.max(w.width,w.height)/ge)>p){v=!1;break}y+=_.bytes}v&&y<=Qi&&d.push({plan:m,largestPixels:Zi(m),bytes:y})}return d.sort((m,$)=>m.plan.inputPixelCount-$.plan.inputPixelCount||m.plan.tiles.length-$.plan.tiles.length||m.bytes-$.bytes)}}function z(n,e){return{op:"conv2d",id:n,input:e,weight:`${n}.weight`,bias:`${n}.bias`,activation:"relu",padding:"same"}}function Oe(n,e){return{op:"maxPool2d",id:n,input:e,size:2,stride:2,padding:"same"}}function Ue(n,e){return{op:"upsample2d",id:n,input:e,scale:2,mode:"nearest"}}function ze(n,e,t){return{op:"concat",id:n,inputs:[e,t],axis:"channels"}}const ir={schemaVersion:1,id:"oidn-unet-small-v1",family:"oidn-unet-small",input:"input",output:"dec_conv0",receptiveField:174,nodes:[z("enc_conv0","input"),z("enc_conv1","enc_conv0"),Oe("pool1","enc_conv1"),z("enc_conv2","pool1"),Oe("pool2","enc_conv2"),z("enc_conv3","pool2"),Oe("pool3","enc_conv3"),z("enc_conv4","pool3"),Oe("pool4","enc_conv4"),z("enc_conv5a","pool4"),z("enc_conv5b","enc_conv5a"),Ue("up4","enc_conv5b"),ze("concat4","up4","pool3"),z("dec_conv4a","concat4"),z("dec_conv4b","dec_conv4a"),Ue("up3","dec_conv4b"),ze("concat3","up3","pool2"),z("dec_conv3a","concat3"),z("dec_conv3b","dec_conv3a"),Ue("up2","dec_conv3b"),ze("concat2","up2","pool1"),z("dec_conv2a","concat2"),z("dec_conv2b","dec_conv2a"),Ue("up1","dec_conv2b"),ze("concat1","up1","input"),z("dec_conv1a","concat1"),z("dec_conv1b","dec_conv1a"),z("dec_conv0","dec_conv1b")]},Ci={schemaVersion:1,id:"oidn-unet-large-v1",family:"oidn-unet-large",input:"input",output:"dec_conv1c",receptiveField:202,nodes:[z("enc_conv1a","input"),z("enc_conv1b","enc_conv1a"),Oe("pool1","enc_conv1b"),z("enc_conv2a","pool1"),z("enc_conv2b","enc_conv2a"),Oe("pool2","enc_conv2b"),z("enc_conv3a","pool2"),z("enc_conv3b","enc_conv3a"),Oe("pool3","enc_conv3b"),z("enc_conv4a","pool3"),z("enc_conv4b","enc_conv4a"),Oe("pool4","enc_conv4b"),z("enc_conv5a","pool4"),z("enc_conv5b","enc_conv5a"),Ue("up4","enc_conv5b"),ze("concat4","up4","pool3"),z("dec_conv4a","concat4"),z("dec_conv4b","dec_conv4a"),Ue("up3","dec_conv4b"),ze("concat3","up3","pool2"),z("dec_conv3a","concat3"),z("dec_conv3b","dec_conv3a"),Ue("up2","dec_conv3b"),ze("concat2","up2","pool1"),z("dec_conv2a","concat2"),z("dec_conv2b","dec_conv2a"),Ue("up1","dec_conv2b"),ze("concat1","up1","input"),z("dec_conv1a","concat1"),z("dec_conv1b","dec_conv1a"),z("dec_conv1c","dec_conv1b")]},go=[ir,Ci];function nr(n){const e=new Set;for(const t of n.nodes)t.op==="conv2d"&&(e.add(t.weight),e.add(t.bias));return e}function Ji(n){return n.desc.getByteSize()}function rr(n){return[...n].sort().join(", ")}function or(n,e=go){const t=e.filter(i=>{const r=nr(i);return[...r].some(o=>!n.has(o))?!1:i.allowAdditionalTensors===!0||[...n.keys()].every(o=>r.has(o))});if(t.length===1)return t[0];throw t.length>1?new Error(`Ambiguous OIDN model topology: ${t.map(i=>i.id).join(", ")}`):new Error(`Unsupported OIDN model topology. TZA tensors: ${rr([...n.keys()])}`)}function en(n,e,t){const i=n.get(e);if(!i)throw new Error(`Model ${t} is missing tensor ${e}`);if(i.data.byteLength!==Ji(i))throw new Error(`Tensor ${e} has ${i.data.byteLength} bytes, expected ${Ji(i)}`);return i}function mo(n,e=or(n)){if(e.schemaVersion!==1)throw new Error(`Unsupported model descriptor schema ${e.schemaVersion}`);const t=nr(e);if(!e.allowAdditionalTensors){const l=[...n.keys()].filter(d=>!t.has(d));if(l.length>0)throw new Error(`Model ${e.id} has unexpected tensors: ${rr(l)}`)}const i=new Map,r=new Map,o=new Map,s=new Set([e.input]);let a,u;const p=(l,d)=>{const h=i.get(l);if(h===void 0)throw new Error(`Model ${e.id} node ${d} reads unknown or forward value ${l}`);return h};for(const l of e.nodes){if(s.has(l.id))throw new Error(`Model ${e.id} produces duplicate value ${l.id}`);if(l.op==="conv2d"){const d=en(n,l.weight,e.id),h=en(n,l.bias,e.id),f=d.desc.dims;if(d.desc.layout!=="oihw"||f.length!==4)throw new Error(`Tensor ${l.weight} must use OIHW layout`);if(f[2]!==3||f[3]!==3)throw new Error(`Tensor ${l.weight} must use a 3x3 kernel`);if(h.desc.layout!=="x"||h.desc.dims.length!==1)throw new Error(`Tensor ${l.bias} must be a one-dimensional bias`);if(h.desc.dims[0]!==f[0])throw new Error(`Tensor ${l.bias} has ${h.desc.dims[0]} channels, expected ${f[0]}`);if(d.desc.dataType!==h.desc.dataType)throw new Error(`Weight and bias dtype differ for ${l.id}`);if(u&&u!==d.desc.dataType)throw new Error(`Mixed tensor dtypes are not supported by model ${e.id}`);u=d.desc.dataType,l.input===e.input&&a===void 0&&(a=f[1],i.set(e.input,a));const g=p(l.input,l.id);if(g!==f[1])throw new Error(`Tensor ${l.weight} expects ${f[1]} input channels, but ${l.input} provides ${g}`);i.set(l.id,f[0]),r.set(l.id,{weight:d,bias:h,inputChannels:f[1],outputChannels:f[0],kernelHeight:f[2],kernelWidth:f[3]}),o.set(l.id,{inputChannels:f[1],outputChannels:f[0]})}else if(l.op==="concat"){if(l.inputs.length<2)throw new Error(`Concat ${l.id} requires at least two inputs`);const d=l.inputs.reduce((h,f)=>h+p(f,l.id),0);i.set(l.id,d)}else i.set(l.id,p(l.input,l.id));s.add(l.id)}if(a===void 0||u===void 0)throw new Error(`Model ${e.id} has no convolution reading its input`);const c=i.get(e.output);if(c===void 0)throw new Error(`Model ${e.id} output ${e.output} is not produced`);if(c!==3)throw new Error(`Model ${e.id} must produce 3 channels, got ${c}`);return{spec:e,inputChannels:a,outputChannels:c,tensorDataType:u,channelsByValue:i,convChannels:o,convTensors:r}}function _o(n){return n.op==="concat"?n.inputs:[n.input]}function wo(n){const e=new Map;for(const t of n.nodes)for(const i of _o(t)){const r=e.get(i)??[];r.push(t),e.set(i,r)}return e}function ti(n,e,t){const i=n.get(e);if(!(i===void 0||i.length!==1||i[0].op!==t))return i[0]}function Lt(n,e={}){const t=n.spec,i=wo(t),r=new Map(t.nodes.map(c=>[c.id,c])),o=new Set,s=new Map;let a=0,u=0;if(e.fuseConvPool!==!1)for(const c of t.nodes){if(c.op!=="conv2d"||c.activation!=="relu")continue;const l=ti(i,c.id,"maxPool2d");!l||l.op!=="maxPool2d"||l.size!==2||l.stride!==2||e.fuseConvPoolLayers&&!e.fuseConvPoolLayers.has(c.id)||(o.add(c.id),s.set(l.id,{op:"fusedConvReluMaxPool2d",id:l.id,input:c.input,conv:c,pool:l}),a++)}if(e.fuseUpsampleConcatConv!==!1)for(const c of t.nodes){if(c.op!=="conv2d")continue;const l=r.get(c.input);if(l?.op!=="concat"||l.inputs.length!==2||ti(i,l.id,"conv2d")?.id!==c.id)continue;const d=n.channelsByValue.get(l.inputs[0]);if(d===void 0||d%4!==0)continue;const h=l.inputs.map(g=>{const m=r.get(g);return m?.op==="upsample2d"&&m.scale===2&&m.mode==="nearest"&&ti(i,m.id,"concat")?.id===l.id?{value:m.input,upsample:m}:{value:g}});if(h.filter(g=>g.upsample).length===1){o.add(l.id);for(const g of l.inputs){const m=r.get(g);m?.op==="upsample2d"&&o.add(m.id)}s.set(c.id,{op:"fusedUpsampleConcatConv2d",id:c.id,inputs:h,conv:c}),u++}}const p=[];for(const c of t.nodes){const l=s.get(c.id);l?p.push(l):o.has(c.id)||p.push(c)}return{spec:t,nodes:p,fusions:{convPool:a,upsampleConcatConv:u}}}function $o(n){return n.op==="concat"?n.inputs:n.op==="fusedUpsampleConcatConv2d"?n.inputs.map(e=>e.value):[n.input]}function tn(n,e){return n.width===e.width&&n.height===e.height}function di(n,e,t,i){if(!Number.isInteger(e)||e<=0||!Number.isInteger(t)||t<=0)throw new Error(`Invalid model input size ${e}x${t}`);const r=Lt(n,i),o={width:e,height:t,channels:n.inputChannels},s=new Map([[n.spec.input,o]]),a=[],u=(l,d)=>{const h=s.get(l);if(!h)throw new Error(`Planned node ${d} reads missing value ${l}`);return h};for(const l of r.nodes){let d;if(l.op==="conv2d"){const h=u(l.input,l.id);d={width:h.width,height:h.height,channels:n.convChannels.get(l.id).outputChannels}}else if(l.op==="maxPool2d"){const h=u(l.input,l.id);d={width:Math.ceil(h.width/2),height:Math.ceil(h.height/2),channels:h.channels}}else if(l.op==="upsample2d"){const h=u(l.input,l.id);d={width:h.width*2,height:h.height*2,channels:h.channels}}else if(l.op==="concat"){const h=l.inputs.map(f=>u(f,l.id));if(h.some(f=>!tn(f,h[0])))throw new Error(`Concat ${l.id} has mismatched spatial shapes`);d={width:h[0].width,height:h[0].height,channels:h.reduce((f,g)=>f+g.channels,0)}}else if(l.op==="fusedConvReluMaxPool2d"){const h=u(l.input,l.id);d={width:Math.ceil(h.width/2),height:Math.ceil(h.height/2),channels:n.convChannels.get(l.conv.id).outputChannels}}else{const h=l.inputs.map(f=>{const g=u(f.value,l.id);return f.upsample?{...g,width:g.width*2,height:g.height*2}:g});if(h.some(f=>!tn(f,h[0])))throw new Error(`Fused decoder ${l.id} has mismatched spatial shapes`);d={width:h[0].width,height:h[0].height,channels:n.convChannels.get(l.conv.id).outputChannels}}s.set(l.id,d),a.push(d)}const p=new Map;r.nodes.forEach((l,d)=>{for(const h of $o(l))p.set(h,d)}),p.set(n.spec.output,r.nodes.length);const c=r.nodes.map((l,d)=>({node:l,outputShape:a[d],lastUse:p.get(l.id)??d}));return{...r,inputShape:o,valueShapes:s,plannedNodes:c}}const nn=[256,128,64,32,16,8,4,1],ii=448*1024*1024,rn=256*1024,yo=4,on=64;function sr(n,e){const t=e.rows.end-e.rows.start;if(!e.node)return 25e6+t*n.image.inputShape.width*32;const{node:i,outputShape:r}=e.node,o=p=>Math.ceil(n.image.valueShapes.get(p).channels/4)*4,s=Math.ceil(r.channels/4)*4;let a;i.op==="fusedUpsampleConcatConv2d"?a=i.inputs.reduce((p,{value:c,upsample:l})=>p+o(c)*(l?4:9),0):a=o(Pt(i)[0])*(i.op==="maxPool2d"?1:9);const u=i.op==="fusedConvReluMaxPool2d"?i.pool.stride**2:1;return 25e6+t*r.width*s*a*u}function vo(n,e){const t=n.jobs.flatMap(i=>{if(!i.node)return[i];const{start:r,end:o}=i.rows,s=o-r,a=sr(n,i),u=Math.max(1,Math.floor(s*3e9/a)),c=e&&i.stage>=1&&i.stage<=3?Math.min(u,Math.ceil(i.node.outputShape.height/2)):u;if(c>=s)return[i];const l=Math.max(1,c-c%2),d=[];for(let h=r;h<o;h+=l)d.push({...i,rows:{start:h,end:Math.min(o,h+l)}});return d});return{...n,jobs:t}}function Pt(n){switch(n.op){case"fusedUpsampleConcatConv2d":return n.inputs.map(({value:e})=>e);case"conv2d":case"fusedConvReluMaxPool2d":case"maxPool2d":return[n.input];default:throw new Error(`Unsupported layered operator ${n.op}`)}}function xo(n,e){const t=(i,r)=>({start:i-1,end:r+1});switch(n.op){case"conv2d":return[t(e.start,e.end)];case"maxPool2d":return[{start:e.start*n.stride,end:(e.end-1)*n.stride+n.size}];case"fusedConvReluMaxPool2d":return[t(e.start*n.pool.stride,(e.end-1)*n.pool.stride+n.pool.size)];case"fusedUpsampleConcatConv2d":{const{start:i,end:r}=t(e.start,e.end);return n.inputs.map(({upsample:o})=>o?{start:Math.floor(i/o.scale),end:Math.ceil(r/o.scale)}:{start:i,end:r})}default:throw new Error(`Unsupported layered operator ${n.op}`)}}function bo(n,e,t){const i=new Map([[e.at(-1).node.id,t]]);for(const{node:r}of e.toReversed()){const o=xo(r,i.get(r.id));Pt(r).forEach((s,a)=>{const{start:u,end:p}=o[a],c=i.get(s);i.set(s,{start:Math.max(0,Math.min(u,c?.start??u)),end:Math.min(n.valueShapes.get(s).height,Math.max(p,c?.end??p))})})}return i}function ar(n){const e=n.plannedNodes,t=n.inputShape.width,i=d=>e.findIndex(({outputShape:h})=>h.width*d===t),r=d=>e.findLastIndex(({outputShape:h})=>h.width*d===t),o=i(2),s=i(4),a=r(4),u=r(2);if(!(0<o&&o<s&&s<a&&a<u&&u<e.length-1))return;const p=[e.slice(0,o+1),e.slice(o+1,s+1),e.slice(s+1,a+1),e.slice(a+1,u+1),e.slice(u+1)],c=p.map(d=>d.at(-1).node.id),l=[[],[c[0]],[c[1]],[c[0],c[2]],[c[3]]];for(const[d,h]of p.entries()){const f=new Set([...l[d],...d===0||d===4?[n.spec.input]:[]]);for(const{node:g}of h){if(!Pt(g).every(m=>f.has(m)))return;f.add(g.id)}}return p}function ur(n,e,t,i){const r=n.width*e*Math.ceil(n.channels/4)*4*t;return Math.ceil(r/i)*i}function ko(n,e){const t=ar(n);if(t)return[0,2,3].reduce((i,r)=>{const{outputShape:o}=t[r].at(-1);return i+ur(o,o.height,2,e)},0)}function sn(n,e,t,i){const r=[...t].sort((s,a)=>a[1]-s[1]),o=new Map;i&&o.set(i,{offset:0,size:t.get(i)});for(const[s,a]of r){if(s===i)continue;const u=e.get(s),p=[...o].filter(([l])=>{const d=e.get(l);return d.first<=u.last&&d.last>=u.first}).map(([,l])=>l).sort((l,d)=>l.offset-d.offset);let c=0;for(const l of p){if(c+a<=l.offset)break;c=Math.max(c,l.offset+l.size)}o.set(s,{offset:c,size:a})}for(const[s,a]of o)n.set(s,a);return Math.max(0,...[...o.values()].map(({offset:s,size:a})=>s+a))}function Po(n,e,t,i,r,o=[{inputX:0,outputX:0,outputWidth:e}],s=0){const a=ar(n);if(!a)return;const u=a.map(S=>S.at(-1).node.id),p=new Map,c=new Map,l=Array.from({length:a.length},()=>new Map),d=new Map,h=[];let f=0;const g=(S,C)=>{const ie=n.valueShapes.get(S);return ur(ie,C??ie.height,S===n.spec.output?4:2,r)},m=new Set(u.slice(0,-1));for(const S of m)p.set(S,g(S));const $=S=>{const C=c.get(S);C?C.last=h.length:c.set(S,{first:h.length,last:h.length})},y=S=>{for(const C of S.inputs)$(C.surface);S.output&&$(S.output.surface),h.push(S)};for(const[S,C]of a.entries()){const ie=S!==2,A=S===1||S===3,ee=S===0||S===4,ne=C.at(-1).outputShape.height,be=ie?Math.max(1,Math.floor(i*ne/n.inputShape.height)):ne,Ae=[];for(let ue=0;ue<ne;ue+=be)Ae.push(bo(n,C,{start:ue,end:Math.min(ue+be,ne)}));const De=new Map;if(A)for(const{node:ue}of C.slice(0,-1)){const U=Math.max(...Ae.map(L=>{const{start:W,end:X}=L.get(ue.id);return X-W}))+2;De.set(ue.id,U),l[S].set(ue.id,g(ue.id,U))}const Re=new Map;for(const[ue,U]of Ae.entries()){const L=W=>{if(m.has(W))return{surface:W,origin:0,ring:0};const X=De.get(W);if(X)return{surface:W,origin:0,ring:X};const me=U.get(W),Ee=`${S}/${ue}/${W}`;return l[S].set(Ee,g(W,me.end-me.start)),{surface:Ee,origin:me.start,ring:0}};if(ee){const W=U.get(n.spec.input);y({kind:"pack",column:0,stage:S,rows:W,inputs:[],output:L(n.spec.input)}),f+=(W.end-W.start)*n.inputShape.width}for(const W of C){const{node:X}=W,{start:me,end:Ee}=U.get(X.id),lt=A?Math.max(me,Re.get(X.id)??0):me;lt!==Ee&&(y({kind:"network",column:0,stage:S,node:W,rows:{start:lt,end:Ee},inputs:Pt(X).map(L),output:L(X.id)}),Re.set(X.id,Ee))}if(S===4){const{start:W,end:X}=U.get(n.spec.output);W<t&&y({kind:"output",column:0,stage:S,rows:{start:W,end:Math.min(X,t)},inputs:[L(n.spec.output)]})}}}const[v,w,x,_]=u,b=p.get(v),B=p.get(x),P=p.get(_),T=p.get(w);l[1].set(w,T),l[2].set(w,T);const I=l.map((S,C)=>{if(C===1||C===3)return[...S.values()].reduce((A,ee)=>A+ee,0);if(C===2)return sn(d,c,S,w);const ie=new Map;for(const[A,ee]of S){const $e=A.split("/",2).join("/");let ne=ie.get($e);ne||ie.set($e,ne=new Map),ne.set(A,ee)}return Math.max(...[...ie.values()].map(A=>sn(d,c,A)))}),k=Math.max(b+I[0],b+I[1],b+B+I[2],b+B+P+I[3],P+I[4]);d.set(v,{size:b,offset:k-b}),d.set(x,{size:B,offset:k-b-B}),d.set(_,{size:P,offset:0});let M=T;for(const[S,C]of l[1])S!==w&&(d.set(S,{size:C,offset:M}),M+=C);M=P;for(const[S,C]of l[3])d.set(S,{size:C,offset:M}),M+=C;for(const S of l[4].keys())d.get(S).offset+=P;const O=Math.max(80,e*t*16),J=Math.max(O,...[...d.values()].map(({size:S})=>S));return{image:n,columns:o,overlap:s,surfaces:d,arenaBytes:k,outputBytes:O,largestBinding:J,band:i,jobs:o.flatMap((S,C)=>h.map(ie=>({...ie,column:C}))),inputPixelCount:f*o.length}}const So=1e-9,Bo=1.2,To=8;class Io{_rates=new Map;_rate(e){const t=this._rates.get(e);if(!t?.length)return So;const i=t.toSorted((r,o)=>r-o);return i[Math.ceil(i.length*.75)-1]}next(e,t,i){let r=t,o=0;const s=new Map;for(;r<e.length;){const{stage:a,work:u}=e[r],p=s.get(a)??this._rate(a),c=p*u;if(r>t&&(o+c)*Bo>i)break;o+=c,s.set(a,p),r++}return{end:r,expected:o,stageRates:s}}observe(e,t){if(!(t>0&&Number.isFinite(t)))return;const i=Math.max(.25,Math.min(4,t/e.expected));for(const[r,o]of e.stageRates){const s=o*i;let a=this._rates.get(r);a||this._rates.set(r,a=[]),a.push(s),a.length>To&&a.shift()}}}function Z(n){return n?.arena?"read_write":"read"}function ot(n){return n?.rows?`
  firstRow: u32, endRow: u32, inputOrigin0: u32, inputOrigin1: u32,
  outputOrigin: u32, inputRing0: u32, inputRing1: u32, outputRing: u32,`:""}function cr(n,e,t,i){switch(e){case"image":return n;case"window":return`(${n} - params.${t})`;case"ring":return`(${n} % params.${i})`}}function st(n,e,t=0){const i=n?.rows;return i?cr(e,i.inputs[t],`inputOrigin${t}`,`inputRing${t}`):e}function Fe(n,e){const t=n?.rows;return t?cr(e,t.output,"outputOrigin","outputRing"):e}function lr(n){const e=n?.rows;return(n?.arena?"arena/":"")+(e?`rows/${e.inputs.join("+")}/${e.output}/`:"")}const Mo={arena:!0};function an({origin:n,ring:e}){return e?"ring":n?"window":"image"}function Co(n,e){const{start:t,end:i}=n.rows;return t===0&&i===e&&n.inputs.every(({origin:r,ring:o})=>!r&&!o)&&n.output.origin===0&&n.output.ring===0}function Ao(n){return{arena:!0,rows:{inputs:n.inputs.map(an),output:an(n.output)}}}function Eo(n,e,t,i){const{start:r,end:o}=t.rows,s=o-r;switch(n.kind){case"gemm":return[Math.ceil(i.width*s/n.width),e[1],e[2]];case"subpixel":{const a=Math.ceil(o/2)-Math.floor(r/2);return[Math.ceil(Math.ceil(i.width/2)*a/n.width),e[1],e[2]]}case"quad-decoder":case"quad":return[e[0],Math.ceil((s+r%2)/n.height),1];case"quad-pool":return[e[0],Math.ceil(s*2/n.height),1];case"pool":case"rgb":return[e[0],Math.ceil(s/8),e[2]]}}const dt=n=>Math.ceil(n.channels/4),un=(n,e)=>[Math.ceil(n/8),Math.ceil(e/8),1],ht=4096;class Oo{_resources;_queries=[];_resolve;_readback;_indices=new Map;constructor(e,t,i){this._resources=t;for(const[o,s]of i.entries()){const a=s.node?.node;if(!a)continue;const u=a.op==="fusedConvReluMaxPool2d"?`${a.conv.id}+${a.id}`:a.id;this._indices.set(o,{index:this._indices.size*2,id:u})}const r=this._indices.size*2;try{for(let o=0;o<r;o+=ht)this._queries.push(t.track("gpu-query-set",e.createQuerySet({type:"timestamp",count:Math.min(ht,r-o)})));this._resolve=t.track("gpu-buffer",e.createBuffer({size:r*8,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC})),this._readback=t.track("gpu-buffer",e.createBuffer({size:r*8,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}))}catch(o){throw this.dispose(),o}}writes(e){const t=this._indices.get(e);if(!t)return;const i=t.index%ht;return{querySet:this._queries[Math.floor(t.index/ht)],beginningOfPassWriteIndex:i,endOfPassWriteIndex:i+1}}resolve(e){for(const[t,i]of this._queries.entries())e.resolveQuerySet(i,0,i.count,this._resolve,t*ht*8);e.copyBufferToBuffer(this._resolve,0,this._readback,0,this._readback.size)}async read(){await this._readback.mapAsync(GPUMapMode.READ);const e=new BigUint64Array(this._readback.getMappedRange()),t=new Map;for(const{index:r,id:o}of this._indices.values()){const s=Number(e[r+1]-e[r])/1e6;t.set(o,(t.get(o)??0)+s)}const i=[...t].map(([r,o])=>({id:r,durationMs:o}));return{totalMs:i.reduce((r,o)=>r+o.durationMs,0),layers:i}}dispose(){const{_resolve:e,_readback:t}=this;t?.mapState==="mapped"&&t.unmap();for(const i of this._queries)this._resources.release("gpu-query-set",i,()=>i.destroy());e&&this._resources.release("gpu-buffer",e,()=>e.destroy()),t&&this._resources.release("gpu-buffer",t,()=>t.destroy())}}class Qe{_device;_resources;plan;width;height;output;_jobs;_arena;_params;_pacing=new Io;_work;_lastBindings;_lastAlpha=!1;_inputScale=1;_disposed=!1;static describe(e,t,i,r,o,s,a){const u=e.image.inputShape.channels/3,p={key:`rows/pack/${u}/${r}/${o}`,code:li("fp16",u,r,o)},c={key:`${p.key}/alpha`,code:li("fp16",u,r,o,!0)},l={key:`rows/output/${r}/${o}`,code:ji(r,o)},d={key:`${l.key}/alpha`,code:ji(r,o,!0)},h=new Map,f=new Map,g=($,y,v)=>{const w=`${lr(v)}${y.spec.key}`;let x=f.get(w);return x||(x=a($,v),f.set(w,x)),x},m=[];for(const $ of e.jobs){const{rows:{start:y,end:v}}=$,w=e.image.inputShape.width,{inputX:x,outputX:_,outputWidth:b}=e.columns[$.column];if($.kind==="pack"){m.push({job:$,pipeline:p,alpha:c,groups:un(w,v-y),params:[t,i,w,v-y,x,y,0],scaleWord:6});continue}if($.kind==="output"){m.push({job:$,pipeline:l,alpha:d,groups:un(b,v-y),params:[t,w,y,v-y,$.inputs[0].origin,0,_,x,b],scaleWord:5});continue}const{node:B,outputShape:P}=$.node;let T=h.get(B.id);T||(T=s(B,P),h.set(B.id,T));const[I,k]=Pt(B).map(J=>e.image.valueShapes.get(J));let M;if(k?M=[P.width,P.height,dt(P),dt(I)+dt(k),I.width,I.height,k.width,k.height]:(M=[I.width,I.height,P.width,P.height],B.op!=="maxPool2d"&&!T.spec.quad&&M.push(dt(I)),T.spec.quad||M.push(dt(P))),Co($,P.height)){m.push({job:$,pipeline:g(B,T,Mo),groups:T.dispatch,params:M,node:T});continue}const O=g(B,T,Ao($));m.push({job:$,pipeline:O,groups:Eo(O.rowTile,T.dispatch,$,P),params:[y,v,$.inputs[0].origin,$.inputs[1]?.origin??0,$.output.origin,$.inputs[0].ring,$.inputs[1]?.ring??0,$.output.ring,...M],node:T})}return m}static uniformStride(e){return Math.ceil(64/e.minUniformBufferOffsetAlignment)*e.minUniformBufferOffsetAlignment}constructor(e,t,i,r,o,s,a,u){this._device=e,this._resources=t,this.plan=i,this.width=r,this.height=o,this.output=s,this._work=i.jobs.map(l=>({stage:l.stage,work:sr(i,l)})),this._arena=t.track("gpu-buffer",e.createBuffer({label:"oidn/rows/activations",size:i.arenaBytes,usage:GPUBufferUsage.STORAGE}));const p=Qe.uniformStride(e.limits);let c;try{this._params=c=t.track("gpu-buffer",e.createBuffer({label:"oidn/rows/params",size:p*a.length,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,mappedAtCreation:!0}));const l=c.getMappedRange(),d=new Uint32Array(l),h=new Float32Array(l);for(const[f,g]of a.entries())d.set(g.params,f*p/4),g.scaleWord!==void 0&&(h[f*p/4+g.scaleWord]=this._inputScale);c.unmap(),this._jobs=a.map((f,g)=>{const{job:m}=f,$=m.inputs.map(({surface:_})=>this._binding(_));f.node?.weights&&f.node.bias&&$.push({buffer:f.node.weights},{buffer:f.node.bias}),m.output&&$.push(this._binding(m.output.surface)),$.push({buffer:this._params,offset:g*p,size:Math.ceil(f.params.length/4)*16});const y=u.get(f.pipeline.key),v=f.alpha&&u.get(f.alpha.key),w=$.map((_,b)=>({resource:_,binding:b})),x=m.kind==="network"?this._bindings(y,w):void 0;return{spec:f,pipeline:y,alphaPipeline:v,inputs:w,group:x}})}catch(l){throw t.release("gpu-buffer",c,()=>c.destroy()),t.release("gpu-buffer",this._arena,()=>this._arena.destroy()),l}}_binding(e){return{buffer:this._arena,...this.plan.surfaces.get(e)}}_bindings(e,t){return this._device.createBindGroup({layout:e.getBindGroupLayout(0),entries:t})}createProfile(){return new Oo(this._device,this._resources,this.plan.jobs)}setInputScale(e){if(e===this._inputScale)return;this._inputScale=e;const t=Qe.uniformStride(this._device.limits),i=new Float32Array([e]);for(const[r,{spec:o}]of this._jobs.entries())o.scaleWord!==void 0&&this._device.queue.writeBuffer(this._params,r*t+o.scaleWord*4,i)}nextBatch(e,t){return this._pacing.next(this._work,e,t)}observeBatch(e,t){this._pacing.observe(e,t)}_pipeline(e,t){return t?e.alphaPipeline??e.pipeline:e.pipeline}submit(e,t,i,r,o,s){if(this._disposed)throw new Error("Layered OIDN workspace is disposed");if(!this._lastBindings||o!==this._lastAlpha||e.some((u,p)=>this._lastBindings[p]!==u)){for(const u of this._jobs){if(u.spec.job.kind==="network")continue;const p=u.spec.job.kind==="pack"?[...e.map(c=>({buffer:c})),...u.inputs.map(({resource:c})=>c)]:[u.inputs[0].resource,{buffer:e[0]},{buffer:this.output},u.inputs[1].resource];u.group=this._bindings(this._pipeline(u,o),p.map((c,l)=>({resource:c,binding:l})))}this._lastBindings=[...e],this._lastAlpha=o}const a=this._device.createCommandEncoder({label:"oidn/rows"});r&&a.copyBufferToBuffer(e[0],0,this.output,0,this.width*this.height*16);for(let u=t;u<i;u++){const p=this._jobs[u],{spec:c,group:l}=p,d=this._pipeline(p,o),h=c.job.node?.node.id??c.job.kind,f=a.beginComputePass({label:`oidn/rows/${h}`,timestampWrites:s?.writes(u)});f.setPipeline(d),f.setBindGroup(0,l),f.dispatchWorkgroups(...c.groups),f.end()}i===this._jobs.length&&s?.resolve(a),this._device.queue.submit([a.finish()])}get bytes(){return this._params.size+this._arena.size+this.output.size}dispose(){this._disposed=!0;for(const e of[this._params,this._arena,this.output])this._resources.release("gpu-buffer",e,()=>e.destroy());this._lastBindings=void 0}}const ae={MAP_READ:1,MAP_WRITE:2,COPY_SRC:4,COPY_DST:8,INDEX:16,VERTEX:32,UNIFORM:64,STORAGE:128,INDIRECT:256,QUERY_RESOLVE:512},cn={READ:1,WRITE:2};class pr{_stats=new Map;track(e,t){let i=this._stats.get(e);return i||(i={created:0,destroyed:0,live:0,peakLive:0,resources:new Set},this._stats.set(e,i)),i.resources.has(t)||(i.resources.add(t),i.created++,i.live++,i.peakLive=Math.max(i.peakLive,i.live)),t}release(e,t,i){if(!t)return!1;const r=this._stats.get(e);if(!r?.resources.delete(t))return!1;try{i()}finally{r.destroyed++,r.live--}return!0}snapshot(e=0){let t=0,i=0,r=0,o=0;const s={};for(const[a,u]of this._stats){const p={created:u.created,destroyed:u.destroyed,live:u.live,peakLive:u.peakLive};s[a]=p,t+=p.live,i+=p.created,r+=p.destroyed,o+=p.peakLive}return{live:t,created:i,destroyed:r,peakLive:o,pending:e,byKind:s}}}const Pe=8,Xe=Pe+2,dr=9;function ln(n,e,t=!1){const i=n==="fp16"?2:4,r=Xe*Xe*e,o=t?dr*e*4:0;return(r+o)*4*i}function Uo(n){return n==="fp16"?"vec4<f16>":"vec4<f32>"}function zo(n){return n==="fp16"?`enable f16;
`:""}function Wo(n,e,t){const i=r=>`${t}[weightBase + ${r}u]`;return n==="fp16"?`
        let inputValue = vec4<f16>(${e});
        var partial = vec4<f16>(0.0h);
        partial = fma(${i(0)}, vec4<f16>(inputValue.x), partial);
        partial = fma(${i(1)}, vec4<f16>(inputValue.y), partial);
        partial = fma(${i(2)}, vec4<f16>(inputValue.z), partial);
        partial = fma(${i(3)}, vec4<f16>(inputValue.w), partial);
        acc += vec4<f32>(partial);
`:`
        let inputValue = vec4<f32>(${e});
        acc = fma(vec4<f32>(${i(0)}), vec4<f32>(inputValue.x), acc);
        acc = fma(vec4<f32>(${i(1)}), vec4<f32>(inputValue.y), acc);
        acc = fma(vec4<f32>(${i(2)}), vec4<f32>(inputValue.z), acc);
        acc = fma(vec4<f32>(${i(3)}), vec4<f32>(inputValue.w), acc);
`}function Lo(n,e,t,i=!1,r){if(!Number.isInteger(t)||t<1)throw new Error(`Final RGB shader requires positive input blocks, got ${t}`);const o=Uo(n),s="vec4<f32>",a=Xe*Xe*t,u=dr*t*4,p=e==="relu"?"max(acc, vec4<f32>(0.0))":"acc",c=Wo(n,"inputTile[patchBase + inputBlock]",i?"weightTile":"weights"),l=r?.rows!==void 0,d=l?"(gid.y + params.firstRow)":"gid.y";return`${zo(n)}
struct Params {${ot(r)}
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, ${Z(r)}> inputData: array<${o}>;
@group(0) @binding(1) var<storage, read> weights: array<${o}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${s}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${o}, ${a}>;
${i?`var<workgroup> weightTile: array<${o}, ${u}>;`:""}

@compute @workgroup_size(${Pe}, ${Pe}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(global_invocation_id) gid: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear = localId.y * ${Pe}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${a}u;
    loadIndex += ${Pe*Pe}u
  ) {
    let tilePixel = loadIndex / ${t}u;
    let inputBlock = loadIndex % ${t}u;
    let tileX = tilePixel % ${Xe}u;
    let tileY = tilePixel / ${Xe}u;
    let inputX = i32(workgroupId.x * ${Pe}u + tileX) - 1;
    let inputY = i32(workgroupId.y * ${Pe}u + tileY${l?" + params.firstRow":""}) - 1;
    var value = ${o}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (${st(r,"u32(inputY)")} * params.inputWidth + u32(inputX)) *
        ${t}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputTile[loadIndex] = value;
  }

${i?`  for (
    var loadIndex = localLinear;
    loadIndex < ${u}u;
    loadIndex += ${Pe*Pe}u
  ) {
    weightTile[loadIndex] = weights[loadIndex];
  }

`:""}  // Out-of-range invocations must reach this barrier before returning.
  workgroupBarrier();

  let outputInBounds =
    gid.x < params.outputWidth &&
    ${d} < params.${l?"endRow":"outputHeight"} &&
    gid.z < params.outputBlocks;
  if (!outputInBounds) {
    return;
  }

  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(${d}) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) {
      continue;
    }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) {
        continue;
      }
      let patchBase =
        ((localId.y + ky) * ${Xe}u + localId.x + kx) *
        ${t}u;
      for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
        let weightBase =
          ((ky * 3u + kx) * ${t}u + inputBlock) * 4u;
        ${c}
      }
    }
  }

  let outputIndex =
    (${Fe(r,d)} * params.outputWidth + gid.x) * 1u + gid.z;
  outputData[outputIndex] = ${p};
}
`}const re=8,xt=8,Q=8,_e=Q+2;function Ai(n,e){return Math.ceil(n/e)*e}function F(n){return Math.ceil(n/4)}function j(n){return n==="fp16"?"vec4<f16>":"vec4<f32>"}function xe(n){return n==="fp16"?`enable f16;
`:""}function de(n,e){return e==="fp16"?`vec4<f16>(${n})`:n}function we(n,e){return e==="relu"?`max(${n}, vec4<f32>(0.0))`:n}function St(n,e,t){return t==="fp32"?`
let inputValue = vec4<f32>(${n});
let weightBase = ${e};
acc = fma(vec4<f32>(weights[weightBase]), vec4<f32>(inputValue.x), acc);
acc = fma(vec4<f32>(weights[weightBase + 1u]), vec4<f32>(inputValue.y), acc);
acc = fma(vec4<f32>(weights[weightBase + 2u]), vec4<f32>(inputValue.z), acc);
acc = fma(vec4<f32>(weights[weightBase + 3u]), vec4<f32>(inputValue.w), acc);
`:`
let inputValue = vec4<f16>(${n});
let weightBase = ${e};
var partial = vec4<f16>(0.0h);
partial = fma(weights[weightBase], vec4<f16>(inputValue.x), partial);
partial = fma(weights[weightBase + 1u], vec4<f16>(inputValue.y), partial);
partial = fma(weights[weightBase + 2u], vec4<f16>(inputValue.z), partial);
partial = fma(weights[weightBase + 3u], vec4<f16>(inputValue.w), partial);
acc += vec4<f32>(partial);
`}function Do(n,e,t){const i=t==="fp16"?"vec4<f16>":"vec4<f32>",r=t==="fp16"?`var partial = vec4<f16>(0.0h);
partial = fma(subgroupBroadcast(weights[weightBase], 0u), ${i}(inputValue.x), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), ${i}(inputValue.y), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), ${i}(inputValue.z), partial);
partial = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), ${i}(inputValue.w), partial);
acc += vec4<f32>(partial);`:`acc = fma(subgroupBroadcast(weights[weightBase], 0u), vec4<f32>(inputValue.x), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 1u], 0u), vec4<f32>(inputValue.y), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 2u], 0u), vec4<f32>(inputValue.z), acc);
acc = fma(subgroupBroadcast(weights[weightBase + 3u], 0u), vec4<f32>(inputValue.w), acc);`;return`
let inputValue = ${i}(${n});
let weightBase = ${e};
${r}
`}const Mt=[[-1,0],[0,1]],pn=[[[0],[1,2]],[[0,1],[2]]],Ze=16;function Ro(n,e,t,i,r,o){const s=j(n),a=j(n),u=j(e),p=de(we("acc",t),e);return`${xe(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}

@group(0) @binding(0) var<storage, ${Z(o)}> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${a}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${u}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${re}, ${re}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${r}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
      let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${St("inputData[pixelBase + inputBlock]",`((((gid.z * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,n)}
      }
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${r}u + gid.z;
  outputData[outputIndex] = ${p};
}
`}function No(n,e,t,i,r,o){const s=j(n),a=j(n),u=j(e),p=de(we("acc",t),e);return`${xe(n)}
enable subgroups;
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(o)}> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${a}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${u}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${re}, ${re}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  let outputInBounds =
    gid.x < params.outputWidth && gid.y < params.outputHeight;
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    let clampedY = u32(clamp(inputY, 0, i32(params.inputHeight) - 1));
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      let clampedX = u32(clamp(inputX, 0, i32(params.inputWidth) - 1));
      let inputInBounds =
        outputInBounds && inputX >= 0 && inputY >= 0 &&
        inputX < i32(params.inputWidth) && inputY < i32(params.inputHeight);
      let pixelBase =
        (clampedY * params.inputWidth + clampedX) * ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${Do(`select(${s}(0.0), inputData[pixelBase + inputBlock], inputInBounds)`,`((((gid.z * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,n)}
      }
    }
  }
  if (outputInBounds) {
    let outputIndex =
      (gid.y * params.outputWidth + gid.x) * ${r}u + gid.z;
    outputData[outputIndex] = ${p};
  }
}
`}function Xo(n,e,t,i,r,o){const s=j(n),a=j(e),u=de(we("acc",t),e),p=_e*_e*i,c=Q*Q;return`${xe(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(o)}> inputData: array<${s}>;
@group(0) @binding(1) var<storage, read> weights: array<${s}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${a}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputPatch: array<${s}, ${p}>;

@compute @workgroup_size(${Q}, ${Q}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${Q}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${p}u;
    loadIndex += ${c}u
  ) {
    let patchPixel = loadIndex / ${i}u;
    let inputBlock = loadIndex % ${i}u;
    let patchX = patchPixel % ${_e}u;
    let patchY = patchPixel / ${_e}u;
    let inputX =
      i32(workgroupId.x * ${Q}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${Q}u + patchY) - 1;
    var value = ${s}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.inputWidth) &&
      inputY >= 0 && inputY < i32(params.inputHeight)
    ) {
      let inputIndex =
        (u32(inputY) * params.inputWidth + u32(inputX)) *
        ${i}u + inputBlock;
      value = inputData[inputIndex];
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${Q}u + localId.x;
  let outputY =
    workgroupId.y * ${Q}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${r}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${_e}u + localId.x + kx) *
        ${i}u;
      for (var inputBlock = 0u; inputBlock < ${i}u; inputBlock++) {
        ${St("inputPatch[patchBase + inputBlock]",`((((outputBlock * 3u + ky) * 3u + kx) * ${i}u + inputBlock) * 4u)`,n)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${r}u + outputBlock;
  outputData[outputIndex] = ${u};
}
`}function Yo(n,e,t,i,r){const o=j(n),s=we("acc",e);return`${xe(n)}
struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(r)}> inputData: array<${o}>;
@group(0) @binding(1) var<storage, read> weights: array<${o}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${o}>;
@group(0) @binding(4) var<uniform> params: Params;

@compute @workgroup_size(${re}, ${re}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${i}u) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let centerY = gid.y * 2u + py;
    if (centerY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let centerX = gid.x * 2u + px;
      if (centerX >= params.inputWidth) { continue; }
      var acc = bias[gid.z];
      for (var ky = 0u; ky < 3u; ky++) {
        let inputY = i32(centerY) + i32(ky) - 1;
        if (inputY < 0 || inputY >= i32(params.inputHeight)) { continue; }
        for (var kx = 0u; kx < 3u; kx++) {
          let inputX = i32(centerX) + i32(kx) - 1;
          if (inputX < 0 || inputX >= i32(params.inputWidth)) { continue; }
          let pixelBase = (u32(inputY) * params.inputWidth + u32(inputX)) * ${t}u;
          for (var inputBlock = 0u; inputBlock < ${t}u; inputBlock++) {
            ${St("inputData[pixelBase + inputBlock]",`((((gid.z * 3u + ky) * 3u + kx) * ${t}u + inputBlock) * 4u)`,n)}
          }
        }
      }
      pooled = max(pooled, ${s});
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${i}u + gid.z;
  outputData[outputIndex] = ${de("pooled",n)};
}
`}function Go(n,e,t,i){const r=j(n),o=i?.rows!==void 0,s=o?"(gid.y + params.firstRow)":"gid.y";return`${xe(n)}
struct Params {${ot(i)}
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(i)}> inputData: array<${r}>;
@group(0) @binding(1) var<storage, read_write> outputData: array<${r}>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${re}, ${re}, 1)
fn main(
  @builtin(global_invocation_id) gid: vec3<u32>${t?`,
  @builtin(num_workgroups) groupCount: vec3<u32>`:""}
) {
  ${t?`let linearX = gid.x + gid.z * groupCount.x * ${re}u;
  let outputBlock = linearX % ${e}u;
  let outputX = linearX / ${e}u;`:`let outputBlock = gid.z;
  let outputX = gid.x;`}
  if (
    outputX >= params.outputWidth ||
    ${s} >= params.${o?"endRow":"outputHeight"} ||
    outputBlock >= ${e}u
  ) {
    return;
  }
  var pooled = vec4<f32>(-3.402823466e+38);
  for (var py = 0u; py < 2u; py++) {
    let inputY = ${s} * 2u + py;
    if (inputY >= params.inputHeight) { continue; }
    for (var px = 0u; px < 2u; px++) {
      let inputX = outputX * 2u + px;
      if (inputX >= params.inputWidth) { continue; }
      let inputIndex =
        (${st(i,"inputY")} * params.inputWidth + inputX) * ${e}u + outputBlock;
      pooled = max(pooled, vec4<f32>(inputData[inputIndex]));
    }
  }
  let outputIndex =
    (${Fe(i,s)} * params.outputWidth + outputX) * ${e}u + outputBlock;
  outputData[outputIndex] = ${de("pooled",n)};
}
`}function pe(n){const[e,t]=n.workgroupSize;return{workgroupX:e,workgroupY:t,rowsPerThread:n.rowsPerThread,tileM:t*n.rowsPerThread,tileNBlocks:e,tileKBlocks:xt}}function Ce(n){const e=pe(n),t=n.sharedLayout==="padded"||n.sharedLayout==="padded-input",i=n.sharedLayout==="padded"||n.sharedLayout==="padded-weights";return{input:e.tileM*e.tileKBlocks+(t?e.workgroupY:0),weights:e.tileKBlocks*e.tileNBlocks*(i?5:4)}}function at(n,e){return e.sharedLayout==="padded"||e.sharedLayout==="padded-input"?`(${n}) + (${n}) / ${e.rowsPerThread*xt}u`:n}function Ei(n,e){return e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?`(${n}) + (${n}) / 4u`:n}function Je(n,e,t){return n==="fp16"&&(e.loadMode==="packed-all"||t&&e.loadMode==="packed-weights")}function Ge(n,e){return e?`bitcast<vec4<f16>>(${n})`:n}function Oi(n,e){const{rowsPerThread:t,tileNBlocks:i,tileKBlocks:r}=pe(e);if(!e.unrollRows||e.accumulationOrder==="row-major")return Fo(n,e);const o=`(tileK * ${i}u + localId.x) * ${e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?5:4}u`,s=Array.from({length:t},(u,p)=>p),a=j(n);return`
    ${n==="fp16"?s.map(u=>`var partial${u} = vec4<f16>(0.0h);`).join(`
    `):""}
    for (var tileK = 0u; tileK < ${r}u; tileK++) {
      let weightBase = ${o};
      let w0 = weightTile[weightBase];
      let w1 = weightTile[weightBase + 1u];
      let w2 = weightTile[weightBase + 2u];
      let w3 = weightTile[weightBase + 3u];
      ${s.map(u=>{const p=at(`(localId.y * ${t}u + ${u}u) * ${r}u + tileK`,e),c=n==="fp16"?`partial${u}`:`acc[${u}]`;return`let v${u} = inputTile[${p}];
      `+["x","y","z","w"].map((l,d)=>`${c} = fma(w${d}, ${a}(v${u}.${l}), ${c});`).join(`
      `)}).join(`
      `)}
    }
    ${n==="fp16"?s.map(u=>`acc[${u}] += vec4<f32>(partial${u});`).join(`
    `):""}
`}function Fo(n,e){const{rowsPerThread:t,tileNBlocks:i,tileKBlocks:r}=pe(e),o=at(`tileSpatial * ${r}u + tileK`,e),s=`(tileK * ${i}u + localId.x) * ${e.sharedLayout==="padded"||e.sharedLayout==="padded-weights"?5:4}u`;if(e.accumulationOrder==="row-major"){const a=j(n),u=n==="fp16"?"partial":"acc[row]";return`
    for (var row = 0u; row < ${t}u; row++) {
      ${n==="fp16"?"var partial = vec4<f16>(0.0h);":""}
      let tileSpatial = localId.y * ${t}u + row;
      for (var tileK = 0u; tileK < ${r}u; tileK++) {
        let weightBase = ${s};
        let inputValue = inputTile[${o}];
        ${u} = fma(weightTile[weightBase], ${a}(inputValue.x), ${u});
        ${u} = fma(weightTile[weightBase + 1u], ${a}(inputValue.y), ${u});
        ${u} = fma(weightTile[weightBase + 2u], ${a}(inputValue.z), ${u});
        ${u} = fma(weightTile[weightBase + 3u], ${a}(inputValue.w), ${u});
      }
      ${n==="fp16"?"acc[row] += vec4<f32>(partial);":""}
    }
`}return n==="fp16"?`
    var partial: array<vec4<f16>, ${t}>;
    for (var row = 0u; row < ${t}u; row++) {
      partial[row] = vec4<f16>(0.0h);
    }
    for (var tileK = 0u; tileK < ${r}u; tileK++) {
      let weightBase =
        ${s};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${o}];
        partial[row] = fma(
          weightTile[weightBase],
          vec4<f16>(inputValue.x),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f16>(inputValue.y),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f16>(inputValue.z),
          partial[row]
        );
        partial[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f16>(inputValue.w),
          partial[row]
        );
      }
    }
    for (var row = 0u; row < ${t}u; row++) {
      acc[row] += vec4<f32>(partial[row]);
    }
`:`
    for (var tileK = 0u; tileK < ${r}u; tileK++) {
      let weightBase =
        ${s};
      for (var row = 0u; row < ${t}u; row++) {
        let tileSpatial =
          localId.y * ${t}u + row;
        let inputValue =
          inputTile[${o}];
        acc[row] = fma(
          weightTile[weightBase],
          vec4<f32>(inputValue.x),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 1u],
          vec4<f32>(inputValue.y),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 2u],
          vec4<f32>(inputValue.z),
          acc[row]
        );
        acc[row] = fma(
          weightTile[weightBase + 3u],
          vec4<f32>(inputValue.w),
          acc[row]
        );
      }
    }
`}function hr(n,e,t,i,r=""){const{workgroupX:o,workgroupY:s,tileM:a,tileKBlocks:u}=pe(t),p=e?"params.outputWidth":"params.inputWidth",c=e?"params.outputHeight":"params.inputHeight",l=t.addressMode==="base-offset",d=i?i.blocks.map((f,g)=>`cachedBase${g}[load] = (${g===i.upsampled?"y / 2u":"y"} * params.source${g}Width + ${g===i.upsampled?"x / 2u":"x"}) * ${f}u;`).join(`
    `):`cachedBase0[load] = (y * params.inputWidth + x) * ${n}u;`,h=a*u/(o*s);return`
  ${l?`var cachedBase0: array<u32, ${h}>;
  ${i?`var cachedBase1: array<u32, ${h}>;`:""}`:`var cachedX: array<u32, ${h}>;
  var cachedY: array<u32, ${h}>;`}
  var cachedMask: array<u32, ${h}>;
  for (var load = 0u; load < ${h}u; load++) {
    let loadIndex = localLinear + load * ${o*s}u;
    let spatial = workgroupId.x * ${a}u + ${r}loadIndex / ${u}u;
    let x = spatial % params.outputWidth;
    let y = spatial / params.outputWidth;
    ${l?d:`cachedX[load] = x;
    cachedY[load] = y;`}
    let columns =
      select(0u, 0x049u, x > 0u && x - 1u < ${p}) |
      select(0u, 0x092u, x < ${p}) |
      select(0u, 0x124u, x + 1u < ${p});
    let rows =
      select(0u, 0x007u, y > 0u && y - 1u < ${c}) |
      select(0u, 0x038u, y < ${c}) |
      select(0u, 0x1c0u, y + 1u < ${c});
    cachedMask[load] = select(0u, columns & rows, spatial < spatialCount)${l&&i?" | ((x & 1u) << 9u) | ((y & 1u) << 10u)":""};
  }
  var channelBlock = (localLinear % ${u}u) % ${n}u;
  var filterPosition = (localLinear % ${u}u) / ${n}u;
`}function fr(n,e){const{tileKBlocks:t}=pe(e);return`
    channelBlock += ${t%n}u;
    let carry = channelBlock >= ${n}u;
    channelBlock -= select(0u, ${n}u, carry);
    filterPosition += ${Math.floor(t/n)}u + select(0u, 1u, carry);
`}function zt(n,e,t){const{workgroupX:i,workgroupY:r,tileM:o,tileKBlocks:s}=pe(t);return`
    let inputBlock = channelBlock;
    let kernelY = filterPosition / 3u;
    let kernelX = filterPosition % 3u;
    for (var load = 0u; load < ${o*s/(i*r)}u; load++) {
      let loadIndex = localLinear + load * ${i*r}u;
      var value = ${n}(0.0);
      if (filterPosition < 9u && (cachedMask[load] & (1u << filterPosition)) != 0u) {
        ${t.addressMode==="base-offset"?"":`let inputX = i32(cachedX[load]) + i32(kernelX) - 1;
        let inputY = i32(cachedY[load]) + i32(kernelY) - 1;`}
        ${e}
      }
      inputTile[${at("loadIndex",t)}] = value;
    }
`}function Ho(n,e,t,i,r,o,s){const{workgroupX:a,workgroupY:u,rowsPerThread:p,tileM:c,tileNBlocks:l,tileKBlocks:d}=pe(o),{addressMode:h,weightLayout:f}=o,g=j(n),m=j(e),$=Je(n,o,!1),y=Je(n,o,!0),v=$?"vec2<u32>":g,w=y?"vec2<u32>":g,x=de(we("acc[row]",t),e),_=a*u,b=c*d,B=d*l*4,P=s?.rows;if(P&&h!=="incremental")throw new Error(`Row kernels need incremental GEMM addressing, got ${h}`);const T=P?"params.firstRow * params.outputWidth + ":"",I=P&&P.output!=="image"?`(${Fe(s,"spatialIndex / params.outputWidth")} * params.outputWidth + spatialIndex % params.outputWidth)`:"spatialIndex";return`${xe(n)}
struct Params {${ot(s)}
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(s)}> inputData: array<${v}>;
@group(0) @binding(1) var<storage, read> weights: array<${w}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${m}>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> inputTile: array<${g}, ${Ce(o).input}>;
var<workgroup> weightTile: array<${g}, ${Ce(o).weights}>;

@compute @workgroup_size(${a}, ${u}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${c}u +${P?" params.firstRow * params.outputWidth +":""}
    localId.y * ${p}u;
  let outputBlock =
    workgroupId.y * ${l}u + localId.x;
  let spatialCount = params.outputWidth * params.${P?"endRow":"outputHeight"};
  var acc: array<vec4<f32>, ${p}>;
  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${p}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${a}u + localId.x;
  ${h!=="analytic"?hr(i,!1,o,void 0,T):""}
  let totalK = ${i*9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${d}u) {
    ${h!=="analytic"?zt(g,`
        ${h==="base-offset"?`let offset = (i32(kernelY) - 1) * i32(params.inputWidth) + i32(kernelX) - 1;
        let inputIndex = cachedBase0[load] + u32(offset * ${i}) + inputBlock;`:`let inputIndex = (${st(s,"u32(inputY)")} * params.inputWidth + u32(inputX)) *
          ${i}u + inputBlock;`}
        value = ${Ge("inputData[inputIndex]",$)};
    `,o):`
    for (
      var loadIndex = localLinear;
      loadIndex < ${b}u;
      loadIndex += ${_}u
    ) {
      let tileSpatial = loadIndex / ${d}u;
      let tileK = loadIndex % ${d}u;
      let inputSpatialIndex =
        workgroupId.x * ${c}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${g}(0.0);
      if (inputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = inputSpatialIndex / params.outputWidth;
        let outputX = inputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${i}u;
        let kernelIndex = kIndex / ${i}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.inputHeight) &&
          inputX >= 0 && inputX < i32(params.inputWidth)
        ) {
          let inputIndex =
            (u32(inputY) * params.inputWidth + u32(inputX)) *
            ${i}u + inputBlock;
          value = ${Ge("inputData[inputIndex]",$)};
        }
      }
      inputTile[${at("loadIndex",o)}] = value;
    }
    `}

    for (
      var loadIndex = localLinear;
      loadIndex < ${B}u;
      loadIndex += ${_}u
    ) {
      let tileK = loadIndex / ${l*4}u;
      let outputRemainder = loadIndex % ${l*4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${l}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${g}(0.0);
      if (loadedOutputBlock < ${r}u && kIndex < totalK) {
        ${f==="k-major"?`
        let weightIndex = (kIndex * ${r}u + loadedOutputBlock) * 4u + outputLane;
        `:h!=="analytic"?`
        let weightIndex = (loadedOutputBlock * ${i*9}u + kIndex) * 4u + outputLane;
        `:`
        let inputBlock = kIndex % ${i}u;
        let kernelIndex = kIndex / ${i}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${i}u + inputBlock) * 4u + outputLane);
        `}
        value = ${Ge("weights[weightIndex]",y)};
      }
      weightTile[${Ei("loadIndex",o)}] = value;
    }

    workgroupBarrier();
    ${Oi(n,o)}
    workgroupBarrier();
    ${h!=="analytic"?fr(i,o):""}
  }

  if (outputBlock < ${r}u) {
    for (var row = 0u; row < ${p}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = ${I} * ${r}u + outputBlock;
        outputData[outputIndex] = ${x};
      }
    }
  }
}
`}function jo(n,e,t,i,r,o,s,a){const{workgroupX:u,workgroupY:p,rowsPerThread:c,tileM:l,tileNBlocks:d,tileKBlocks:h}=pe(s),{addressMode:f,weightLayout:g}=s,m=j(n),$=j(e),y=Je(n,s,!1),v=Je(n,s,!0),w=y?"vec2<u32>":m,x=v?"vec2<u32>":m,_=i[0]+i[1],b=de(we("acc[row]",t),e),B=u*p,P=l*h,T=h*d*4,I=(k,M)=>`
          {
            let sourceBlock = ${M};
            ${f==="base-offset"?`let dx = ${k===r?"(i32((cachedMask[load] >> 9u) & 1u) + i32(kernelX) - 1) >> 1u":"i32(kernelX) - 1"};
            let dy = ${k===r?"(i32((cachedMask[load] >> 10u) & 1u) + i32(kernelY) - 1) >> 1u":"i32(kernelY) - 1"};
            let offset = (dy * i32(params.source${k}Width) + dx) * ${i[k]};
            let sourceIndex = cachedBase${k}[load] + u32(offset) + sourceBlock;`:`let sourceX = ${k===r?"u32(inputX) / 2u":"u32(inputX)"};
            let sourceY = ${k===r?"u32(inputY) / 2u":"u32(inputY)"};
            let sourceIndex =
              (sourceY * params.source${k}Width + sourceX) *
              ${i[k]}u + sourceBlock;`}
            value = ${Ge(`input${k}[sourceIndex]`,y)};
          }`;return`${xe(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(a)}> input0: array<${w}>;
@group(0) @binding(1) var<storage, ${Z(a)}> input1: array<${w}>;
@group(0) @binding(2) var<storage, read> weights: array<${x}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${$}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${m}, ${Ce(s).input}>;
var<workgroup> weightTile: array<${m}, ${Ce(s).weights}>;

@compute @workgroup_size(${u}, ${p}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let spatialBase =
    workgroupId.x * ${l}u +
    localId.y * ${c}u;
  let outputBlock =
    workgroupId.y * ${d}u + localId.x;
  let spatialCount = params.outputWidth * params.outputHeight;
  var acc: array<vec4<f32>, ${c}>;
  if (outputBlock < ${o}u) {
    for (var row = 0u; row < ${c}u; row++) {
      acc[row] = bias[outputBlock];
    }
  }

  let localLinear =
    localId.y * ${u}u + localId.x;
  ${f!=="analytic"?hr(_,!0,s,{blocks:i,upsampled:r}):""}
  let totalK = ${_*9}u;
  for (var kBase = 0u; kBase < totalK; kBase += ${h}u) {
    ${f!=="analytic"?s.decoderLoad==="source-first"?`
    if (channelBlock < ${i[0]}u) {
      ${zt(m,I(0,"inputBlock"),s)}
    } else {
      ${zt(m,I(1,`inputBlock - ${i[0]}u`),s)}
    }
    `:zt(m,`
        if (inputBlock < ${i[0]}u) {
          ${I(0,"inputBlock")}
        } else {
          ${I(1,`inputBlock - ${i[0]}u`)}
        }
    `,s):`
    for (
      var loadIndex = localLinear;
      loadIndex < ${P}u;
      loadIndex += ${B}u
    ) {
      let tileSpatial = loadIndex / ${h}u;
      let tileK = loadIndex % ${h}u;
      let outputSpatialIndex =
        workgroupId.x * ${l}u + tileSpatial;
      let kIndex = kBase + tileK;
      var value = ${m}(0.0);
      if (outputSpatialIndex < spatialCount && kIndex < totalK) {
        let outputY = outputSpatialIndex / params.outputWidth;
        let outputX = outputSpatialIndex % params.outputWidth;
        let inputBlock = kIndex % ${_}u;
        let kernelIndex = kIndex / ${_}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let inputY = i32(outputY) + i32(kernelY) - 1;
        let inputX = i32(outputX) + i32(kernelX) - 1;
        if (
          inputY >= 0 && inputY < i32(params.outputHeight) &&
          inputX >= 0 && inputX < i32(params.outputWidth)
        ) {
          if (inputBlock < ${i[0]}u) {
            ${I(0,"inputBlock")}
          } else {
            ${I(1,`inputBlock - ${i[0]}u`)}
          }
        }
      }
      inputTile[${at("loadIndex",s)}] = value;
    }
    `}

    for (
      var loadIndex = localLinear;
      loadIndex < ${T}u;
      loadIndex += ${B}u
    ) {
      let tileK = loadIndex / ${d*4}u;
      let outputRemainder = loadIndex % ${d*4}u;
      let tileOutputBlock = outputRemainder / 4u;
      let outputLane = outputRemainder % 4u;
      let loadedOutputBlock =
        workgroupId.y * ${d}u + tileOutputBlock;
      let kIndex = kBase + tileK;
      var value = ${m}(0.0);
      if (loadedOutputBlock < ${o}u && kIndex < totalK) {
        ${g==="k-major"?`
        let weightIndex = (kIndex * ${o}u + loadedOutputBlock) * 4u + outputLane;
        `:f!=="analytic"?`
        let weightIndex = (loadedOutputBlock * ${_*9}u + kIndex) * 4u + outputLane;
        `:`
        let inputBlock = kIndex % ${_}u;
        let kernelIndex = kIndex / ${_}u;
        let kernelY = kernelIndex / 3u;
        let kernelX = kernelIndex % 3u;
        let weightIndex =
          ((((loadedOutputBlock * 3u + kernelY) * 3u + kernelX) *
            ${_}u + inputBlock) * 4u + outputLane);
        `}
        value = ${Ge("weights[weightIndex]",v)};
      }
      weightTile[${Ei("loadIndex",s)}] = value;
    }

    workgroupBarrier();
    ${Oi(n,s)}
    workgroupBarrier();
    ${f!=="analytic"?fr(_,s):""}
  }

  if (outputBlock < ${o}u) {
    for (var row = 0u; row < ${c}u; row++) {
      let spatialIndex = spatialBase + row;
      if (spatialIndex < spatialCount) {
        let outputIndex = spatialIndex * ${o}u + outputBlock;
        outputData[outputIndex] = ${b};
      }
    }
  }
}
`}function Vo(n,e,t,i,r,o,s,a){const u=pe(s),{workgroupX:p,workgroupY:c,rowsPerThread:l,tileM:d,tileNBlocks:h,tileKBlocks:f}=u,g=p*c,m=d*f/g,$=j(n),y=Je(n,s,!1),v=Je(n,s,!0),w=i[r],x=1-r;i[x];const _=a?.rows,b=_?" (params.firstRow / 2u) * phaseWidth +":"",B=k=>_!==void 0&&_.inputs[k]!=="image";let P="";for(const k of[0,1])B(k)&&(P+=`
fn inputPixel${k}(globalPixel: u32) -> u32 {
  let w = params.source${k}Width;
  return ${st(a,"globalPixel / w",k)} * w + globalPixel % w;
}
`);const T=(k,M)=>{const O=i[k],J=M?4:9,S=M?`phase * ${4*w*o*4}u`:`${Ze*w*o*4}u`,C=M?`(i32(tap / 2u) + i32(phaseY) - 1) * i32(params.source${k}Width) + i32(tap % 2u) + i32(phaseX) - 1`:`(i32(tap / 3u) - 1) * i32(params.source${k}Width) + i32(tap % 3u) - 1`;return`
  for (var kBase = 0u; kBase < ${J*O}u; kBase += ${f}u) {
    let inputK = kBase + localLinear % ${f}u;
    let tap = inputK / ${O}u;
    let channel = inputK % ${O}u;
    for (var load = 0u; load < ${m}u; load++) {
      let i = localLinear + load * ${g}u;
      var value = ${$}(0.0);
      if (tap < ${J}u && (mask${k}[load] & (1u << tap)) != 0u) {
        let offset = ${C};
        let index = ${B(k)?`inputPixel${k}(u32(base${k}[load] + offset))`:`u32(base${k}[load] + offset)`} * ${O}u + channel;
        value = ${Ge(`input${k}[index]`,y)};
      }
      inputTile[${at("i",s)}] = value;
    }
    for (var i = localLinear; i < ${f*h*4}u; i += ${g}u) {
      let k = kBase + i / ${h*4}u;
      let outputBlock = workgroupId.y * ${h}u + (i % ${h*4}u) / 4u;
      var value = ${$}(0.0);
      if (k < ${J*O}u && outputBlock < ${o}u) {
        let index = ${S} + (k * ${o}u + outputBlock) * 4u + i % 4u;
        value = ${Ge("weights[index]",v)};
      }
      weightTile[${Ei("i",s)}] = value;
    }
    workgroupBarrier();
    ${Oi(n,s)}
    workgroupBarrier();
  }`},I=(k,M)=>{const O=M?4:9,J=M?2:3;return`
    let x${k} = i32(${M?"x":"x * 2u + phaseX"});
    let y${k} = i32(${M?"y":"y * 2u + phaseY"});
    base${k}[load] = y${k} * i32(params.source${k}Width) + x${k};
    var bits${k} = 0u;
    for (var tap = 0u; tap < ${O}u; tap++) {
      let sx = x${k} + i32(tap % ${J}u) ${M?"+ i32(phaseX)":""} - 1;
      let sy = y${k} + i32(tap / ${J}u) ${M?"+ i32(phaseY)":""} - 1;
      if (valid && sx >= 0 && sy >= 0 && sx < i32(params.source${k}Width) && sy < i32(params.source${k}Height)) {
        bits${k} |= 1u << tap;
      }
    }
    mask${k}[load] = bits${k};`};return`${xe(n)}
struct Params {${ot(a)}
  outputWidth: u32, outputHeight: u32, outputBlocks: u32, inputBlocks: u32,
  source0Width: u32, source0Height: u32, source1Width: u32, source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(a)}> input0: array<${y?"vec2<u32>":$}>;
@group(0) @binding(1) var<storage, ${Z(a)}> input1: array<${y?"vec2<u32>":$}>;
@group(0) @binding(2) var<storage, read> weights: array<${v?"vec2<u32>":$}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${j(e)}>;
@group(0) @binding(5) var<uniform> params: Params;
var<workgroup> inputTile: array<${$}, ${Ce(s).input}>;
var<workgroup> weightTile: array<${$}, ${Ce(s).weights}>;

@compute @workgroup_size(${p}, ${c}, 1)
fn main(@builtin(local_invocation_id) localId: vec3<u32>, @builtin(workgroup_id) workgroupId: vec3<u32>) {
  let phase = workgroupId.z;
  let phaseX = phase & 1u;
  let phaseY = phase >> 1u;
  let phaseWidth = (params.outputWidth + 1u) / 2u;
  let localLinear = localId.y * ${p}u + localId.x;
  let outputBlock = workgroupId.y * ${h}u + localId.x;
  var acc: array<vec4<f32>, ${l}>;
  if (outputBlock < ${o}u) {
    for (var row = 0u; row < ${l}u; row++) { acc[row] = bias[outputBlock]; }
  }
  var base0: array<i32, ${m}>;
  var base1: array<i32, ${m}>;
  var mask0: array<u32, ${m}>;
  var mask1: array<u32, ${m}>;
  for (var load = 0u; load < ${m}u; load++) {
    let spatial = workgroupId.x * ${d}u +${b} (localLinear + load * ${g}u) / ${f}u;
    let x = spatial % phaseWidth;
    let y = spatial / phaseWidth;
    let valid = x * 2u + phaseX < params.outputWidth && y * 2u + phaseY < params.${_?"endRow":"outputHeight"};
    ${I(r,!0)}
    ${I(x,!1)}
  }
  ${T(r,!0)}
  ${T(x,!1)}
  if (outputBlock < ${o}u) {
    for (var row = 0u; row < ${l}u; row++) {
      let spatial = workgroupId.x * ${d}u +${b} localId.y * ${l}u + row;
      let x = (spatial % phaseWidth) * 2u + phaseX;
      let y = (spatial / phaseWidth) * 2u + phaseY;
      if (x < params.outputWidth && ${_?"y >= params.firstRow && y < params.endRow":"y < params.outputHeight"}) {
        outputData[(${Fe(a,"y")} * params.outputWidth + x) * ${o}u + outputBlock] = ${de(we("acc[row]",t),e)};
      }
    }
  }
}
${P}`}function qo(n,e,t,i,r,o,s){const a=j(n),u=j(e),p=i[0]+i[1],c=(d,h)=>{const f=d===r;return`
      {
        let sourceX = ${f?"u32(inputX) / 2u":"u32(inputX)"};
        let sourceY = ${f?"u32(inputY) / 2u":"u32(inputY)"};
        let sourcePixelBase = (sourceY * params.source${d}Width + sourceX) * ${i[d]}u;
        for (var sourceBlock = 0u; sourceBlock < ${i[d]}u; sourceBlock++) {
          let inputBlock = ${h}u + sourceBlock;
          ${St(`input${d}[sourcePixelBase + sourceBlock]`,`((((gid.z * 3u + ky) * 3u + kx) * ${p}u + inputBlock) * 4u)`,n)}
        }
      }
`},l=de(we("acc",t),e);return`${xe(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(s)}> input0: array<${a}>;
@group(0) @binding(1) var<storage, ${Z(s)}> input1: array<${a}>;
@group(0) @binding(2) var<storage, read> weights: array<${a}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${u}>;
@group(0) @binding(5) var<uniform> params: Params;

@compute @workgroup_size(${re}, ${re}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.outputWidth || gid.y >= params.outputHeight || gid.z >= ${o}u) {
    return;
  }
  var acc = bias[gid.z];
  for (var ky = 0u; ky < 3u; ky++) {
    let inputY = i32(gid.y) + i32(ky) - 1;
    if (inputY < 0 || inputY >= i32(params.outputHeight)) { continue; }
    for (var kx = 0u; kx < 3u; kx++) {
      let inputX = i32(gid.x) + i32(kx) - 1;
      if (inputX < 0 || inputX >= i32(params.outputWidth)) { continue; }
      ${c(0,0)}
      ${c(1,i[0])}
    }
  }
  let outputIndex = (gid.y * params.outputWidth + gid.x) * ${o}u + gid.z;
  outputData[outputIndex] = ${l};
}
`}function Ko(n,e,t,i,r,o,s){const a=j(n),u=j(e),p=i[0]+i[1],c=_e*_e*p,l=Q*Q,d=de(we("acc",t),e),h=(f,g)=>`
      let sourceBlock = ${g};
      let sourceIndex =
        (${f===r?"u32(inputY) / 2u":"u32(inputY)"} * params.source${f}Width + ${f===r?"u32(inputX) / 2u":"u32(inputX)"}) *
        ${i[f]}u + sourceBlock;
      value = input${f}[sourceIndex];`;return`${xe(n)}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(s)}> input0: array<${a}>;
@group(0) @binding(1) var<storage, ${Z(s)}> input1: array<${a}>;
@group(0) @binding(2) var<storage, read> weights: array<${a}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${u}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputPatch: array<${a}, ${c}>;

@compute @workgroup_size(${Q}, ${Q}, 1)
fn main(
  @builtin(local_invocation_id) localId: vec3<u32>,
  @builtin(workgroup_id) workgroupId: vec3<u32>
) {
  let localLinear =
    localId.y * ${Q}u + localId.x;
  for (
    var loadIndex = localLinear;
    loadIndex < ${c}u;
    loadIndex += ${l}u
  ) {
    let patchPixel = loadIndex / ${p}u;
    let inputBlock = loadIndex % ${p}u;
    let patchX = patchPixel % ${_e}u;
    let patchY = patchPixel / ${_e}u;
    let inputX =
      i32(workgroupId.x * ${Q}u + patchX) - 1;
    let inputY =
      i32(workgroupId.y * ${Q}u + patchY) - 1;
    var value = ${a}(0.0);
    if (
      inputX >= 0 && inputX < i32(params.outputWidth) &&
      inputY >= 0 && inputY < i32(params.outputHeight)
    ) {
      if (inputBlock < ${i[0]}u) {
        ${h(0,"inputBlock")}
      } else {
        ${h(1,`inputBlock - ${i[0]}u`)}
      }
    }
    inputPatch[loadIndex] = value;
  }
  workgroupBarrier();

  let outputX =
    workgroupId.x * ${Q}u + localId.x;
  let outputY =
    workgroupId.y * ${Q}u + localId.y;
  let outputBlock = workgroupId.z;
  if (
    outputX >= params.outputWidth || outputY >= params.outputHeight ||
    outputBlock >= ${o}u
  ) {
    return;
  }

  var acc = bias[outputBlock];
  for (var ky = 0u; ky < 3u; ky++) {
    for (var kx = 0u; kx < 3u; kx++) {
      let patchBase =
        ((localId.y + ky) * ${_e}u + localId.x + kx) *
        ${p}u;
      for (var inputBlock = 0u; inputBlock < ${p}u; inputBlock++) {
        ${St("inputPatch[patchBase + inputBlock]",`((((outputBlock * 3u + ky) * 3u + kx) * ${p}u + inputBlock) * 4u)`,n)}
      }
    }
  }
  let outputIndex =
    (outputY * params.outputWidth + outputX) * ${o}u + outputBlock;
  outputData[outputIndex] = ${d};
}
`}const fe=16,le=8,Ye=fe+2,mt=xt,bt=8,Ui=bt/2;function ni(n,e){return Ye*(e+2)*(n+1)*8}function Qo(n,e,t,i){const r=bt,o=Ui,s=fe*t/4*o,a=Ye*(t+2),u=n+1,p=n/mt,c=[0,1,2,3],l=[0,1],d=["x","y","z","w"],h=l.flatMap(_=>c.map(b=>`var acc${_}${b} = bias[outputBlock + ${_}u];`)).join(`
  `),f=l.flatMap(_=>c.map(b=>`var partial${_}${b} = vec4<f16>(0.0h);`)).join(`
      `),g=c.map(_=>`let v${_} = halo[patchBase + ${(_%2+Math.floor(_/2)*Ye)*u}u];`).join(`
        `),m=l.map(_=>`let weightBase${_} = ((outputBlock + ${_}u) * ${9*n}u + tap * ${n}u + chunk * ${mt}u + b) * 4u;
        `+d.map((b,B)=>`let w${_}${B} = weights[weightBase${_} + ${B}u];
        `+c.map(P=>`partial${_}${P} = fma(w${_}${B}, vec4<f16>(v${P}.${b}), partial${_}${P});`).join(`
        `)).join(`
        `)).join(`
        `),$=l.flatMap(_=>c.map(b=>`acc${_}${b} += vec4f(partial${_}${b});`)).join(`
      `),y=i?.rows!==void 0,v=_=>y?`${_}.y >= params.firstRow && ${_}.y < params.endRow`:`${_}.y < params.outputHeight`,w=y?` + vec2u(0u, ${e?"params.firstRow * 2u":"(params.firstRow & ~1u)"})`:"",x=e?`
  let position = origin / 2u;
  if (position.x < params.outputWidth && ${v("position")}) {
    let index = (${Fe(i,"position.y")} * params.outputWidth + position.x) * ${r}u + outputBlock;
    let right = origin.x + 1u < params.inputWidth;
    let bottom = origin.y + 1u < params.inputHeight;
    ${l.map(_=>`outputData[index + ${_}u] = vec4<f16>(max(max(max(acc${_}0, vec4f(0.0)),
      select(vec4f(0.0), acc${_}1, right)), max(select(vec4f(0.0), acc${_}2, bottom),
      select(vec4f(0.0), acc${_}3, right && bottom))));`).join(`
    `)}
  }`:c.map(_=>`
  let position${_} = origin + vec2u(${_%2}u, ${Math.floor(_/2)}u);
  if (position${_}.x < params.outputWidth && ${v(`position${_}`)}) {
    let index = (${Fe(i,`position${_}.y`)} * params.outputWidth + position${_}.x) * ${r}u + outputBlock;
    ${l.map(b=>`outputData[index + ${b}u] = vec4<f16>(max(acc${b}${_}, vec4f(0.0)));`).join(`
    `)}
  }`).join("");return`enable f16;
struct Params {${ot(i)}
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
}
@group(0) @binding(0) var<storage, ${Z(i)}> inputData: array<vec4<f16>>;
@group(0) @binding(1) var<storage, read> weights: array<vec4<f16>>;
@group(0) @binding(2) var<storage, read> bias: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> outputData: array<vec4<f16>>;
@group(0) @binding(4) var<uniform> params: Params;

var<workgroup> halo: array<vec4<f16>, ${a*u}>;

@compute @workgroup_size(${fe/2}, ${t/2}, ${o})
fn main(
  @builtin(local_invocation_id) localId: vec3u,
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) groupId: vec3u,
) {
  let tile = groupId.xy * vec2u(${fe}u, ${t}u)${w};
  let localOrigin = localId.xy * 2u;
  let origin = tile + localOrigin;
  let outputBlock = localId.z * 2u;
  ${h}
  for (var i = localIndex; i < ${a*n}u; i += ${s}u) {
    let pixel = i / ${n}u;
    let channel = i % ${n}u;
    let xy = vec2i(tile + vec2u(pixel % ${Ye}u, pixel / ${Ye}u)) - vec2i(1);
    var value = vec4<f16>(0.0h);
    if (all(xy >= vec2i(0)) && xy.x < i32(params.inputWidth) && xy.y < i32(params.inputHeight)) {
      let offset = (${st(i,"u32(xy.y)")} * params.inputWidth + u32(xy.x)) * ${n}u;
      value = inputData[offset + channel];
    }
    halo[pixel * ${u}u + channel] = value;
  }
  workgroupBarrier();
  for (var tap = 0u; tap < 9u; tap++) {
    let tapPosition = localOrigin + vec2u(tap % 3u, tap / 3u);
    let patchStart = (tapPosition.y * ${Ye}u + tapPosition.x) * ${u}u;
    for (var chunk = 0u; chunk < ${p}u; chunk++) {
      ${f}
      for (var b = 0u; b < ${mt}u; b++) {
        let patchBase = patchStart + chunk * ${mt}u + b;
        ${g}
        ${m}
      }
      ${$}
    }
  }
  ${x}
}
`}function Zo(n,e,t){const i=bt,r=fe/2+2,o=le/2+2,s=Ye,a=le+2,u=fe*le/4*Ui,p=[0,1,2,3],c=[0,1],l=["x","y","z","w"],d=n+1,h=e+1,f=y=>{const v=y?r:s,w=y?o:a,x=y?e:n,_=y?h:d,b=y?"up":"skip",B=y?"upHalo":"skipHalo";return`
      for (var i = localIndex; i < ${v*w*x}u; i += ${u}u) {
        let pixel = i / ${x}u;
        let block = i % ${x}u;
        let xy = vec2i(tile${y?" / 2u":""} + vec2u(pixel % ${v}u, pixel / ${v}u)) - vec2i(1);
        var v = vec4<f16>(0.0h);
        if (all(xy >= vec2i(0)) && xy.x < i32(params.${b}Width) && xy.y < i32(params.${b}Height)) {
          v = ${b}Input[(${st(t,"u32(xy.y)",y?0:1)} * params.${b}Width + u32(xy.x)) * ${x}u + block];
        }
        ${B}[pixel * ${_}u + block] = v;
      }`},g=y=>{const v=y?e:n,w=(y?4:9)*v,x=4*e*i*4,_=y?0:Ze*e*i*4,b=p.map(P=>{const T=P%2,I=Math.floor(P/2);return y?`let v${P} = upHalo[((localId.y + tap / 2u + ${I}u) * ${r}u + localId.x + tap % 2u + ${T}u) * ${h}u + channel];`:`let v${P} = skipHalo[((localId.y * 2u + tap / 3u + ${I}u) * ${s}u + localId.x * 2u + tap % 3u + ${T}u) * ${d}u + channel];`}).join(`
        `),B=c.map(P=>l.map((T,I)=>{const k=`weightBase${P}`,M=p.map(O=>{const J=y?`weights[${k} + ${I+O*x}u]`:`w${P}${I}`;return`partial${P}${O} = fma(${J}, vec4<f16>(v${O}.${T}), partial${P}${O});`}).join(`
        `);return y?M:`let w${P}${I} = weights[${k} + ${I}u];
        ${M}`}).join(`
        `)).join(`
        `);return`
      for (var kBase = 0u; kBase < ${w}u; kBase += ${xt}u) {
        ${c.flatMap(P=>p.map(T=>`var partial${P}${T} = vec4<f16>(0.0h);`)).join(`
        `)}
        for (var k = kBase; k < min(kBase + ${xt}u, ${w}u); k++) {
          let tap = k / ${v}u;
          let channel = k % ${v}u;
          ${b}
          let weightBase0 = (k * ${i}u + outputBlock) * 4u + ${_}u;
          let weightBase1 = weightBase0 + 4u;
          ${B}
        }
        ${c.flatMap(P=>p.map(T=>`acc${P}${T} += vec4f(partial${P}${T});`)).join(`
        `)}
      }`},m=t?.rows!==void 0,$=p.map(y=>`
    let p${y} = xy + vec2u(${y%2}u, ${Math.floor(y/2)}u);
    if (p${y}.x < params.outputWidth && ${m?`p${y}.y >= params.firstRow && p${y}.y < params.endRow`:`p${y}.y < params.outputHeight`}) {
      let dst = (${Fe(t,`p${y}.y`)} * params.outputWidth + p${y}.x) * ${i}u + outputBlock;
      ${c.map(v=>`outData[dst + ${v}u] = vec4<f16>(max(acc${v}${y}, vec4f(0.0)));`).join(`
      `)}
    }`).join("");return`enable f16;
struct Params {${ot(t)}
  outputWidth: u32, outputHeight: u32, outputBlocks: u32, inputBlocks: u32,
  upWidth: u32, upHeight: u32, skipWidth: u32, skipHeight: u32,
}
@group(0) @binding(0) var<storage, ${Z(t)}> upInput: array<vec4<f16>>;
@group(0) @binding(1) var<storage, ${Z(t)}> skipInput: array<vec4<f16>>;
@group(0) @binding(2) var<storage, read> weights: array<vec4<f16>>;
@group(0) @binding(3) var<storage, read> bias: array<vec4f>;
@group(0) @binding(4) var<storage, read_write> outData: array<vec4<f16>>;
@group(0) @binding(5) var<uniform> params: Params;
var<workgroup> upHalo: array<vec4<f16>, ${r*o*h}>;
var<workgroup> skipHalo: array<vec4<f16>, ${s*a*d}>;
@compute @workgroup_size(${fe/2}, ${le/2}, ${i/2})
fn main(@builtin(local_invocation_id) localId: vec3u, @builtin(local_invocation_index) localIndex: u32,
        @builtin(workgroup_id) groupId: vec3u) {
  let tile = groupId.xy * vec2u(${fe}u, ${le}u)${m?" + vec2u(0u, (params.firstRow & ~1u))":""};
  let xy = tile + localId.xy * 2u;
  let outputBlock = 2u * localId.z;
  ${f(!0)}
  ${f(!1)}
  workgroupBarrier();
  ${c.flatMap(y=>p.map(v=>`var acc${y}${v} = bias[outputBlock + ${y}u];`)).join(`
  `)}
  ${g(!0)}
  ${g(!1)}
  ${$}
}`}const Jo="chromium-experimental-subgroup-matrix",es="wgpu-cooperative-matrix",et=32,tt=8,He=4,ts=1024;function is(n,e="f32"){const t=n.features.has(Jo)?"tint":n.features.has(es)?"naga":void 0;if(!t||!n.features.has("subgroups"))return;const i=n.adapterInfo,r=i?.subgroupMaxSize??0;if(!i||!r||i.subgroupMinSize!==r)return;const o=e==="f16"?[["f16","f16"],["f16","f32"],["f32","f32"]]:[["f16","f32"],["f32","f32"],["f16","f16"]],s=n.features.has("shader-f16");for(const[a,u]of o)if(!(!s&&(a==="f16"||u==="f16"))){for(const p of[8,16])if(i.subgroupMatrixConfigs?.find(l=>l.componentType===a&&l.resultComponentType===u&&l.M===p&&l.N===p&&l.K===p))return{componentType:a,resultType:u,size:p,subgroupSize:r,dialect:t}}}function ns(n,e){return e.outputFragments??2}function rs(n,e,t,i){const r=n.componentType==="f16"?2:4,o=n.resultType==="f16"?2:4,s=n.size,a=(tt+2)*(et+2)*s,u=t?16:9;return r*(i?2:1)*(a+u*s*s*e)+o*He*et*s}function gr(n){const e=n.size,t=n.dialect==="naga",i=(o,s,a)=>t?`coop_mat${e}x${e}<${o}, ${a}>`:`subgroup_matrix_${s}<${o}, ${e}, ${e}>`,r=i(n.resultType,"result","C");return{left:i(n.componentType,"left","A"),right:i(n.componentType,"right","B"),result:r,load:(o,s,a,u)=>t?`coopLoadT<${o}>(&${s}[${a}], ${u})`:`subgroupMatrixLoad<${o}, row_major>(&${s}, ${a}, ${u})`,store:(o,s,a,u)=>t?`coopStoreT(${a}, &${o}[${s}], ${u});`:`subgroupMatrixStore<row_major>(&${o}, ${s}, ${a}, ${u});`,multiplyAdd:t?"coopMultiplyAdd":"subgroupMatrixMultiplyAccumulate",declare:o=>t?`var ${o}: ${r};`:`var ${o} = ${r}();`,extensions:t?"enable wgpu_cooperative_matrix;":`enable subgroups;
enable chromium_experimental_subgroup_matrix;
diagnostic(off, chromium_experimental.subgroup_matrix_uniformity);`}}function hi(n,e,t,i,r,o,s){const a=(f,g,m)=>`{
        let staged = vec4<${o}>(${g});
        let base = ${m} + i * 4u;
        ${f.array}[base] = staged.x;
        ${f.array}[base + 1u] = staged.y;
        ${f.array}[base + 2u] = staged.z;
        ${f.array}[base + 3u] = staged.w;
      }`,u=f=>e.map(g=>`
    for (var batch = 0u; batch < ${Math.ceil(g.vectors/i)}u; batch++) {
      let i = localIndex + batch * ${i}u;
      if (i < ${g.vectors}u) {
        var value = ${r}(0.0);
        ${g.read}
        ${a(g,"value",f(g))}
      }
    }`).join(""),p=f=>e.map(g=>`let ${g.array}Base = ${f} * ${(g.stride??g.vectors)*4}u;`).join(`
    `);if(!s||n<2)return`
  for (var chunk = 0u; chunk < ${n}u; chunk++) {
    let stageChunk = chunk;
    ${p("0u")}
    ${u(f=>`${f.array}Base`)}
    workgroupBarrier();
    ${t}
    workgroupBarrier();
  }`;const c=e.map(f=>Math.ceil(f.vectors/i)),l=e.map((f,g)=>Array.from({length:c[g]},(m,$)=>`
      {
        let i = localIndex + ${$*i}u;
        var value = ${r}(0.0);
        if (i < ${f.vectors}u) {
          ${f.read}
        }
        prefetch${g}_${$} = value;
      }`).join("")).join(""),d=e.map((f,g)=>Array.from({length:c[g]},(m,$)=>`var prefetch${g}_${$} = ${r}(0.0);`).join(`
    `)).join(`
    `),h=e.map((f,g)=>Array.from({length:c[g]},(m,$)=>`
      {
        let i = localIndex + ${$*i}u;
        if (i < ${f.vectors}u) ${a(f,`prefetch${g}_${$}`,`next * ${(f.stride??f.vectors)*4}u`)}
      }`).join("")).join("");return`
  {
    let stageChunk = 0u;
    ${u(()=>"0u")}
  }
  workgroupBarrier();
  for (var chunk = 0u; chunk < ${n}u; chunk++) {
    let buffer = chunk & 1u;
    let next = 1u - buffer;
    ${p("buffer")}
    ${d}
    if (chunk + 1u < ${n}u) {
      let stageChunk = chunk + 1u;
      ${l}
    }
    ${t}
    if (chunk + 1u < ${n}u) {
      ${h}
    }
    workgroupBarrier();
  }`}function mr(n,e){return n.dialect==="naga"?Array.from({length:9},(t,i)=>`{ let tap = ${i}u; ${e} }`).join(`
`):`for (var tap = 0u; tap < 9u; tap++) { ${e} }`}function os(n,e,t,i,r,o,s,a,u,p=!1,c){const l=o.size,d=o.componentType,h=o.resultType,f=et,g=f+2,m=tt+2,$=a?2:1,y=l/4,v=Math.ceil(i/y),w=s*l,x=f/l,_=He*o.subgroupSize,b=j(n),B=j(e),{left:P,right:T,load:I,store:k,multiplyAdd:M,declare:O,extensions:J}=gr(o),S=[];for(let U=0;U<2;U++)for(let L=0;L<x;L++)for(let W=0;W<s;W++)S.push(`acc${U}_${L}_${W}`);const C=S.map(O).join(`
  `),ie=Array.from({length:s},(U,L)=>`let b${L} = ${I(T,"weightTile",`weightTileBase + tap * ${l*w}u + ${L*l}u`,`${w}u`)};`).join(`
      `),A=[];for(let U=0;U<2;U++)for(let L=0;L<x;L++)A.push(`{
        let a = ${I(P,"inputTile",`inputTileBase + ((rowBase + ${U}u + ky) * ${g}u + ${L*l}u + kx) * ${l}u`,`${l}u`)};
        ${Array.from({length:s},(W,X)=>`acc${U}_${L}_${X} = ${M}(a, b${X}, acc${U}_${L}_${X});`).join(`
        `)}
      }`);const ee=`let ky = tap / 3u;
      let kx = tap % 3u;
      ${ie}
      ${A.join(`
      `)}`,$e=mr(o,ee),ne=[];if(p)for(let U=0;U<s;U++)ne.push(`{
    var pooled = vec4<f32>(-3.402823e38);
    let pixel = lane / ${y}u;
    let outputBlock = blockBase + ${U*y}u + lane % ${y}u;
    ${Array.from({length:2},(L,W)=>`
    ${Array.from({length:x},(X,me)=>k("resultTile",`resultBase + ${me*l*l}u`,`acc${W}_${me}_${U}`,`${l}u`)).join(`
    `)}
    workgroupBarrier();
    {
      let base = resultBase + pixel * ${l*2}u + (lane % ${y}u) * 4u;
      let first = vec4<f32>(resultTile[base], resultTile[base + 1u], resultTile[base + 2u], resultTile[base + 3u]);
      let second = vec4<f32>(resultTile[base + ${l}u], resultTile[base + ${l+1}u], resultTile[base + ${l+2}u], resultTile[base + ${l+3}u]);
      if (tileY + rowBase + ${W}u < params.inputHeight) {
        pooled = max(pooled, first);
        if (tileX + pixel * 2u + 1u < params.inputWidth) { pooled = max(pooled, second); }
      }
    }
    workgroupBarrier();`).join(`
    `)}
    let outputX = tileX / 2u + pixel;
    let outputY = (tileY + rowBase) / 2u;
    if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${r}u) {
      let acc = pooled + bias[outputBlock];
      outputData[(outputY * params.outputWidth + outputX) * ${r}u + outputBlock] = ${de(we("acc",t),e)};
    }
  }`);else for(let U=0;U<2;U++)for(let L=0;L<s;L++)ne.push(`{
    ${Array.from({length:x},(W,X)=>k("resultTile",`resultBase + ${X*l*l}u`,`acc${U}_${X}_${L}`,`${l}u`)).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + rowBase + ${U}u;
    for (var e = lane; e < ${f*y}u; e += ${o.subgroupSize}u) {
      let pixel = e / ${y}u;
      let outputX = tileX + pixel;
      let outputBlock = blockBase + ${L*y}u + e % ${y}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${r}u) {
        let base = resultBase + pixel * ${l}u + (e % ${y}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${r}u + outputBlock] = ${de(we("acc",t),e)};
      }
    }
    workgroupBarrier();
  }`);const be=u?(()=>{const[U,L]=u.sourceBlocks,W=X=>X===u.upsampledSource?`min(u32(inputY) / 2u, params.source${X}Height - 1u) * params.source${X}Width + min(u32(inputX) / 2u, params.source${X}Width - 1u)`:`u32(inputY) * params.source${X}Width + u32(inputX)`;return`if (block < ${U}u) {
          value = input0[(${W(0)}) * ${U}u + block];
        } else {
          value = input1[(${W(1)}) * ${L}u + block - ${U}u];
        }`})():`value = inputData[(u32(inputY) * params.inputWidth + u32(inputX)) * ${i}u + block];`,Ae=u?`struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(c)}> input0: array<${b}>;
@group(0) @binding(1) var<storage, ${Z(c)}> input1: array<${b}>;
@group(0) @binding(2) var<storage, read> weights: array<${b}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${B}>;
@group(0) @binding(5) var<uniform> params: Params;`:`struct Params {
  inputWidth: u32,
  inputHeight: u32,
  outputWidth: u32,
  outputHeight: u32,
  inputBlocks: u32,
  outputBlocks: u32,
}
@group(0) @binding(0) var<storage, ${Z(c)}> inputData: array<${b}>;
@group(0) @binding(1) var<storage, read> weights: array<${b}>;
@group(0) @binding(2) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> outputData: array<${B}>;
@group(0) @binding(4) var<uniform> params: Params;`,De=u?"params.outputWidth":"params.inputWidth",Re=u?"params.outputHeight":"params.inputHeight";return`${n==="fp16"||e==="fp16"||d==="f16"||h==="f16"?`enable f16;
`:""}${J}
${Ae}

var<workgroup> inputTile: array<${d}, ${$*m*g*l}>;
var<workgroup> weightTile: array<${d}, ${$*9*l*w}>;
var<workgroup> resultTile: array<${h}, ${He*f*l}>;

@compute @workgroup_size(${_})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${f}u;
  let tileY = workgroupId.y * ${tt}u;
  let blockBase = workgroupId.z * ${w/4}u;
  let rowBase = subgroup * 2u;
  let resultBase = subgroup * ${f*l}u;
  ${C}

  ${hi(v,[{array:"inputTile",vectors:m*g*y,read:`let pixel = i / ${y}u;
      let block = stageChunk * ${y}u + i % ${y}u;
      let inputX = i32(tileX + pixel % ${g}u) - 1;
      let inputY = i32(tileY + pixel / ${g}u) - 1;
      if (block < ${i}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(${De}) && inputY < i32(${Re})) {
        ${be}
      }`},{array:"weightTile",vectors:9*l*w/4,read:`let quad = i % ${w/4}u;
      let row = i / ${w/4}u;
      let tap = row / ${l}u;
      let inputChannel = stageChunk * ${l}u + row % ${l}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${i*4}u && outputBlock < ${r}u) {
        value = weights[((tap * ${i}u + inputChannel / 4u) * ${r}u + outputBlock) * 4u + inputChannel % 4u];
      }`}],$e,_,b,d,a)}

  ${ne.join(`
  `)}
}
`}function ss(n,e,t,i,r,o,s,a,u,p){const c=r.size,l=u?2:1,d=r.componentType,h=r.resultType,f=et,g=tt,m=f+2,$=g+2,y=f/2+2,v=g/2+2,w=c/4,x=s[a],_=s[1-a],b=Math.ceil(x/w),B=Math.ceil(_/w),P=o*c,T=g/2,I=f/2/c,k=He*r.subgroupSize,M=j(n),O=j(e),{left:J,right:S,load:C,store:ie,multiplyAdd:A,declare:ee,extensions:$e}=gr(r),ne=(N,Y,te)=>`acc${N}_${Y}_${te}`,be=[];for(let N=0;N<T;N++)for(let Y=0;Y<I;Y++)for(let te=0;te<o;te++)be.push(ee(ne(N,Y,te)));const Ae=(N,Y)=>{const te=[];for(let ke=0;ke<T;ke++)for(let pt=0;pt<I;pt++)te.push(`{
        let a = ${C(J,"inputTile",`inputTileBase + ${N(ke,pt)}`,Y)};
        ${Array.from({length:o},(Za,Jt)=>`${ne(ke,pt,Jt)} = ${A}(a, b${Jt}, ${ne(ke,pt,Jt)});`).join(`
        `)}
      }`);return te.join(`
      `)},De=N=>Array.from({length:o},(Y,te)=>`let b${te} = ${C(S,"weightTile",`weightTileBase + ${N} * ${c*P}u + ${te*c}u`,`${P}u`)};`).join(`
      `),Re=(N,Y,te)=>`(${te} * params.source${N}Width + ${Y}) * ${s[N]}u`,ue=Math.max($*m,v*y)*w,U=Ze*c*P/4,L=(N,Y,te)=>({array:"weightTile",vectors:N*c*P/4,stride:U,read:`let quad = i % ${P/4}u;
      let row = i / ${P/4}u;
      let matrix = row / ${c}u;
      let inputChannel = stageChunk * ${c}u + row % ${c}u;
      let outputBlock = blockBase + quad;
      if (inputChannel < ${Y*4}u && outputBlock < ${i}u) {
        value = weights[${te}u + ((matrix * ${Y}u + inputChannel / 4u) * ${i}u + outputBlock) * 4u + inputChannel % 4u];
      }`}),W=(N,Y,te)=>({array:"inputTile",vectors:N*Y*w,stride:ue,read:`let pixel = i / ${w}u;
      let block = stageChunk * ${w}u + i % ${w}u;
      ${te}`}),X=`let inputX = i32(tileX / 2u + pixel % ${y}u) - 1;
      let inputY = i32(tileY / 2u + pixel / ${y}u) - 1;
      if (block < ${x}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.source${a}Width) && inputY < i32(params.source${a}Height)) {
        value = input${a}[${Re(a,"u32(inputX)","u32(inputY)")} + block];
      }`,me=1-a,Ee=`let inputX = i32(tileX + pixel % ${m}u) - 1;
      let inputY = i32(tileY + pixel / ${m}u) - 1;
      if (block < ${_}u && inputX >= 0 && inputY >= 0 &&
          inputX < i32(params.outputWidth) && inputY < i32(params.outputHeight)) {
        value = input${me}[${Re(me,"u32(inputX)","u32(inputY)")} + block];
      }`,lt=[];for(let N=0;N<2;N++)for(let Y=0;Y<2;Y++)lt.push(`{
      let matrix = phase * 4u + ${N*2+Y}u;
      let offsetY = select(${Mt[0][N]+1}u, ${Mt[1][N]+1}u, phaseY == 1u);
      let offsetX = select(${Mt[0][Y]+1}u, ${Mt[1][Y]+1}u, phaseX == 1u);
      ${De("matrix")}
      ${Ae((te,ke)=>`((${te}u + offsetY) * ${y}u + ${ke*c}u + offsetX) * ${c}u`,`${c}u`)}
    }`);const Hr=`let ky = tap / 3u;
      let kx = tap % 3u;
      ${De("tap")}
      ${Ae((N,Y)=>`((phaseY + ${N*2}u + ky) * ${m}u + phaseX + kx + ${Y*c*2}u) * ${c}u`,`${c*2}u`)}`,jr=mr(r,Hr),Gi=[];for(let N=0;N<T;N++)for(let Y=0;Y<o;Y++)Gi.push(`{
    ${Array.from({length:I},(te,ke)=>ie("resultTile",`resultBase + ${ke*c*c}u`,ne(N,ke,Y),`${c}u`)).join(`
    `)}
    workgroupBarrier();
    let outputY = tileY + phaseY + ${N*2}u;
    for (var e = lane; e < ${f/2*w}u; e += ${r.subgroupSize}u) {
      let pixel = e / ${w}u;
      let outputX = tileX + phaseX + pixel * 2u;
      let outputBlock = blockBase + ${Y*w}u + e % ${w}u;
      if (outputX < params.outputWidth && outputY < params.outputHeight && outputBlock < ${i}u) {
        let base = resultBase + pixel * ${c}u + (e % ${w}u) * 4u;
        let acc = vec4<f32>(f32(resultTile[base]), f32(resultTile[base + 1u]),
          f32(resultTile[base + 2u]), f32(resultTile[base + 3u])) + bias[outputBlock];
        outputData[(outputY * params.outputWidth + outputX) * ${i}u + outputBlock] = ${de(we("acc",t),e)};
      }
    }
    workgroupBarrier();
  }`);return`${n==="fp16"||e==="fp16"||d==="f16"||h==="f16"?`enable f16;
`:""}${$e}
struct Params {
  outputWidth: u32,
  outputHeight: u32,
  outputBlocks: u32,
  inputBlocks: u32,
  source0Width: u32,
  source0Height: u32,
  source1Width: u32,
  source1Height: u32,
}
@group(0) @binding(0) var<storage, ${Z(p)}> input0: array<${M}>;
@group(0) @binding(1) var<storage, ${Z(p)}> input1: array<${M}>;
@group(0) @binding(2) var<storage, read> weights: array<${M}>;
@group(0) @binding(3) var<storage, read> bias: array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> outputData: array<${O}>;
@group(0) @binding(5) var<uniform> params: Params;

var<workgroup> inputTile: array<${d}, ${l*ue*4}>;
var<workgroup> weightTile: array<${d}, ${l*U*4}>;
var<workgroup> resultTile: array<${h}, ${He*(f/2)*c}>;

@compute @workgroup_size(${k})
fn main(
  @builtin(local_invocation_index) localIndex: u32,
  @builtin(workgroup_id) workgroupId: vec3<u32>,
  @builtin(subgroup_id) subgroup: u32,
  @builtin(subgroup_invocation_id) lane: u32
) {
  let tileX = workgroupId.x * ${f}u;
  let tileY = workgroupId.y * ${g}u;
  let blockBase = workgroupId.z * ${P/4}u;
  let phase = subgroup;
  let phaseY = subgroup >> 1u;
  let phaseX = subgroup & 1u;
  let resultBase = subgroup * ${f/2*c}u;
  ${be.join(`
  `)}

  ${hi(b,[W(v,y,X),L(Ze,x,0)],lt.join(`
    `),k,M,d,u)}

  ${hi(B,[W($,m,Ee),L(9,_,Ze*x*i*4)],jr,k,M,d,u)}

  ${Gi.join(`
  `)}
}
`}function as(n,e="auto"){const t=n.features.has("shader-f16");if(e==="fp16"&&!t)throw new Error("OIDN FP16 was requested but the OIDNGPUDevice does not have shader-f16 enabled");return e==="auto"?t?"fp16":"fp32":e}class us{_device;precision;kernelSetting;gemm;maxSpatialInputBlocks;subgroupsAvailable;subgroupMatrix;subgroupMatrixOutputFragments;subgroupMatrixSubPixel;subgroupMatrixDoubleBuffer;model;subPixelDecoders=new Map;_subgroupMatrixFixedFragments;_quadConvEnabled;_quadConvLayers=new Set;_gemmByOutputBlocks=new Map;constructor(e,t,i,r){this._device=e,this.precision=as(e,i.precision??"auto"),this.kernelSetting=i.kernel??"auto";const o=i.gemm?.workgroupSize??[8,8];if(this.gemm=Object.freeze({tilePolicy:i.gemm?.tilePolicy??(i.gemm?.workgroupSize?"fixed":"output-aligned"),decoderLoad:i.gemm?.decoderLoad??"per-load",decoderSubPixel:i.gemm?.decoderSubPixel??this.precision==="fp16",unrollRows:i.gemm?.unrollRows??!1,poolLayout:i.gemm?.poolLayout??"channels",sharedLayout:i.gemm?.sharedLayout??(this.precision==="fp16"?"padded-input":"padded"),accumulationOrder:i.gemm?.accumulationOrder??"k-major",finalLayer:i.gemm?.finalLayer??"shared-auto",loadMode:i.gemm?.loadMode??"native",addressMode:i.gemm?.addressMode??"incremental",weightLayout:i.gemm?.weightLayout??"k-major",rowsPerThread:i.gemm?.rowsPerThread??8,workgroupSize:Object.freeze([o[0],o[1]])}),!["fixed","output-aligned"].includes(this.gemm.tilePolicy))throw new Error(`Unsupported GEMM tile policy: ${this.gemm.tilePolicy}`);if(!["per-load","source-first"].includes(this.gemm.decoderLoad))throw new Error(`Unsupported GEMM decoder load: ${this.gemm.decoderLoad}`);if(!["spatial","channels"].includes(this.gemm.poolLayout))throw new Error(`Unsupported GEMM pool layout: ${this.gemm.poolLayout}`);if(!["linear","padded","padded-input","padded-weights"].includes(this.gemm.sharedLayout))throw new Error(`Unsupported GEMM shared layout: ${this.gemm.sharedLayout}`);if(!["k-major","row-major"].includes(this.gemm.accumulationOrder))throw new Error(`Unsupported GEMM accumulation order: ${this.gemm.accumulationOrder}`);if(!["direct","shared-input","shared-input-weights","shared-auto"].includes(this.gemm.finalLayer))throw new Error(`Unsupported GEMM final layer: ${this.gemm.finalLayer}`);if(!["native","packed-weights","packed-all"].includes(this.gemm.loadMode))throw new Error(`Unsupported GEMM load mode: ${this.gemm.loadMode}`);if(!["analytic","incremental","base-offset"].includes(this.gemm.addressMode))throw new Error(`Unsupported GEMM address mode: ${this.gemm.addressMode}`);if(!["output-major","k-major"].includes(this.gemm.weightLayout))throw new Error(`Unsupported GEMM weight layout: ${this.gemm.weightLayout}`);const s=pe(this.gemm),a=(Ce(this.gemm).input+Ce(this.gemm).weights)*4*(this.precision==="fp16"?2:4);if(![2,4,8].includes(s.rowsPerThread)||![4,8,16].includes(s.workgroupX)||![4,8].includes(s.workgroupY)||o.length!==2||s.workgroupX>e.limits.maxComputeWorkgroupSizeX||s.workgroupY>e.limits.maxComputeWorkgroupSizeY||s.workgroupX*s.workgroupY>e.limits.maxComputeInvocationsPerWorkgroup||a>e.limits.maxComputeWorkgroupStorageSize)throw new Error("Unsupported GEMM tile configuration for this OIDNGPUDevice");this.subgroupsAvailable=e.features.has("subgroups");const u=e.limits;this._quadConvEnabled=r&&this.kernelSetting==="auto"&&!i.gemm&&this.precision==="fp16"&&this.subgroupsAvailable&&t.spec.family==="oidn-unet-small"&&u.maxComputeWorkgroupSizeX>=fe/2&&u.maxComputeWorkgroupSizeY>=le/2&&u.maxComputeInvocationsPerWorkgroup>=fe*le/4*Ui&&u.maxComputeWorkgroupStorageSize>=ni(mt,le);const p=i.subgroupMatrix??{},c=this.kernelSetting==="subgroup-matrix"?is(e,p.accumulation):void 0;this.subgroupMatrixOutputFragments=c?ns(c,p):0,this.subgroupMatrixSubPixel=p.subPixel??!0,this._subgroupMatrixFixedFragments=p.outputFragments!==void 0;const l=h=>c!==void 0&&rs(c,this.subgroupMatrixOutputFragments,this.subgroupMatrixSubPixel,h)<=e.limits.maxComputeWorkgroupStorageSize;if(c&&p.outputFragments===void 0&&!l(!1)&&(this.subgroupMatrixOutputFragments=1),this.subgroupMatrixDoubleBuffer=(p.doubleBuffer??!1)&&l(!0),c&&He*c.subgroupSize<=e.limits.maxComputeInvocationsPerWorkgroup&&He*c.subgroupSize<=e.limits.maxComputeWorkgroupSizeX&&l(this.subgroupMatrixDoubleBuffer)&&(this.subgroupMatrix=c),this.maxSpatialInputBlocks=this.precision==="fp16"&&e.limits.maxComputeInvocationsPerWorkgroup>=Q*Q&&e.limits.maxComputeWorkgroupSizeX>=Q&&e.limits.maxComputeWorkgroupSizeY>=Q?Math.floor(e.limits.maxComputeWorkgroupStorageSize/(_e*_e*4*2)):0,t.inputChannels%3!==0||t.inputChannels<3||t.inputChannels>9)throw new Error(`Native OIDN expects 3, 6, or 9 input channels, got ${t.inputChannels}`);this.model={spec:t.spec,inputChannels:t.inputChannels,outputChannels:t.outputChannels,channelsByValue:new Map(t.channelsByValue),convChannels:new Map(t.convChannels)};const d=Lt(this.model,{fuseConvPool:!1});if(this._quadConvEnabled)for(const h of d.nodes){if(h.op!=="conv2d"||h.activation!=="relu"||h.id===this.model.spec.output)continue;const{inputChannels:f,outputChannels:g}=this.model.convChannels.get(h.id);if(g!==bt*4||u.maxComputeWorkgroupStorageSize<ni(F(f),le/2))continue;((h.id==="enc_conv1"||h.id==="enc_conv2"||h.id==="enc_conv3"||h.id==="enc_conv4")&&f===32||h.id==="dec_conv1b"&&(f===32||f===64)||h.id==="dec_conv2b"&&f===64)&&this._quadConvLayers.add(h.id)}for(const h of d.nodes){if(h.op==="fusedUpsampleConcatConv2d"){const f=this.subPixelDecoder(h);f&&this.subPixelDecoders.set(h.conv.id,f)}if(h.op!=="conv2d"&&h.op!=="maxPool2d"&&h.op!=="fusedUpsampleConcatConv2d")throw new Error(`Native OIDN descriptor ${t.spec.id} leaves unsupported ${h.op} node ${h.id} after graph optimization`)}}isQuadLayer(e){return this._quadConvLayers.has(e)}pipelineSpec(e,t,i=this.subgroupMatrixOutputFragments,r){const o=this._kernelSpec(e,t,i,r);if(r?.rows&&!o.rowTile)throw new Error(`Unsupported layered kernel ${o.key}`);return r?{...o,key:lr(r)+o.key}:o}_kernelSpec(e,t,i,r){const o=r?.rows!==void 0;if(e.op==="conv2d"){const s=t?"fp32":this.precision,a=F(this.model.convChannels.get(e.id).inputChannels),u=F(this.model.convChannels.get(e.id).outputChannels),p=this._gemmForOutput(u),c=this.selectConvKernel(a,t,e.id),l=p.finalLayer==="shared-input-weights"||p.finalLayer==="shared-auto"&&ln(this.precision,a,!0)<=this._device.limits.maxComputeWorkgroupStorageSize;return c!=="subgroup-matrix"&&t&&this.model.convChannels.get(e.id).outputChannels===3&&(this.kernelSetting==="auto"||this.kernelSetting==="implicit-gemm"||this.kernelSetting==="subgroup-matrix")&&p.finalLayer!=="direct"&&this._device.limits.maxComputeWorkgroupSizeX>=8&&this._device.limits.maxComputeWorkgroupSizeY>=8&&this._device.limits.maxComputeInvocationsPerWorkgroup>=64&&ln(this.precision,a,l)<=this._device.limits.maxComputeWorkgroupStorageSize?{key:`conv-final-rgb/${this.precision}/${e.activation}/in${a}/weights-${l?"shared":"storage"}`,kernel:"direct",code:Lo(this.precision,e.activation,a,l,r),rowTile:o?{kind:"rgb",width:8,height:8}:void 0}:this._quadConvLayers.has(e.id)?this._quadPipelineSpec(a,!1,r):c==="subgroup-matrix"?this._subgroupMatrixSpec(`conv/${e.activation}/in${a}/out${u}`,s,e.activation,a,u,i,void 0,!1,r):{key:`conv-${c}/${this.precision}/${s}/${e.activation}/in${a}/out${u}`+(c==="implicit-gemm"?`/address-${p.addressMode}/weights-${p.weightLayout}-v1/tile-${p.workgroupSize.join("x")}-r${p.rowsPerThread}/loads-${p.loadMode}/shared-${p.sharedLayout}/acc-${p.accumulationOrder}/unroll-${Number(p.unrollRows)}`:""),kernel:c,code:c==="implicit-gemm"?Ho(this.precision,s,e.activation,a,u,p,r):c==="spatial"?Xo(this.precision,s,e.activation,a,u,r):c==="subgroup"?No(this.precision,s,e.activation,a,u,r):Ro(this.precision,s,e.activation,a,u,r),rowTile:o&&c==="implicit-gemm"?{kind:"gemm",width:pe(p).tileM,height:1}:void 0}}if(e.op==="maxPool2d"){const s=F(this.model.channelsByValue.get(e.id)),a=this._coalescedPool();return{key:`max-pool/${this.precision}/out${s}/${a?"channels":"spatial"}`,kernel:"direct",code:Go(this.precision,s,a,r),rowTile:o?{kind:"pool",width:8,height:8}:void 0}}if(e.op==="fusedConvReluMaxPool2d"){const s=F(this.model.convChannels.get(e.conv.id).inputChannels),a=F(this.model.convChannels.get(e.conv.id).outputChannels);return this._quadConvLayers.has(e.conv.id)?this._quadPipelineSpec(s,!0,r):this._matrixPool()?this._subgroupMatrixSpec(`conv-pool/${e.conv.activation}/in${s}/out${a}`,this.precision,e.conv.activation,s,a,i,void 0,!0,r):{key:`conv-pool/${this.precision}/${e.conv.activation}/in${s}/out${a}`,kernel:"direct",code:Yo(this.precision,e.conv.activation,s,a,r)}}if(e.op==="fusedUpsampleConcatConv2d"){if(e.inputs.length!==2)throw new Error(`Native fused decoder ${e.id} requires two inputs`);const s=e.inputs.map(m=>F(this.model.channelsByValue.get(m.value))),a=e.inputs.findIndex(m=>m.upsample);if(a!==0&&a!==1)throw new Error(`Native fused decoder ${e.id} has no upsample input`);const u=s[0]+s[1],p=t?"fp32":this.precision,c=this.selectConvKernel(u,t),l=c==="subgroup"?"direct":c,d=F(this.model.convChannels.get(e.conv.id).outputChannels);if(this._quadConvEnabled&&e.id==="dec_conv1a"&&e.conv.activation==="relu"&&a===0&&s[0]===8&&s[1]<=3&&d===bt&&this.subPixelDecoder(e))return{key:`decoder-spatial-quad/in${s.join("+")}`,kernel:"spatial",quad:!0,code:Zo(s[1],s[0],r),rowTile:o?{kind:"quad-decoder",width:fe,height:le}:void 0};if(l==="subgroup-matrix"&&this.subPixelDecoder(e)){const m=this.subgroupMatrix;return{key:`subgroup-matrix-subpixel/${this.precision}/${p}/${m.dialect}/${m.componentType}-${m.resultType}-${m.size}-sg${m.subgroupSize}/n${i}${this.subgroupMatrixDoubleBuffer?"-db":""}/${e.conv.activation}/${s.join("+")}/out${d}/up${a}`,kernel:"subgroup-matrix",code:ss(this.precision,p,e.conv.activation,d,m,i,s,a,this.subgroupMatrixDoubleBuffer,r)}}if(l==="subgroup-matrix")return this._subgroupMatrixSpec(`decoder/${e.conv.activation}/${s.join("+")}/out${d}/up${a}`,p,e.conv.activation,u,d,i,{sourceBlocks:s,upsampledSource:a},!1,r);const h=this._gemmForOutput(d),f=l==="implicit-gemm"&&this.subPixelDecoder(e)!==void 0;return{key:`decoder-${l}${f?"-subpixel":""}/${this.precision}/${p}/${e.conv.activation}/${s.join("+")}/out${d}/up${a}`+(l==="implicit-gemm"?`/address-${h.addressMode}/weights-${h.weightLayout}-v1/tile-${h.workgroupSize.join("x")}-r${h.rowsPerThread}/loads-${h.loadMode}/shared-${h.sharedLayout}/acc-${h.accumulationOrder}/unroll-${Number(h.unrollRows)}/decoder-${h.decoderLoad}`:""),kernel:l,code:l==="implicit-gemm"?(f?Vo:jo)(this.precision,p,e.conv.activation,s,a,d,h,r):l==="spatial"?Ko(this.precision,p,e.conv.activation,s,a,d,r):qo(this.precision,p,e.conv.activation,s,a,d,r),rowTile:o&&f?{kind:"subpixel",width:pe(h).tileM,height:1}:void 0}}throw new Error(`Native OIDN does not implement unfused ${e.op} node ${e.id}`)}subPixelDecoder(e){if(e.id===this.model.spec.output||e.inputs.length!==2)return;const t=this.selectConvKernel(F(this.model.convChannels.get(e.conv.id).inputChannels),!1);if(!(t==="subgroup-matrix"&&this.subgroupMatrixSubPixel)&&!(t==="implicit-gemm"&&this.gemm.decoderSubPixel&&this.gemm.weightLayout==="k-major"))return;const i=e.inputs[0].upsample?0:e.inputs[1].upsample?1:-1;if(i!==-1)return{sourceBlocks:e.inputs.map(r=>F(this.model.channelsByValue.get(r.value))),upsampledSource:i}}_subgroupMatrixSpec(e,t,i,r,o,s,a,u=!1,p){const c=this.subgroupMatrix;return{key:`subgroup-matrix/${this.precision}/${t}/${c.dialect}/${c.componentType}-${c.resultType}-${c.size}-sg${c.subgroupSize}/n${s}${this.subgroupMatrixDoubleBuffer?"-db":""}/${e}`,kernel:"subgroup-matrix",code:os(this.precision,t,i,r,o,c,s,this.subgroupMatrixDoubleBuffer,a,u,p)}}fragmentsFor(e){const t=Math.min(this.subgroupMatrixOutputFragments,Math.ceil(F(e.channels)*4/this.subgroupMatrix.size));return this._subgroupMatrixFixedFragments||t===1?t:Math.ceil(e.width/et)*Math.ceil(e.height/tt)*Math.ceil(F(e.channels)*4/(t*this.subgroupMatrix.size))<ts?1:t}_gemmForOutput(e){if(this.gemm.tilePolicy!=="output-aligned"||this.gemm.workgroupSize[0]!==8||e<=0||e%16!==0)return this.gemm;const t=this._gemmByOutputBlocks.get(e);if(t)return t;const i=Object.freeze({...this.gemm,workgroupSize:Object.freeze([16,this.gemm.workgroupSize[1]])}),r=pe(i),o=Ce(i),s=this._device.limits,u=r.workgroupX<=s.maxComputeWorkgroupSizeX&&r.workgroupY<=s.maxComputeWorkgroupSizeY&&r.workgroupX*r.workgroupY<=s.maxComputeInvocationsPerWorkgroup&&(o.input+o.weights)*4*(this.precision==="fp16"?2:4)<=s.maxComputeWorkgroupStorageSize?i:this.gemm;return this._gemmByOutputBlocks.set(e,u),u}_matrixPool(){const e=this.subgroupMatrix;return this.model.spec.family==="oidn-unet-large"&&this.precision==="fp16"&&e?.dialect==="naga"&&e.size===8&&e.subgroupSize===32&&e.componentType==="f16"&&e.resultType==="f32"}convPoolOptions(){return this._matrixPool()?{fuseConvPool:!0}:{fuseConvPool:this._quadConvLayers.size>0,fuseConvPoolLayers:this._quadConvLayers}}_quadTileHeight(e){return this._device.limits.maxComputeWorkgroupStorageSize>=ni(e,le)?le:le/2}_quadPipelineSpec(e,t,i){const r=this._quadTileHeight(e);return{key:`conv-spatial-quad/in${e}/${t?"pool":"relu"}/h${r}`,kernel:"spatial",quad:!0,code:Qo(e,t,r,i),rowTile:i?.rows?{kind:t?"quad-pool":"quad",width:fe,height:r}:void 0}}_coalescedPool(){return this.gemm.poolLayout==="channels"&&(this.kernelSetting==="auto"||this.kernelSetting==="implicit-gemm"||this.kernelSetting==="subgroup-matrix")}selectConvKernel(e,t,i){const r=this.precision==="fp16"&&e<=this.maxSpatialInputBlocks;return this.kernelSetting==="direct"?"direct":this.kernelSetting==="spatial"?r?"spatial":"direct":this.kernelSetting==="implicit-gemm"?t?"direct":"implicit-gemm":this.kernelSetting==="subgroup"?this.subgroupsAvailable?"subgroup":"direct":this.kernelSetting==="subgroup-matrix"?t?this.subgroupMatrix?.dialect==="naga"?"subgroup-matrix":"direct":this.subgroupMatrix?"subgroup-matrix":"implicit-gemm":t?"direct":i&&this._quadConvLayers.has(i)?"spatial":"implicit-gemm"}dispatchGroups(e,t,i,r,o){const s=F(t.channels);if(e.op==="maxPool2d"&&this._coalescedPool()){const a=Math.ceil(t.width*s/re),u=this._device.limits.maxComputeWorkgroupsPerDimension;return[Math.min(a,u),Math.ceil(t.height/re),Math.ceil(a/u)]}if(i==="subgroup-matrix"){const a=e.op==="fusedConvReluMaxPool2d"?2:1;return[Math.ceil(t.width*a/et),Math.ceil(t.height*a/tt),Math.ceil(s/(o*this.subgroupMatrix.size/4))]}if(r){const a=e.op==="fusedConvReluMaxPool2d",u=a?e.conv.id:e.id,p=F(this.model.convChannels.get(u).inputChannels),c=a?2:1,l=e.op==="fusedUpsampleConcatConv2d"?le:this._quadTileHeight(p);return[Math.ceil(t.width*c/fe),Math.ceil(t.height*c/l),1]}if(i==="implicit-gemm"){const a=pe(this._gemmForOutput(s)),u=e.op==="fusedUpsampleConcatConv2d"&&this.subPixelDecoder(e)!==void 0,p=u?Math.ceil(t.width/2)*Math.ceil(t.height/2):t.width*t.height;return[Math.ceil(p/a.tileM),Math.ceil(s/a.tileNBlocks),u?4:1]}return[Math.ceil(t.width/re),Math.ceil(t.height/re),s]}}function cs(n,e){return n.width*n.height*F(n.channels)*4*e}function ls(n){return n.op==="concat"?n.inputs:n.op==="fusedUpsampleConcatConv2d"?n.inputs.map(e=>e.value):[n.input]}function ps(n,e){const t=n.nodes.some(a=>a.op==="fusedConvReluMaxPool2d"),i=[],r=new Map;n.nodes.forEach((a,u)=>{for(const p of ls(a))r.set(p,u)}),r.set(n.spec.output,n.nodes.length);const o=(a,u,p,c)=>{const l=cs(u,p),d=i.filter(f=>f.lastUse<c);let h=d.filter(f=>f.capacity>=l).sort((f,g)=>f.capacity-g.capacity)[0];!h&&t&&(h=d.sort((f,g)=>g.capacity-f.capacity)[0]),h||(h={capacity:0,lastUse:-2,values:[]},i.push(h)),h.capacity=Math.max(h.capacity,l),h.lastUse=r.get(a)??-1,h.values.push(a)},s=e==="fp16"?2:4;return o(n.spec.input,n.inputShape,s,-1),n.plannedNodes.forEach(({node:a,outputShape:u},p)=>{o(a.id,u,a.id===n.spec.output?4:s,p)}),i}function _r(n,e){const t=j(n),i=Array.from({length:e},(a,u)=>`@group(0) @binding(${u}) var<storage, read> input${u}: array<vec4<f32>>;`).join(`
`),r=Array.from({length:e},(a,u)=>{const p=u*3;return`if (channel < ${p+3}u) { return input${u}[pixel][channel - ${p}u]; }`}).join(`
  `),o=e,s=e+1;return`${xe(n)}
struct Params {
  width: u32,
  height: u32,
  outputBlocks: u32,
  inputChannels: u32,
}
${i}
@group(0) @binding(${o}) var<storage, read_write> outputData: array<${t}>;
@group(0) @binding(${s}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${r}
  return 0.0;
}

@compute @workgroup_size(${re}, ${re}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.outputBlocks) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let firstChannel = gid.z * 4u;
  let value = vec4<f32>(
    readChannel(pixel, firstChannel),
    readChannel(pixel, firstChannel + 1u),
    readChannel(pixel, firstChannel + 2u),
    readChannel(pixel, firstChannel + 3u)
  );
  outputData[pixel * params.outputBlocks + gid.z] = ${de("value",n)};
}
`}let ft;function wr(n){const e=n&32768?-1:1,t=n>>>10&31,i=n&1023;return t===0?e*i*2**-24:t===31?i===0?e*(1/0):NaN:e*(1+i/1024)*2**(t-15)}const dn=new DataView(new ArrayBuffer(4));function $r(n){dn.setFloat32(0,n);const e=dn.getUint32(0),t=e>>>16&32768,i=e>>>23&255,r=e&8388607;if(i===255)return t|31744|(r?512:0);const o=i-127+15;if(o>=31)return t|31744;if(o<=0){if(o<-10)return t;const u=r|8388608,p=14-o,c=u>>>p,l=u&(1<<p)-1,d=1<<p-1,h=l>d||l===d&&c&1?c+1:c;return t|h}const s=o<<10|r>>>13,a=r&8191;return t|(a>4096||a===4096&&s&1?s+1:s)}function ds(){if(!ft){ft=new Float32Array(65536);for(let n=0;n<ft.length;n++)ft[n]=wr(n)}return ft}function Dt(n){if(n.desc.dataType==="Float32")return new Float32Array(n.data.buffer,n.data.byteOffset,n.data.byteLength/4);const e=new Uint16Array(n.data.buffer,n.data.byteOffset,n.data.byteLength/2),t=new Float32Array(e.length);if(e.length<4096)for(let i=0;i<e.length;i++)t[i]=wr(e[i]);else{const i=ds();for(let r=0;r<e.length;r++)t[r]=i[e[r]]}return t}function kt(n,e,t,i){const r=Ai(t.byteLength,4),o=n.createBuffer({label:e,size:r,usage:i,mappedAtCreation:!0});return new Uint8Array(o.getMappedRange()).set(t),o.unmap(),o}function hn(n,e,t){const i=new Uint32Array(Ai(t.length,4));return i.set(t),kt(n,e,new Uint8Array(i.buffer,i.byteOffset,i.byteLength),ae.UNIFORM)}function hs(n,e,t,i,r){const o=F(t.inputChannels),s=F(t.outputChannels),a=s*t.kernelHeight*t.kernelWidth*o*4*4,u=i==="fp16"&&t.weight.desc.dataType==="Float16",p=i==="fp16"?new Uint16Array(a):void 0,c=p?void 0:new Float32Array(a),l=u?new Uint16Array(t.weight.data.buffer,t.weight.data.byteOffset,t.weight.data.byteLength/2):void 0,d=l?void 0:Dt(t.weight);for(let g=0;g<s;g++)for(let m=0;m<t.kernelHeight;m++)for(let $=0;$<t.kernelWidth;$++)for(let y=0;y<o;y++)for(let v=0;v<4;v++){const w=g*4+v;for(let x=0;x<4;x++){const _=y*4+x,B=(r==="k-major"?(((m*t.kernelWidth+$)*o+y)*s+g)*16:(((g*t.kernelHeight+m)*t.kernelWidth+$)*o+y)*16)+x*4+v;if(w<t.outputChannels&&_<t.inputChannels){const P=((w*t.inputChannels+_)*t.kernelHeight+m)*t.kernelWidth+$;p?p[B]=l?l[P]:$r(d[P]):c[B]=d[P]}}}const h=new Float32Array(s*4);h.set(Dt(t.bias));const f=kt(n,`oidn/${e}/weights/${i}/${r}`,p?new Uint8Array(p.buffer):new Uint8Array(c.buffer),ae.STORAGE);try{return{weights:f,weightLayout:r,bias:kt(n,`oidn/${e}/bias`,new Uint8Array(h.buffer),ae.STORAGE)}}catch(g){throw f.destroy(),g}}function fs(n,e,t,i,r,o){const s=F(t.outputChannels),a=r[o],u=r[1-o],p=o===0?0:r[0]*4,c=o===0?r[0]*4:0,l=Ze*a*s*16,d=new Float32Array(l+9*u*s*16),h=Dt(t.weight),f=(y,v,w,x)=>y<t.outputChannels&&v<t.inputChannels?h[((y*t.inputChannels+v)*3+w)*3+x]:0;for(let y=0;y<s*4;y++){const v=y>>2,w=y&3;for(let x=0;x<a*4;x++)for(let _=0;_<4;_++)for(let b=0;b<4;b++){let B=0;for(const T of pn[_>>1][b>>1])for(const I of pn[_&1][b&1])B+=f(y,p+x,T,I);const P=((_*4+b)*a+(x>>2))*s+v;d[P*16+(x&3)*4+w]=B}for(let x=0;x<u*4;x++)for(let _=0;_<9;_++){const b=(_*u+(x>>2))*s+v;d[l+b*16+(x&3)*4+w]=f(y,c+x,_/3|0,_%3)}}let g;if(i==="fp16"){const y=new Uint16Array(d.length);for(let v=0;v<d.length;v++)y[v]=$r(d[v]);g=new Uint8Array(y.buffer)}else g=new Uint8Array(d.buffer);const m=new Float32Array(s*4);m.set(Dt(t.bias));const $=kt(n,`oidn/${e}/weights/${i}/subpixel`,g,ae.STORAGE);try{return{weights:$,weightLayout:"k-major",bias:kt(n,`oidn/${e}/bias`,new Uint8Array(m.buffer),ae.STORAGE)}}catch(y){throw $.destroy(),y}}const fn=new WeakMap;function gs(n){let e=fn.get(n);return e||(e=new Map,fn.set(n,e)),e}class ms{_device;usedKernels=new Set;get weightBuffers(){return[...this._packedConvs.values()].flatMap(e=>[e.weights,e.bias])}precision;kernelSetting;gemm;maxSpatialInputBlocks;subgroupsAvailable;subgroupMatrix;subgroupMatrixOutputFragments;subgroupMatrixSubPixel;subgroupMatrixDoubleBuffer;_model;_kernels;_packedConvs=new Map;_pipelineCache;_executionCache=new Map;_retiredExecutions=new Set;_clock=0;_shapeCacheSize;_profileNextExecution=!1;_profileOperations=0;_resources=new pr;_disposed=!1;constructor(e,t,i={},r=!1){this._device=e,this._pipelineCache=gs(e);const o=new us(e,t,i,r);this._kernels=o,this.precision=o.precision,this.kernelSetting=o.kernelSetting,this.gemm=o.gemm,this.maxSpatialInputBlocks=o.maxSpatialInputBlocks,this.subgroupsAvailable=o.subgroupsAvailable,this.subgroupMatrix=o.subgroupMatrix,this.subgroupMatrixOutputFragments=o.subgroupMatrixOutputFragments,this.subgroupMatrixSubPixel=o.subgroupMatrixSubPixel,this.subgroupMatrixDoubleBuffer=o.subgroupMatrixDoubleBuffer,this._model=o.model,this._shapeCacheSize=Math.max(1,i.shapeCacheSize??2);try{for(const[s,a]of t.convTensors){const u=this._kernels.selectConvKernel(F(a.inputChannels),s===t.spec.output,s),p=u==="implicit-gemm"?this.gemm.weightLayout:u==="subgroup-matrix"?"k-major":"output-major",c=o.subPixelDecoders.get(s),l=c?fs(e,s,a,this.precision,c.sourceBlocks,c.upsampledSource):hs(e,s,a,this.precision,p);this._resources.track("gpu-buffer",l.weights),this._resources.track("gpu-buffer",l.bias),this._packedConvs.set(s,l)}}catch(s){for(const a of this._packedConvs.values())this._releaseBuffer(a.weights),this._releaseBuffer(a.bias);throw this._packedConvs.clear(),s}}_pipeline(e,t){let i=this._pipelineCache.get(e);return i||(i=this._device.createComputePipeline({label:`oidn/${e}`,layout:"auto",compute:{module:this._device.createShaderModule({label:`oidn/${e}`,code:t}),entryPoint:"main"}}),this._pipelineCache.set(e,i)),i}_nodePipelineSpec(e,t,i,r){return this._kernels.pipelineSpec(e,t,i,r)}_convPoolOptions(){return this._kernels.convPoolOptions()}_nodePipeline(e,t){const{key:i,code:r}=this._nodePipelineSpec(e,t);return this._pipeline(i,r)}_planActivationSlots(e){return ps(e,this.precision)}_createExecution(e,t){const i=di(this._model,e,t,this._convPoolOptions()),r=new Map,o=[],s=this._planActivationSlots(i),a=[],u=p=>(a.push(p),this._resources.track("gpu-buffer",p));try{s.forEach((w,x)=>{const _=u(this._device.createBuffer({label:`oidn/activation/${e}x${t}/${x}`,size:Ai(w.capacity,4),usage:ae.STORAGE|ae.COPY_SRC|ae.COPY_DST}));o.push({buffer:_,capacity:w.capacity});for(const b of w.values)r.set(b,_)});const p=this._model.inputChannels/3,c=`pack/${this.precision}/${p}`,l=this._pipeline(c,_r(this.precision,p)),d=[],h=[],f=[],g=[],m=[],$=[],y=[];i.plannedNodes.forEach(({node:w,outputShape:x},_)=>{const b=w.id===i.spec.output,B=this.subgroupMatrix?this._kernels.fragmentsFor(x):0,P=this._nodePipelineSpec(w,b,B);P.kernel&&this.usedKernels.add(P.kernel);const T=this._pipeline(P.key,P.code);d.push(T),h.push(P.kernel??"direct"),f.push(P.quad??!1),g.push(P.kernel==="subgroup-matrix"?B:0),m.push(this._nodeDispatchGroups(w,x,h[_],f[_],g[_]));const I=r.get(w.id);let k,M,O;if(w.op==="conv2d"){const S=i.valueShapes.get(w.input);O=w.id,M=[S.width,S.height,x.width,x.height,F(S.channels),F(x.channels)];const C=this._packedConvs.get(O);k=[{binding:0,resource:{buffer:r.get(w.input)}},{binding:1,resource:{buffer:C.weights}},{binding:2,resource:{buffer:C.bias}},{binding:3,resource:{buffer:I}}]}else if(w.op==="maxPool2d"){const S=i.valueShapes.get(w.input);M=[S.width,S.height,x.width,x.height,F(x.channels)],k=[{binding:0,resource:{buffer:r.get(w.input)}},{binding:1,resource:{buffer:I}}]}else if(w.op==="fusedConvReluMaxPool2d"){const S=i.valueShapes.get(w.input);O=w.conv.id,M=[S.width,S.height,x.width,x.height,F(S.channels),F(x.channels)];const C=this._packedConvs.get(O);k=[{binding:0,resource:{buffer:r.get(w.input)}},{binding:1,resource:{buffer:C.weights}},{binding:2,resource:{buffer:C.bias}},{binding:3,resource:{buffer:I}}]}else if(w.op==="fusedUpsampleConcatConv2d"){O=w.conv.id;const S=i.valueShapes.get(w.inputs[0].value),C=i.valueShapes.get(w.inputs[1].value);M=[x.width,x.height,F(x.channels),F(this._model.convChannels.get(O).inputChannels),S.width,S.height,C.width,C.height];const ie=this._packedConvs.get(O);k=[{binding:0,resource:{buffer:r.get(w.inputs[0].value)}},{binding:1,resource:{buffer:r.get(w.inputs[1].value)}},{binding:2,resource:{buffer:ie.weights}},{binding:3,resource:{buffer:ie.bias}},{binding:4,resource:{buffer:I}}]}else throw new Error(`Unexpected native node ${w.op}`);const J=u(hn(this._device,`oidn/${w.id}/params/${e}x${t}`,M));y.push(J),k.push({binding:k.length,resource:{buffer:J}}),$.push(this._device.createBindGroup({label:`oidn/${w.id}/bindings`,layout:T.getBindGroupLayout(0),entries:k}))});const v=u(hn(this._device,`oidn/input/params/${e}x${t}`,[e,t,F(this._model.inputChannels),this._model.inputChannels]));return y.push(v),{plan:i,valueBuffers:r,slots:o,nodeBindings:$,nodePipelines:d,nodeKernels:h,nodeQuads:f,nodeFragments:g,nodeDispatches:m,inputPipeline:l,inputUniform:v,ownedBuffers:y,lastUsed:++this._clock}}catch(p){for(const c of a)this._releaseBuffer(c);throw p}}_execution(e,t){if(this._disposed)throw new Error("Native OIDN executor is disposed");const i=`${e}x${t}`;let r=this._executionCache.get(i);if(!r&&(r=this._createExecution(e,t),this._executionCache.set(i,r),this._executionCache.size>this._shapeCacheSize)){const o=[...this._executionCache.entries()].filter(([s])=>s!==i).sort((s,a)=>s[1].lastUsed-a[1].lastUsed)[0];o&&(this._executionCache.delete(o[0]),this._retireExecution(o[1]))}return r.lastUsed=++this._clock,r}_retireExecution(e){this._destroyExecution(e)}prewarm(e){for(const t of e)this._execution(t.width,t.height)}profileNextExecution(){return this._device.features.has("timestamp-query")?(this._profileNextExecution=!0,!0):!1}packedInputBuffer(e,t){const i=this._execution(e,t);return i.valueBuffers.get(i.plan.spec.input)}executePacked(e,t){return this._execute([],e,t,!0)}execute(e,t,i){return this._execute(e,t,i,!1)}_nodeDispatchGroups(e,t,i,r,o){return this._kernels.dispatchGroups(e,t,i,r,o)}_execute(e,t,i,r,o,s){const a=this._model.inputChannels/3;if(!r&&e.length!==a)throw new Error(`Native OIDN expected ${a} input buffers, got ${e.length}`);const u=this._execution(t,i),p=u.valueBuffers.get(u.plan.spec.output),c=[...r?[]:["input-pack"],...u.plan.nodes.map(v=>v.op==="fusedConvReluMaxPool2d"&&this._kernels.isQuadLayer(v.conv.id)?`${v.conv.id}+${v.id}`:v.id)],l=this._profileNextExecution&&this._device.features.has("timestamp-query");this._profileNextExecution=!1;const d=c.length*2,h=l?this._resources.track("gpu-query-set",this._device.createQuerySet({type:"timestamp",count:d})):void 0,f=d*8;let g,m;try{g=l?this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/profile/resolve/${t}x${i}`,size:f,usage:ae.QUERY_RESOLVE|ae.COPY_SRC})):void 0,m=l?this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/profile/readback/${t}x${i}`,size:f,usage:ae.COPY_DST|ae.MAP_READ})):void 0}catch(v){throw this._releaseBuffer(m),this._releaseBuffer(g),this._releaseQuerySet(h),v}const $=(v,w)=>({label:v,...h?{timestampWrites:{querySet:h,beginningOfPassWriteIndex:w*2,endOfPassWriteIndex:w*2+1}}:{}});let y=p;try{const v=o??this._device.createCommandEncoder({label:`oidn/native/${t}x${i}`});if(!r){const w=e.map((b,B)=>({binding:B,resource:{buffer:b}}));w.push({binding:a,resource:{buffer:u.valueBuffers.get(u.plan.spec.input)}}),w.push({binding:a+1,resource:{buffer:u.inputUniform}});const x=this._device.createBindGroup({label:"oidn/input/bindings",layout:u.inputPipeline.getBindGroupLayout(0),entries:w}),_=v.beginComputePass($("oidn/input-pack",0));_.setPipeline(u.inputPipeline),_.setBindGroup(0,x),_.dispatchWorkgroups(Math.ceil(t/re),Math.ceil(i/re),F(this._model.inputChannels)),_.end()}u.plan.plannedNodes.forEach(({node:w},x)=>{const _=v.beginComputePass($(`oidn/${w.id}`,x+(r?0:1)));_.setPipeline(u.nodePipelines[x]),_.setBindGroup(0,u.nodeBindings[x]);const b=u.nodeDispatches[x];_.dispatchWorkgroups(b[0],b[1],b[2]),_.end()}),h&&(v.resolveQuerySet(h,0,d,g,0),v.copyBufferToBuffer(g,0,m,0,f)),s&&(y=s(p)),this._device.queue.submit([v.finish()])}catch(v){throw this._releaseBuffer(m),this._releaseBuffer(g),this._releaseQuerySet(h),v}return h&&(this._profileOperations++,this._readProfile(h,g,m,c)),y}_readProfile(e,t,i,r){this._releaseQuerySet(e),this._releaseBuffer(t),this._releaseBuffer(i),this._profileOperations--}_releaseBuffer(e){this._resources.release("gpu-buffer",e,()=>e.destroy())}_releaseQuerySet(e){this._resources.release("gpu-query-set",e,()=>e.destroy())}_destroyExecution(e){e.slots.forEach(t=>this._releaseBuffer(t.buffer)),e.ownedBuffers.forEach(t=>this._releaseBuffer(t))}getResourceInfo(){return this._resources.snapshot(this._retiredExecutions.size+this._profileOperations)}dispose(){if(!this._disposed){this._disposed=!0;for(const e of this._packedConvs.values())this._releaseBuffer(e.weights),this._releaseBuffer(e.bias);this._packedConvs.clear();for(const e of this._executionCache.values())this._destroyExecution(e);this._executionCache.clear();for(const e of this._retiredExecutions)this._destroyExecution(e);this._retiredExecutions.clear()}}}const gn=new WeakMap;class _s extends ms{_lastExecutionProfile;_tileKernels;_layered;_layeredMiss;_tileWorkspaceVersion=0;_cpuRun;constructor(e,t,i){super(e,t,i,!0)}get tileWorkspaceVersion(){return this._tileWorkspaceVersion}_execution(e,t){const i=this._executionCache.has(`${e}x${t}`),r=super._execution(e,t);return i||this._tileWorkspaceVersion++,r}execute(e,t,i){return super.execute(e,t,i)}executeTile(e,t,i,r,o){return this._execute(t??[],i,r,t===void 0,e,s=>o(s))}get _asyncDevice(){return this._device}get _pipelinePromises(){let e=gn.get(this._device);return e||(e=new Map,gn.set(this._device,e)),e}getLastExecutionProfile(){return this._lastExecutionProfile}_pipelineAsync(e,t){const i=this._pipelineCache.get(e);if(i)return Promise.resolve(i);const r=this._pipelinePromises.get(e);if(r)return r;const o=this._asyncDevice.createComputePipelineAsync({label:`oidn/${e}`,layout:"auto",compute:{module:this._device.createShaderModule({label:`oidn/${e}`,code:t}),entryPoint:"main"}}).then(s=>(this._pipelineCache.set(e,s),this._pipelinePromises.delete(e),s),s=>{throw this._pipelinePromises.delete(e),s});return this._pipelinePromises.set(e,o),o}_retireExecution(e){this._retiredExecutions.add(e),this._asyncDevice.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this._retiredExecutions.delete(e),this._destroyExecution(e)})}tileFootprint(e,t){const i=this._tileKernels;if(!i)return;const r=di(this._model,e,t,this._convPoolOptions()),o=this._planActivationSlots(r);let s=16+32*r.plannedNodes.length,a=0,u=0;for(const{capacity:p}of o)s+=p,a=Math.max(a,p);for(const{node:p,outputShape:c}of r.plannedNodes){const l=i.get(p.id);if(!l)return;const{kernel:d,quad:h}=l,f=d==="subgroup-matrix"?this._kernels.fragmentsFor(c):0,[g,m,$]=this._nodeDispatchGroups(p,c,d,h,f);u=Math.max(u,g,m,$)}return{bytes:s,largestStorageBuffer:a,maxWorkgroups:u}}currentLayered(e,t){const i=this._layered;return i?.width===e&&i.height===t?i:void 0}_tileWorkspaceBytes(e){let t=0;for(const i of[...this._executionCache.values(),...this._retiredExecutions]){for(const r of i.slots)t+=r.buffer.size;for(const r of i.ownedBuffers)t+=r.size}for(const{width:i,height:r}of e)this._executionCache.has(`${i}x${r}`)||(t+=this.tileFootprint(i,r)?.bytes??1/0);return t}prepareLayered(e,t,i,r,o,s,a,u){const p=this._device,{limits:c}=p,l=this._layeredMiss;if(l?.width===e&&l.height===t&&l.band===u)return;const d=this.weightBuffers.reduce((g,m)=>g+m.size,0),h=Math.max(80,e*t*16),f=h>Math.min(c.maxStorageBufferBindingSize,c.maxBufferSize)?[]:this._layeredWindows(e,t,d+h);if(!f.length){this._layeredMiss={width:e,height:t,band:u};return}return this._compileLayered(f,e,t,d,i,r,o,s,a,u)}_layeredWindows(e,t,i){const{limits:r}=this._device,o=tr(this._model.spec.receptiveField),s=[];let a=1/0;for(let u=1;u<=yo;u++){const p=co(e,u,o);if(p.inputWidth>=a)continue;a=p.inputWidth;const c=di(this._model,p.inputWidth,Math.ceil(t/16)*16,this._convPoolOptions()),l=ko(c,r.minStorageBufferOffsetAlignment);if(l===void 0)break;l<=r.maxBufferSize&&l+i+rn<=ii&&s.push({image:c,windows:p.windows,overlap:p.overlap})}return s}async _compileLayered(e,t,i,r,o,s,a,u,p,c){const l=this._device,{limits:d}=l,h=Qe.uniformStride(d),f=[],g=this._model.spec.family==="oidn-unet-large",m=g&&t*i>=1920*1080,$=g&&t===1920&&i===1080?nn.slice(1):nn,y=c===void 0?[$.filter(w=>w>=on),$.filter(w=>w<on)]:[[c]];let v=0;for(const w of y)for(const[x,{image:_,windows:b,overlap:B}]of e.entries()){if(x<v)continue;const P=f.length;for(const T of w){if(!a()||this._disposed)return;const I=Po(_,t,i,T,d.minStorageBufferOffsetAlignment,b,B);if(!I)return;const k=vo(I,m),M=r+k.arenaBytes+k.outputBytes+Math.max(rn,h*k.jobs.length);if(M>ii||k.arenaBytes>d.maxBufferSize||k.largestBinding>Math.min(d.maxStorageBufferBindingSize,d.maxBufferSize)||h*k.jobs.length>d.maxBufferSize)continue;const O=Qe.describe(k,t,i,o,s,(A,ee)=>{const $e=this._nodePipelineSpec(A,A.id===_.spec.output),ne=A.op==="fusedConvReluMaxPool2d"||A.op==="fusedUpsampleConcatConv2d"?A.conv.id:A.id,be=this._packedConvs.get(ne);return{spec:$e,dispatch:this._nodeDispatchGroups(A,ee,$e.kernel??"direct",$e.quad??!1,0),weights:be?.weights,bias:be?.bias}},(A,ee)=>this._nodePipelineSpec(A,A.id===_.spec.output,void 0,ee));if(O.some(({groups:A})=>A.some(ee=>ee>d.maxComputeWorkgroupsPerDimension)))continue;const J=new Map(O.flatMap(({pipeline:A,alpha:ee})=>ee?[A,ee]:[A]).map(A=>[A.key,A])),S=new Map(await Promise.all([...J.values()].map(async({key:A,code:ee})=>[A,await this._pipelineAsync(A,ee)])));if(!a()||this._disposed)return;const C={plan:k,width:t,height:i,jobs:O,pipelines:S},ie=this._layered?.bytes??0;if(!f.length&&M+ie+this._tileWorkspaceBytes(u)+p()<=ii){const A=await this._allocateLayered(C);if(!a()||this._disposed){A?.dispose();return}if(A)return{workspace:A,bands:[C]}}f.push(C)}if(f.length>P){v=x;break}}if(f.length)return{bands:f};this._layeredMiss={width:t,height:i,band:c}}async _allocateLayered({plan:e,width:t,height:i,jobs:r,pipelines:o}){const s=this._device;s.pushErrorScope("validation"),s.pushErrorScope("out-of-memory");let a,u,p;try{a=this._resources.track("gpu-buffer",s.createBuffer({label:"oidn/rows/output",size:e.outputBytes,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})),u=new Qe(s,this._resources,e,t,i,a,r,o)}catch(d){p=d}const[c,l]=await Promise.all([s.popErrorScope(),s.popErrorScope()]);if(u&&!c&&!l)return u;if(u?u.dispose():this._releaseBuffer(a),!c&&(p||l))throw p??l}async activateLayered(e,t,i){let r=e.workspace;try{if(await this._asyncDevice.queue.onSubmittedWorkDone(),!t()||this._disposed)return;if(this._destroyLayered(),this._retainTileShapes([]),i(),!r){for(const o of e.bands)if(r=await this._allocateLayered(o),r||!t()||this._disposed)break}return!t()||this._disposed?void 0:(this._layered=r,r=void 0,this._layered)}finally{r?.dispose()}}retireLayered(){if(this._layered)return this._asyncDevice.queue.onSubmittedWorkDone().then(()=>this._destroyLayered())}_destroyLayered(){this._layered?.dispose(),this._layered=void 0}dispose(){this._destroyLayered(),super.dispose()}prepareLargerTileShapes(e,t){if(!(this._retiredExecutions.size===0&&this._executionCache.size===e.length&&e.every(({width:i,height:r})=>this._executionCache.has(`${i}x${r}`))))return this._allocateTileShapes(e,t)}async _allocateTileShapes(e,t){const i=this._device;if(await i.queue.onSubmittedWorkDone(),!t())return!1;this._retainTileShapes(e);try{i.pushErrorScope("validation"),i.pushErrorScope("out-of-memory");let r;try{this.prewarm(e)}catch(a){r=a}const[o,s]=await Promise.all([i.popErrorScope(),i.popErrorScope()]);if(o)return this._retainTileShapes([]),!1;if(r||s)throw r??s;return!0}catch(r){throw this._retainTileShapes([]),r}}_retainTileShapes(e){const t=new Set(e.map(({width:i,height:r})=>`${i}x${r}`));for(const[i,r]of this._executionCache)t.has(i)||(this._executionCache.delete(i),this._destroyExecution(r))}async prepare(){if(this._disposed)throw new Error("Native OIDN executor is disposed");const e=Lt(this._model,this.subgroupMatrix?{fuseConvPool:!1}:this._convPoolOptions()),t=this._model.inputChannels/3,i=e.nodes.map(a=>this._nodePipelineSpec(a,a.id===e.spec.output)),r=[{key:`pack/${this.precision}/${t}`,code:_r(this.precision,t)},...i];await Promise.all(r.map(({key:a,code:u})=>this._pipelineAsync(a,u)));const o=this.subgroupMatrix?Lt(this._model,this._convPoolOptions()):e,s=o===e?i:o.nodes.map(a=>this._nodePipelineSpec(a,a.id===o.spec.output));this._tileKernels=new Map(o.nodes.map(({id:a},u)=>{const{kernel:p,quad:c}=s[u];return[a,{kernel:p??"direct",quad:c??!1}]}))}_readProfile(e,t,i,r){this._lastExecutionProfile=(async()=>{try{await i.mapAsync(cn.READ);const o=new Uint32Array(i.getMappedRange()),s=u=>o[u*2+1]*4294967296+o[u*2],a=r.map((u,p)=>({id:u,durationMs:(s(p*2+1)-s(p*2))/1e6}));return{totalMs:a.reduce((u,p)=>u+p.durationMs,0),layers:a}}finally{i.mapState==="mapped"&&i.unmap(),this._releaseQuerySet(e),this._releaseBuffer(t),this._releaseBuffer(i),this._profileOperations--}})()}async executeCPU(e,t,i,r){const o=this._cpuRun;let s;const a=new Promise(u=>{s=u});this._cpuRun=a;try{if(o&&await o,r&&!r.isActive())throw new DOMException("The CPU run was cancelled","AbortError");const p=(r?.scoped??(c=>c()))(()=>this._submitCPU(e,t,i));return await this._readCPU(p,t*i)}finally{this._cpuRun===a&&(this._cpuRun=void 0),s()}}_submitCPU(e,t,i){const r=t*i*this._model.inputChannels;if(e.length!==r)throw new Error(`Native OIDN CPU input has ${e.length} values, expected ${r}`);const o=this._execution(t,i),s=this._model.inputChannels/3,a=t*i;o.cpuInputBuffers||(o.cpuInputBuffers=Array.from({length:s},(c,l)=>{const d=this._device.createBuffer({label:`oidn/cpu-input/${t}x${i}/${l}`,size:a*16,usage:ae.STORAGE|ae.COPY_DST});return this._resources.track("gpu-buffer",d),o.ownedBuffers.push(d),d}),o.cpuReadbackBuffer=this._device.createBuffer({label:`oidn/cpu-readback/${t}x${i}`,size:a*16,usage:ae.COPY_DST|ae.MAP_READ}),this._resources.track("gpu-buffer",o.cpuReadbackBuffer),o.ownedBuffers.push(o.cpuReadbackBuffer));for(let c=0;c<s;c++){const l=new Float32Array(a*4);for(let d=0;d<a;d++){const h=d*this._model.inputChannels+c*3,f=d*4;l[f]=e[h],l[f+1]=e[h+1],l[f+2]=e[h+2]}this._device.queue.writeBuffer(o.cpuInputBuffers[c],0,new Uint8Array(l.buffer,l.byteOffset,l.byteLength))}const u=super.execute(o.cpuInputBuffers,t,i),p=this._device.createCommandEncoder({label:`oidn/cpu-readback/${t}x${i}`});return p.copyBufferToBuffer(u,0,o.cpuReadbackBuffer,0,a*16),this._device.queue.submit([p.finish()]),o.cpuReadbackBuffer}async _readCPU(e,t){await e.mapAsync(cn.READ);const i=new Float32Array(e.getMappedRange()),r=new Float32Array(t*3);for(let o=0;o<t;o++)r[o*3]=i[o*4],r[o*3+1]=i[o*4+1],r[o*3+2]=i[o*4+2];return e.unmap(),r}}const ws="This is not an object",$s="This is not a Float16Array object",mn="This constructor is not a subclass of Float16Array",yr="The constructor property value is not an object",ys="Species constructor didn't return TypedArray object",vs="Derived constructor created TypedArray object which was too small length",yt="Attempting to access detached ArrayBuffer",fi="Cannot convert undefined or null to object",gi="Cannot mix BigInt and other types, use explicit conversions",_n="@@iterator property is not callable",wn="Reduce of empty array with no initial value",xs="The comparison function must be either a function or undefined",ri="Offset is out of bounds";function V(n){return(e,...t)=>ce(n,e,t)}function ut(n,e){return V(it(n,e).get)}const{apply:ce,construct:_t,defineProperty:$n,get:oi,getOwnPropertyDescriptor:it,getPrototypeOf:Bt,has:mi,ownKeys:vr,set:yn,setPrototypeOf:xr}=Reflect,bs=Proxy,{EPSILON:ks,MAX_SAFE_INTEGER:vn,isFinite:br,isNaN:nt}=Number,{iterator:Be,species:Ps,toStringTag:zi,for:Ss}=Symbol,rt=Object,{create:Vt,defineProperty:Tt,freeze:Bs,is:xn}=rt,_i=rt.prototype,Ts=_i.__lookupGetter__?V(_i.__lookupGetter__):(n,e)=>{if(n==null)throw q(fi);let t=rt(n);do{const i=it(t,e);if(i!==void 0)return Ie(i,"get")?i.get:void 0}while((t=Bt(t))!==null)},Ie=rt.hasOwn||V(_i.hasOwnProperty),kr=Array,Pr=kr.isArray,qt=kr.prototype,Is=V(qt.join),Ms=V(qt.push),Cs=V(qt.toLocaleString),Wi=qt[Be],As=V(Wi),{abs:Es,trunc:Sr}=Math,Kt=ArrayBuffer,Os=Kt.isView,Br=Kt.prototype,Us=V(Br.slice),zs=ut(Br,"byteLength"),wi=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Ws=wi&&ut(wi.prototype,"byteLength"),Li=Bt(Uint8Array),Ls=Li.from,se=Li.prototype,Ds=se[Be],Rs=V(se.keys),Ns=V(se.values),Xs=V(se.entries),Ys=V(se.set),bn=V(se.reverse),Gs=V(se.fill),Fs=V(se.copyWithin),kn=V(se.sort),gt=V(se.slice),Hs=V(se.subarray),oe=ut(se,"buffer"),Ne=ut(se,"byteOffset"),R=ut(se,"length"),Tr=ut(se,zi),js=Uint8Array,he=Uint16Array,Pn=(...n)=>ce(Ls,he,n),Di=Uint32Array,Vs=Float32Array,je=Bt([][Be]()),Qt=V(je.next),qs=V((function*(){})().next),Ks=Bt(je),q=TypeError,si=RangeError,Ir=WeakSet,Mr=Ir.prototype,Qs=V(Mr.add),Zs=V(Mr.has),Zt=WeakMap,Ri=Zt.prototype,Rt=V(Ri.get),Js=V(Ri.has),Ni=V(Ri.set),Cr=new Zt,ea=Vt(null,{next:{value:function(){const e=Rt(Cr,this);return Qt(e)}},[Be]:{value:function(){return this}}});function Ct(n){if(n[Be]===Wi&&je.next===Qt)return n;const e=Vt(ea);return Ni(Cr,e,As(n)),e}const Ar=new Zt,Er=Vt(Ks,{next:{value:function(){const e=Rt(Ar,this);return qs(e)},writable:!0,configurable:!0}});for(const n of vr(je))n!=="next"&&Tt(Er,n,it(je,n));function Sn(n){const e=Vt(Er);return Ni(Ar,e,n),e}function Nt(n){return n!==null&&typeof n=="object"||typeof n=="function"}function Bn(n){return n!==null&&typeof n=="object"}function Xt(n){return Tr(n)!==void 0}function $i(n){const e=Tr(n);return e==="BigInt64Array"||e==="BigUint64Array"}function ta(n){try{return Pr(n)?!1:(zs(n),!0)}catch{return!1}}function Or(n){if(wi===null)return!1;try{return Ws(n),!0}catch{return!1}}function ia(n){return ta(n)||Or(n)}function Tn(n){return Pr(n)?n[Be]===Wi&&je.next===Qt:!1}function na(n){return Xt(n)?n[Be]===Ds&&je.next===Qt:!1}function At(n){if(typeof n!="string")return!1;const e=+n;return n!==e+""||!br(e)?!1:e===Sr(e)}const Yt=Ss("__Float16Array__");function ra(n){if(!Bn(n))return!1;const e=Bt(n);if(!Bn(e))return!1;const t=e.constructor;if(t===void 0)return!1;if(!Nt(t))throw q(yr);return mi(t,Yt)}const yi=1/ks;function oa(n){return n+yi-yi}const Ur=6103515625e-14,sa=65504,zr=.0009765625,In=zr*Ur,aa=zr*yi;function ua(n){const e=+n;if(!br(e)||e===0)return e;const t=e>0?1:-1,i=Es(e);if(i<Ur)return t*oa(i/In)*In;const r=(1+aa)*i,o=r-(r-i);return o>sa||nt(o)?t*(1/0):t*o}const Wr=new Kt(4),Lr=new Vs(Wr),Dr=new Di(Wr),ye=new he(512),ve=new js(512);for(let n=0;n<256;++n){const e=n-127;e<-24?(ye[n]=0,ye[n|256]=32768,ve[n]=24,ve[n|256]=24):e<-14?(ye[n]=1024>>-e-14,ye[n|256]=1024>>-e-14|32768,ve[n]=-e-1,ve[n|256]=-e-1):e<=15?(ye[n]=e+15<<10,ye[n|256]=e+15<<10|32768,ve[n]=13,ve[n|256]=13):e<128?(ye[n]=31744,ye[n|256]=64512,ve[n]=24,ve[n|256]=24):(ye[n]=31744,ye[n|256]=64512,ve[n]=13,ve[n|256]=13)}function Se(n){Lr[0]=ua(n);const e=Dr[0],t=e>>23&511;return ye[t]+((e&8388607)>>ve[t])}const Xi=new Di(2048);for(let n=1;n<1024;++n){let e=n<<13,t=0;for(;(e&8388608)===0;)e<<=1,t-=8388608;e&=-8388609,t+=947912704,Xi[n]=e|t}for(let n=1024;n<2048;++n)Xi[n]=939524096+(n-1024<<13);const ct=new Di(64);for(let n=1;n<31;++n)ct[n]=n<<23;ct[31]=1199570944;ct[32]=2147483648;for(let n=33;n<63;++n)ct[n]=2147483648+(n-32<<23);ct[63]=3347054592;const Rr=new he(64);for(let n=1;n<64;++n)n!==32&&(Rr[n]=1024);function G(n){const e=n>>10;return Dr[0]=Xi[Rr[e]+(n&1023)]+ct[e],Lr[0]}function Te(n){const e=+n;return nt(e)||e===0?0:Sr(e)}function ai(n){const e=Te(n);return e<0?0:e<vn?e:vn}function Et(n,e){if(!Nt(n))throw q(ws);const t=n.constructor;if(t===void 0)return e;if(!Nt(t))throw q(yr);const i=t[Ps];return i??e}function vt(n){if(Or(n))return!1;try{return Us(n,0,0),!1}catch{}return!0}function Mn(n,e){const t=nt(n),i=nt(e);if(t&&i)return 0;if(t)return 1;if(i||n<e)return-1;if(n>e)return 1;if(n===0&&e===0){const r=xn(n,0),o=xn(e,0);if(!r&&o)return-1;if(r&&!o)return 1}return 0}const Yi=2,Gt=new Zt;function Ke(n){return Js(Gt,n)||!Os(n)&&ra(n)}function D(n){if(!Ke(n))throw q($s)}function Ot(n,e){const t=Ke(n),i=Xt(n);if(!t&&!i)throw q(ys);if(typeof e=="number"){let r;if(t){const o=E(n);r=R(o)}else r=R(n);if(r<e)throw q(vs)}if($i(n))throw q(gi)}function E(n){const e=Rt(Gt,n);if(e!==void 0){const r=oe(e);if(vt(r))throw q(yt);return e}const t=n.buffer;if(vt(t))throw q(yt);const i=_t(H,[t,n.byteOffset,n.length],n.constructor);return Rt(Gt,i)}function Cn(n){const e=R(n),t=[];for(let i=0;i<e;++i)t[i]=G(n[i]);return t}const Nr=new Ir;for(const n of vr(se)){if(n===zi)continue;const e=it(se,n);Ie(e,"get")&&typeof e.get=="function"&&Qs(Nr,e.get)}const ca=Bs({get(n,e,t){return At(e)&&Ie(n,e)?G(oi(n,e)):Zs(Nr,Ts(n,e))?oi(n,e):oi(n,e,t)},set(n,e,t,i){return At(e)&&Ie(n,e)?yn(n,e,Se(t)):yn(n,e,t,i)},getOwnPropertyDescriptor(n,e){if(At(e)&&Ie(n,e)){const t=it(n,e);return t.value=G(t.value),t}return it(n,e)},defineProperty(n,e,t){return At(e)&&Ie(n,e)&&Ie(t,"value")&&(t.value=Se(t.value)),$n(n,e,t)}});class H{constructor(e,t,i){let r;if(Ke(e))r=_t(he,[E(e)],new.target);else if(Nt(e)&&!ia(e)){let s,a;if(Xt(e)){s=e,a=R(e);const u=oe(e);if(vt(u))throw q(yt);if($i(e))throw q(gi);const p=new Kt(a*Yi);r=_t(he,[p],new.target)}else{const u=e[Be];if(u!=null&&typeof u!="function")throw q(_n);u!=null?Tn(e)?(s=e,a=e.length):(s=[...e],a=s.length):(s=e,a=ai(s.length)),r=_t(he,[a],new.target)}for(let u=0;u<a;++u)r[u]=Se(s[u])}else r=_t(he,arguments,new.target);const o=new bs(r,ca);return Ni(Gt,o,r),o}static from(e,...t){const i=this;if(!mi(i,Yt))throw q(mn);if(i===H){if(Ke(e)&&t.length===0){const c=E(e),l=new he(oe(c),Ne(c),R(c));return new H(oe(gt(l)))}if(t.length===0)return new H(oe(Pn(e,Se)));const u=t[0],p=t[1];return new H(oe(Pn(e,function(c,...l){return Se(ce(u,this,[c,...Ct(l)]))},p)))}let r,o;const s=e[Be];if(s!=null&&typeof s!="function")throw q(_n);if(s!=null)Tn(e)?(r=e,o=e.length):na(e)?(r=e,o=R(e)):(r=[...e],o=r.length);else{if(e==null)throw q(fi);r=rt(e),o=ai(r.length)}const a=new i(o);if(t.length===0)for(let u=0;u<o;++u)a[u]=r[u];else{const u=t[0],p=t[1];for(let c=0;c<o;++c)a[c]=ce(u,p,[r[c],c])}return a}static of(...e){const t=this;if(!mi(t,Yt))throw q(mn);const i=e.length;if(t===H){const o=new H(i),s=E(o);for(let a=0;a<i;++a)s[a]=Se(e[a]);return o}const r=new t(i);for(let o=0;o<i;++o)r[o]=e[o];return r}keys(){D(this);const e=E(this);return Rs(e)}values(){D(this);const e=E(this);return Sn((function*(){for(const t of Ns(e))yield G(t)})())}entries(){D(this);const e=E(this);return Sn((function*(){for(const[t,i]of Xs(e))yield[t,G(i)]})())}at(e){D(this);const t=E(this),i=R(t),r=Te(e),o=r>=0?r:i+r;if(!(o<0||o>=i))return G(t[o])}with(e,t){D(this);const i=E(this),r=R(i),o=Te(e),s=o>=0?o:r+o,a=+t;if(s<0||s>=r)throw si(ri);const u=new he(oe(i),Ne(i),R(i)),p=new H(oe(gt(u))),c=E(p);return c[s]=Se(a),p}map(e,...t){D(this);const i=E(this),r=R(i),o=t[0],s=Et(i,H);if(s===H){const u=new H(r),p=E(u);for(let c=0;c<r;++c){const l=G(i[c]);p[c]=Se(ce(e,o,[l,c,this]))}return u}const a=new s(r);Ot(a,r);for(let u=0;u<r;++u){const p=G(i[u]);a[u]=ce(e,o,[p,u,this])}return a}filter(e,...t){D(this);const i=E(this),r=R(i),o=t[0],s=[];for(let p=0;p<r;++p){const c=G(i[p]);ce(e,o,[c,p,this])&&Ms(s,c)}const a=Et(i,H),u=new a(s);return Ot(u),u}reduce(e,...t){D(this);const i=E(this),r=R(i);if(r===0&&t.length===0)throw q(wn);let o,s;t.length===0?(o=G(i[0]),s=1):(o=t[0],s=0);for(let a=s;a<r;++a)o=e(o,G(i[a]),a,this);return o}reduceRight(e,...t){D(this);const i=E(this),r=R(i);if(r===0&&t.length===0)throw q(wn);let o,s;t.length===0?(o=G(i[r-1]),s=r-2):(o=t[0],s=r-1);for(let a=s;a>=0;--a)o=e(o,G(i[a]),a,this);return o}forEach(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=0;s<r;++s)ce(e,o,[G(i[s]),s,this])}find(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=0;s<r;++s){const a=G(i[s]);if(ce(e,o,[a,s,this]))return a}}findIndex(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=0;s<r;++s){const a=G(i[s]);if(ce(e,o,[a,s,this]))return s}return-1}findLast(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=r-1;s>=0;--s){const a=G(i[s]);if(ce(e,o,[a,s,this]))return a}}findLastIndex(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=r-1;s>=0;--s){const a=G(i[s]);if(ce(e,o,[a,s,this]))return s}return-1}every(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=0;s<r;++s)if(!ce(e,o,[G(i[s]),s,this]))return!1;return!0}some(e,...t){D(this);const i=E(this),r=R(i),o=t[0];for(let s=0;s<r;++s)if(ce(e,o,[G(i[s]),s,this]))return!0;return!1}set(e,...t){D(this);const i=E(this),r=Te(t[0]);if(r<0)throw si(ri);if(e==null)throw q(fi);if($i(e))throw q(gi);if(Ke(e))return Ys(E(this),E(e),r);if(Xt(e)){const u=oe(e);if(vt(u))throw q(yt)}const o=R(i),s=rt(e),a=ai(s.length);if(r===1/0||a+r>o)throw si(ri);for(let u=0;u<a;++u)i[u+r]=Se(s[u])}reverse(){D(this);const e=E(this);return bn(e),this}toReversed(){D(this);const e=E(this),t=new he(oe(e),Ne(e),R(e)),i=new H(oe(gt(t))),r=E(i);return bn(r),i}fill(e,...t){D(this);const i=E(this);return Gs(i,Se(e),...Ct(t)),this}copyWithin(e,t,...i){D(this);const r=E(this);return Fs(r,e,t,...Ct(i)),this}sort(e){D(this);const t=E(this),i=e!==void 0?e:Mn;return kn(t,(r,o)=>i(G(r),G(o))),this}toSorted(e){D(this);const t=E(this);if(e!==void 0&&typeof e!="function")throw new q(xs);const i=e!==void 0?e:Mn,r=new he(oe(t),Ne(t),R(t)),o=new H(oe(gt(r))),s=E(o);return kn(s,(a,u)=>i(G(a),G(u))),o}slice(e,t){D(this);const i=E(this),r=Et(i,H);if(r===H){const f=new he(oe(i),Ne(i),R(i));return new H(oe(gt(f,e,t)))}const o=R(i),s=Te(e),a=t===void 0?o:Te(t);let u;s===-1/0?u=0:s<0?u=o+s>0?o+s:0:u=o<s?o:s;let p;a===-1/0?p=0:a<0?p=o+a>0?o+a:0:p=o<a?o:a;const c=p-u>0?p-u:0,l=new r(c);if(Ot(l,c),c===0)return l;const d=oe(i);if(vt(d))throw q(yt);let h=0;for(;u<p;)l[h]=G(i[u]),++u,++h;return l}subarray(e,t){D(this);const i=E(this),r=Et(i,H),o=new he(oe(i),Ne(i),R(i)),s=Hs(o,e,t),a=new r(oe(s),Ne(s),R(s));return Ot(a),a}indexOf(e,...t){D(this);const i=E(this),r=R(i);let o=Te(t[0]);if(o===1/0)return-1;o<0&&(o+=r,o<0&&(o=0));for(let s=o;s<r;++s)if(Ie(i,s)&&G(i[s])===e)return s;return-1}lastIndexOf(e,...t){D(this);const i=E(this),r=R(i);let o=t.length>=1?Te(t[0]):r-1;if(o===-1/0)return-1;o>=0?o=o<r-1?o:r-1:o+=r;for(let s=o;s>=0;--s)if(Ie(i,s)&&G(i[s])===e)return s;return-1}includes(e,...t){D(this);const i=E(this),r=R(i);let o=Te(t[0]);if(o===1/0)return!1;o<0&&(o+=r,o<0&&(o=0));const s=nt(e);for(let a=o;a<r;++a){const u=G(i[a]);if(s&&nt(u)||u===e)return!0}return!1}join(e){D(this);const t=E(this),i=Cn(t);return Is(i,e)}toLocaleString(...e){D(this);const t=E(this),i=Cn(t);return Cs(i,...Ct(e))}get[zi](){if(Ke(this))return"Float16Array"}}Tt(H,"BYTES_PER_ELEMENT",{value:Yi});Tt(H,Yt,{});xr(H,Li);const Ft=H.prototype;Tt(Ft,"BYTES_PER_ELEMENT",{value:Yi});Tt(Ft,Be,{value:Ft.values,writable:!0,configurable:!0});xr(Ft,se);const An=new WeakMap;function la(n,e){let t=An.get(n);t||(t=new Map,An.set(n,t));let i=t.get(e);if(!i){const r=n.createShaderModule({label:`oidn/webnn/input-pack/${e}`,code:ha(e)}),o=n.createShaderModule({label:"oidn/webnn/output-unpack",code:fa()});i={input:n.createComputePipeline({label:`oidn/webnn/input-pack/${e}`,layout:"auto",compute:{module:r,entryPoint:"main"}}),output:n.createComputePipeline({label:"oidn/webnn/output-unpack",layout:"auto",compute:{module:o,entryPoint:"main"}})},t.set(e,i)}return i}const We=8;function Xr(n,e){return Math.ceil(n/e)*e}function pa(n,e,t,i){const r=n.createBuffer({label:e,size:Xr(t.byteLength,4),usage:i,mappedAtCreation:!0});return new Uint8Array(r.getMappedRange()).set(new Uint8Array(t.buffer,t.byteOffset,t.byteLength)),r.unmap(),r}function En(n,e,t){const i=new Uint32Array(Xr(t.length,4));return i.set(t),pa(n,e,i,GPUBufferUsage.UNIFORM)}function ui(n,e,t,i){return!!n?.[e]?.[t]?.dataTypes?.includes?.(i)}function da(n,e){if(e==="fp16"&&n.desc.dataType==="Float16")return new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength);if(e==="fp32"&&n.desc.dataType==="Float32")return new Uint8Array(n.data.buffer,n.data.byteOffset,n.data.byteLength);const t=n.desc.dataType==="Float32"?new Float32Array(n.data.buffer,n.data.byteOffset,n.data.byteLength/4):new H(n.data.buffer,n.data.byteOffset,n.data.byteLength/2),i=e==="fp16"?new H(t):new Float32Array(t);return new Uint8Array(i.buffer,i.byteOffset,i.byteLength)}function ha(n){const e=Array.from({length:n},(i,r)=>`@group(0) @binding(${r}) var<storage, read> input${r}: array<vec4<f32>>;`).join(`
`),t=Array.from({length:n},(i,r)=>{const o=r*3;return`if (channel < ${o+3}u) {
      return input${r}[pixel][channel - ${o}u];
    }`}).join(`
  `);return`enable f16;
struct Params { width: u32, height: u32, channels: u32, padding: u32 }
${e}
@group(0) @binding(${n}) var<storage, read_write> outputData: array<f16>;
@group(0) @binding(${n+1}) var<uniform> params: Params;

fn readChannel(pixel: u32, channel: u32) -> f32 {
  ${t}
  return 0.0;
}

@compute @workgroup_size(${We}, ${We}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height || gid.z >= params.channels) {
    return;
  }
  let pixel = gid.y * params.width + gid.x;
  let outputIndex = (gid.z * params.height + gid.y) * params.width + gid.x;
  outputData[outputIndex] = f16(readChannel(pixel, gid.z));
}
`}function fa(){return`enable f16;
struct Params { width: u32, height: u32, padding0: u32, padding1: u32 }
@group(0) @binding(0) var<storage, read> inputData: array<f16>;
@group(0) @binding(1) var<storage, read_write> outputData: array<vec4<f32>>;
@group(0) @binding(2) var<uniform> params: Params;

@compute @workgroup_size(${We}, ${We}, 1)
fn main(@builtin(global_invocation_id) gid: vec3<u32>) {
  if (gid.x >= params.width || gid.y >= params.height) { return; }
  let pixel = gid.y * params.width + gid.x;
  let plane = params.width * params.height;
  outputData[pixel] = vec4<f32>(
    f32(inputData[pixel]),
    f32(inputData[plane + pixel]),
    f32(inputData[plane * 2u + pixel]),
    0.0
  );
}
`}function ga(n,e){if(e==="fp32")throw new Error("OIDN WebNN GPU interop currently requires FP16 exportable tensors");if(!n.features.has("shader-f16"))throw new Error("OIDN WebNN requires shader-f16 on the shared GPUDevice");return"fp16"}function ma(n,e,t){return t==="relu"?n.relu(e):e}class _a{_device;_model;precision;support;_context;_builderConstructor;_shapeCache=new Map;_shapePromises=new Map;_retiredExecutions=new Set;_pendingCreationCount=0;_shapeCacheSize;_clock=0;_inputPipeline;_outputPipeline;_resources=new pr;_disposed=!1;constructor(e,t,i={}){this._device=e,this._model=t,this.precision=ga(e,i.precision??"auto"),this._shapeCacheSize=Math.max(1,i.shapeCacheSize??2),this.support={available:!1,fp16Conv:!1,gpuInterop:!1};const r=la(e,t.inputChannels/3);this._inputPipeline=r.input,this._outputPipeline=r.output}async prepare(){if(this._disposed)throw new Error("OIDN WebNN executor is disposed");const e=globalThis.navigator?.ml,t=globalThis.MLGraphBuilder;if(!e?.createContext||typeof t!="function")throw this.support.reason="WebNN is not exposed by this browser",new Error(this.support.reason);this._builderConstructor=t;try{try{this._context=await e.createContext({deviceType:"gpu",powerPreference:"high-performance"})}catch{this._context=await e.createContext({deviceType:"gpu"})}if(this._resources.track("ml-context",this._context),this._disposed)throw new Error("OIDN WebNN executor is disposed");if(typeof this._context.createExportableTensor!="function"||typeof this._context.exportToGPU!="function")throw this.support.reason="WebNN WebGPU tensor interop is unavailable",new Error(this.support.reason);const i=this._context.opSupportLimits?.()??{};if(this.support.fp16Conv=ui(i,"conv2d","input","float16")&&ui(i,"conv2d","filter","float16")&&ui(i,"conv2d","output","float16"),!this.support.fp16Conv)throw this.support.reason="WebNN does not support FP16 conv2d",new Error(this.support.reason);let r,o;try{r=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[4]},this._device)),o=this._resources.track("gpu-buffer",await this._context.exportToGPU(r)),this.support.gpuInterop=!0}catch(s){throw this.support.reason=`WebNN FP16 WebGPU interop failed: ${String(s)}`,new Error(this.support.reason)}finally{this._releaseBuffer(o),this._releaseTensor(r)}this.support.available=!0}catch(i){throw this._releaseContext(),i}}_constant(e,t){return e.constant({dataType:"float16",shape:[...t.desc.dims]},da(t,this.precision))}async _createExecution(e,t){if(this._disposed)throw new Error("OIDN WebNN executor is disposed");const i=new this._builderConstructor(this._context),r=new Map,o=new Map;r.set(this._model.spec.input,i.input("input",{dataType:"float16",shape:[1,this._model.inputChannels,t,e]})),o.set(this._model.spec.input,[this._model.inputChannels,t,e]);for(const d of this._model.spec.nodes){let h,f;if(d.op==="conv2d"){const g=o.get(d.input),m=this._model.convTensors.get(d.id),$=i.conv2d(r.get(d.input),this._constant(i,m.weight),{bias:this._constant(i,m.bias),padding:[1,1,1,1],inputLayout:"nchw",filterLayout:"oihw"});h=ma(i,$,d.activation),f=[m.outputChannels,g[1],g[2]]}else if(d.op==="maxPool2d"){const g=o.get(d.input);h=i.maxPool2d(r.get(d.input),{windowDimensions:[2,2],strides:[2,2],padding:[0,g[1]%2,0,g[2]%2],layout:"nchw"}),f=[g[0],Math.ceil(g[1]/2),Math.ceil(g[2]/2)]}else if(d.op==="upsample2d"){const g=o.get(d.input);h=i.resample2d(r.get(d.input),{mode:"nearest-neighbor",axes:[2,3],scales:[2,2]}),f=[g[0],g[1]*2,g[2]*2]}else{const g=d.inputs.map(m=>o.get(m));if(g.some(m=>m[1]!==g[0][1]||m[2]!==g[0][2]))throw new Error(`WebNN concat ${d.id} has mismatched spatial shapes`);h=i.concat(d.inputs.map(m=>r.get(m)),1),f=[g.reduce((m,$)=>m+$[0],0),g[0][1],g[0][2]]}r.set(d.id,h),o.set(d.id,f)}let s,a,u,p,c,l;try{return s=this._resources.track("ml-graph",await i.build({output:r.get(this._model.spec.output)})),a=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[1,this._model.inputChannels,t,e],writable:!0},this._device)),u=this._resources.track("ml-tensor",await this._context.createExportableTensor({dataType:"float16",shape:[1,this._model.outputChannels,t,e],readable:!0},this._device)),p=this._resources.track("gpu-buffer",this._device.createBuffer({label:`oidn/webnn/output/${e}x${t}`,size:e*t*4*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})),c=this._resources.track("gpu-buffer",En(this._device,`oidn/webnn/input/${e}x${t}`,[e,t,this._model.inputChannels])),l=this._resources.track("gpu-buffer",En(this._device,`oidn/webnn/output/${e}x${t}`,[e,t])),{graph:s,inputTensor:a,outputTensor:u,outputBuffer:p,inputUniform:c,outputUniform:l,width:e,height:t,lastUsed:++this._clock}}catch(d){throw this._releaseBuffer(l),this._releaseBuffer(c),this._releaseBuffer(p),this._releaseTensor(u),this._releaseTensor(a),this._releaseGraph(s),d}}async _execution(e,t){const i=`${e}x${t}`;let r=this._shapeCache.get(i);if(!r){let o=this._shapePromises.get(i);o||(o=(async()=>{this._pendingCreationCount++;try{return await this._createExecution(e,t)}finally{this._pendingCreationCount--}})(),this._shapePromises.set(i,o));try{if(r=await o,this._disposed)throw this._destroyExecution(r),new Error("OIDN WebNN executor is disposed");this._shapeCache.set(i,r)}finally{this._shapePromises.get(i)===o&&this._shapePromises.delete(i)}if(this._shapeCache.size>this._shapeCacheSize){const s=[...this._shapeCache.entries()].filter(([a])=>a!==i).sort((a,u)=>a[1].lastUsed-u[1].lastUsed)[0];s&&(this._shapeCache.delete(s[0]),this._retireExecution(s[1]))}}return r.lastUsed=++this._clock,r}async prewarm(e){for(const t of e)await this._execution(t.width,t.height)}async execute(e,t,i){const r=this._model.inputChannels/3;if(e.length!==r)throw new Error(`OIDN WebNN expected ${r} input buffers, got ${e.length}`);const o=await this._execution(t,i),s=this._resources.track("gpu-buffer",await this._context.exportToGPU(o.inputTensor));try{const u=e.map((d,h)=>({binding:h,resource:{buffer:d}}));u.push({binding:r,resource:{buffer:s}}),u.push({binding:r+1,resource:{buffer:o.inputUniform}});const p=this._device.createBindGroup({label:"oidn/webnn/input-bindings",layout:this._inputPipeline.getBindGroupLayout(0),entries:u}),c=this._device.createCommandEncoder({label:"oidn/webnn/input-pack"}),l=c.beginComputePass();l.setPipeline(this._inputPipeline),l.setBindGroup(0,p),l.dispatchWorkgroups(Math.ceil(t/We),Math.ceil(i/We),this._model.inputChannels),l.end(),this._device.queue.submit([c.finish()])}finally{this._releaseBuffer(s)}this._context.dispatch(o.graph,{input:o.inputTensor},{output:o.outputTensor});const a=this._resources.track("gpu-buffer",await this._context.exportToGPU(o.outputTensor));try{const u=this._device.createBindGroup({label:"oidn/webnn/output-bindings",layout:this._outputPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:a}},{binding:1,resource:{buffer:o.outputBuffer}},{binding:2,resource:{buffer:o.outputUniform}}]}),p=this._device.createCommandEncoder({label:"oidn/webnn/output-unpack"}),c=p.beginComputePass();c.setPipeline(this._outputPipeline),c.setBindGroup(0,u),c.dispatchWorkgroups(Math.ceil(t/We),Math.ceil(i/We)),c.end(),this._device.queue.submit([p.finish()])}finally{this._releaseBuffer(a)}return o.outputBuffer}async executeCPU(e,t,i){const r=await this._execution(t,i),o=t*i,s=new H(o*this._model.inputChannels);for(let p=0;p<o;p++)for(let c=0;c<this._model.inputChannels;c++)s[c*o+p]=e[p*this._model.inputChannels+c];this._context.writeTensor(r.inputTensor,s),this._context.dispatch(r.graph,{input:r.inputTensor},{output:r.outputTensor});const a=new H(await this._context.readTensor(r.outputTensor)),u=new Float32Array(o*this._model.outputChannels);for(let p=0;p<o;p++)for(let c=0;c<this._model.outputChannels;c++)u[p*this._model.outputChannels+c]=a[c*o+p];return u}_destroyExecution(e){this._releaseGraph(e.graph),this._releaseTensor(e.inputTensor),this._releaseTensor(e.outputTensor),this._releaseBuffer(e.outputBuffer),this._releaseBuffer(e.inputUniform),this._releaseBuffer(e.outputUniform)}_retireExecution(e){this._retiredExecutions.add(e),this._device.queue.onSubmittedWorkDone().catch(()=>{}).then(()=>{this._retiredExecutions.delete(e),this._destroyExecution(e)})}_releaseBuffer(e){this._resources.release("gpu-buffer",e,()=>e.destroy())}_releaseTensor(e){this._resources.release("ml-tensor",e,()=>e.destroy())}_releaseGraph(e){this._resources.release("ml-graph",e,()=>e.destroy?.())}_releaseContext(){this._resources.release("ml-context",this._context,()=>this._context.destroy?.())}getResourceInfo(){return this._resources.snapshot(this._pendingCreationCount+this._retiredExecutions.size)}dispose(){if(!this._disposed){this._disposed=!0;for(const e of this._shapeCache.values())this._destroyExecution(e);this._shapeCache.clear();for(const e of this._retiredExecutions)this._destroyExecution(e);this._retiredExecutions.clear(),this._shapePromises.clear(),this._releaseContext()}}}const wa="https://github.com/pissang/oidn-webgpu/blob/main/docs/migration-0.7.md",$a={maxTileSize:"`maxTileSize` is deprecated and has no effect. Remove it.",dynamicTile:"`dynamicTile` is deprecated and has no effect. Remove it; `targetSubmitMs` sets the GPU time per submission.",tileOverlap:"`tileOverlap` is deprecated and has no effect; tiles always use the default overlap. Remove it.",tiling:"`tiling` was removed and has no effect, except that `'none'` still selects `priority: 'throughput'`. Pass `priority: 'throughput'` to `denoise` instead of `tiling: 'none'`, and remove other values.",quality:"`quality` was removed and has no effect. Remove it.",wholeImage:"`wholeImage` is deprecated. Pass `priority: 'throughput'` instead of `wholeImage: true`, and remove `wholeImage: false` (`priority: 'responsive'` is the default).",tileExecute:"`tileExecute` is deprecated. Use `denoise`, which returns a promise and takes an AbortSignal.",initUNetFromURL:"`initUNetFromURL` is deprecated. Use `loadDenoiser(url, { device, ...options })`.",initUNetFromBuffer:"`initUNetFromBuffer` is deprecated. Use `loadDenoiser(buffer, { device, ...options })`.",engine:"The top-level `engine` option is deprecated. Use `experimental.engine`.",kernel:"The top-level `kernel` option is deprecated. Use `experimental.kernel`.",gemm:"The top-level `gemm` option is deprecated. Use `experimental.gemm`.",subgroupMatrix:"The top-level `subgroupMatrix` option is deprecated. Use `experimental.subgroupMatrix`.",aux:"`aux` is deprecated; it is inferred from the weights. Remove it.",profileNextExecution:"`profileNextExecution` is deprecated. Pass `profile: true` to `denoise`; the profile is in its result.",getLastExecutionProfile:"`getLastExecutionProfile` is deprecated. Pass `profile: true` to `denoise`; the profile is in its result."},ya=n=>console.warn(n);let va=ya;const On=new Set;function xa(n){return`oidn-webgpu: ${$a[n]} See ${wa}`}function Le(n){On.has(n)||(On.add(n),va(xa(n)))}const ba=512;function Yr(n){n.tiling!==void 0&&Le("tiling"),n.quality!==void 0&&Le("quality")}function ka(n){if(n!==void 0&&n!=="responsive"&&n!=="throughput")throw new Error(`Unsupported priority: ${JSON.stringify(n)}`)}function Pa(n){const e=n.experimental??{};for(const t of["engine","kernel","gemm","subgroupMatrix","aux","maxTileSize","dynamicTile"])n[t]!==void 0&&Le(t);return Yr(n),{aux:n.aux,hdr:n.hdr||!1,hdrTransfer:n.hdrTransfer??"pu",precision:n.precision,modelSpec:n.modelSpec,engine:e.engine??n.engine??"auto",kernel:e.kernel??n.kernel,gemm:e.gemm??n.gemm,subgroupMatrix:e.subgroupMatrix??n.subgroupMatrix,targetSubmitMs:n.targetSubmitMs,defaultPriority:n.tiling==="none"?"throughput":"responsive"}}function Gr(n,e){return ka(n.priority),Yr(n),n.wholeImage!==void 0&&Le("wholeImage"),n.tileOverlap!==void 0&&Le("tileOverlap"),n.priority?n.priority:n.wholeImage!==void 0?n.wholeImage?"throughput":"responsive":n.tiling==="none"?"throughput":e}function Un(n,e){return{priority:Gr(n,e),inputScale:Ta(n.inputScale)}}const Sa=2**-126,Ba=2**126;function Ta(n){if(n===void 0)return;const e=Math.fround(n);if(!(e>=Sa&&e<=Ba))throw new Error(`inputScale must be between 2^-126 and 2^126, got ${n}`);return e}class Ia{automaticKernels;fixedTileSize;controller;constructor(e,t,i){this.automaticKernels=t,this.fixedTileSize=i,this.controller=i===void 0?new Ki(ba,e===void 0?{}:{targetTileTimeMs:e}):new Ki(i,!1)}resolve(e,t){return{whole:e==="throughput"&&t(),controller:this.controller,automatic:(this.automaticKernels??!1)&&this.fixedTileSize===void 0}}}const Ma=100;function Ca(n,e){return Math.ceil(n/e)*e}function Ut(n){return n.data instanceof GPUBuffer||n.data instanceof GPUTexture}const Ve=()=>typeof performance>"u"?Date.now():performance.now();function Aa(n){const e=[...n].sort((i,r)=>i-r),t=Math.floor(e.length/2);return{min:e[0],median:e.length%2?e[t]:(e[t-1]+e[t])/2,mean:e.reduce((i,r)=>i+r,0)/e.length,max:e[e.length-1]}}class Ea{_session;_params;_done;_state="active";_scheduledTimer;_scheduledAnimationFrame;_resumeLayered;_unregisterDeviceLoss=()=>!1;_gpuErrors=[];_cpuControl={isActive:()=>this._active,scoped:e=>this._scoped(e)};_width;_height;_imageSize;_route;_fallbackPlan;_plan;_defaultPlanner;_hdr;_rawData;_inputScale=1;_outputImageData;_scheduling;_executionStartTime;_tileTimesMs=[];_profileImage;_layerTimes=new Map;_imageProfile;constructor(e,t,i,r){this._session=e,this._params=t,this._done=r;const o=e,{color:s,albedo:a,normal:u}=t;if(this._scheduling=t.scheduling??"event-loop",o.aux&&(!a||!u))throw new Error("Normal map and albedo map are both required");if(!o.aux&&(a||u))throw new Error("Normal map and albedo map are not required");const p=this._width=s.width,c=this._height=s.height;this._imageSize=`${p}x${c}`;const l=this._route=o.resolveRoute(p,c,t.priority),d=l.whole?Ca(Math.max(p,c),K):l.controller.tileSize;this._fallbackPlan=Mi(p,c,d,o.defaultTileOverlap),this._plan=this._fallbackPlan;let h;if(l.automatic&&!l.whole){const g=o.device.limits,m=Math.min(g.maxStorageBufferBindingSize,g.maxBufferSize);if([s,a,u].every($=>$===void 0||$.data instanceof GPUBuffer&&$.data.size<=m)){const $=o.defaultGPUTilePlanner;h=$?.width===p&&$.height===c?$:o.createTilePlanner(p,c)}}this._defaultPlanner=h,o.defaultGPUTilePlanner=h;const f=this._hdr=o.hdr;if(Ut(s))f&&t.inputScale!==void 0&&(this._inputScale=t.inputScale);else{const g=this._rawData=o.tiles.processImageData(s,a,u,f);if(f){const m=o.aux?9:3;this._inputScale=t.inputScale??no({data:g.subarray(0,p*c*m),channels:m})}}this._outputImageData=Ut(s)?void 0:this._makeImageData(p,c),this._executionStartTime=Ve(),this._profileImage=o.profileNextImage===!0||i&&o.canProfile(),o.profileNextImage=!1}start(){return this._unregisterDeviceLoss=this._session.deviceLoss.register(this._settleError),this._startExecution().catch(this._settleError),this.abort}abort=()=>{this._state==="active"&&(this._state="aborted",this._cancelScheduledTile(),this._unregisterDeviceLoss())};get _active(){return this._state==="active"}_makeImageData(e,t){return this._hdr?{data:new Float32Array(e*t*4),width:e,height:t}:new ImageData(e,t)}_cancelScheduledTile(){this._scheduledTimer!==void 0&&(clearTimeout(this._scheduledTimer),this._scheduledTimer=void 0),this._scheduledAnimationFrame!==void 0&&typeof cancelAnimationFrame<"u"&&(cancelAnimationFrame(this._scheduledAnimationFrame),this._scheduledAnimationFrame=void 0),this._resumeLayered?.(),this._resumeLayered=void 0}_scheduleNextTile(e){if(this._scheduling==="event-loop"||typeof requestAnimationFrame>"u")this._scheduledTimer=setTimeout(()=>{this._scheduledTimer=void 0,e()},0);else{const t=()=>{this._cancelScheduledTile(),e()};this._scheduledAnimationFrame=requestAnimationFrame(t),this._scheduledTimer=setTimeout(t,Ma)}}_settleError=e=>{if(this._state!=="active")return;this._state="settled",this._cancelScheduledTile(),this._unregisterDeviceLoss();const{error:t}=this._params;if(t)try{Promise.resolve(t(e)).catch(zn)}catch(i){zn(i)}else console.error("OIDN execution failed",e)};_scoped(e){const t=this._session.device;t.pushErrorScope("out-of-memory"),t.pushErrorScope("validation");try{return e()}finally{const i=t.popErrorScope(),r=t.popErrorScope();this._gpuErrors.push(i.catch(()=>null),r.catch(()=>null))}}async _submissionsSucceeded(){const e=await Promise.all(this._gpuErrors.splice(0));if(!this._active)return!1;const t=e.find(i=>i!==null);return t&&this._settleError(t),!t}async _complete(e,t){this._session.lastExecution=t;const{route:i,parts:r,durationMs:o,submitMs:s}=t,a={route:i,parts:r,durationMs:o,submitMs:s};await this._done(e,a,this._imageProfile),this._state==="active"&&(this._state="settled")}async _prepare(e){const t=this._session;t.automaticTilePreparation=e;try{return await e}finally{t.automaticTilePreparation===e&&(t.automaticTilePreparation=void 0)}}async _startExecution(){const e=this._session;for(;this._active&&e.automaticTilePreparation;)await e.automaticTilePreparation.catch(()=>{});if(!this._active)return;const t=e.native,i=this._defaultPlanner;if(i&&t){const{minTileSize:r,targetTileTimeMs:o}=this._route.controller,s=e.device.limits,a=e.layeredRoutes.get(this._imageSize);let u=e.layeredInUse||a==="tiles"?void 0:t.currentLayered?.(this._width,this._height);if(!u&&!e.layeredInUse&&!this._profileImage&&e.layeredKernels(t)&&a!=="tiles"&&this._fallbackPlan.tiles.length>1){if(u=await this._prepare(e.activateLayeredNow(t,this._width,this._height,this._hdr,()=>this._active)),!this._active)return;e.layeredRoutes.set(this._imageSize,u?"strips":"tiles")}if(u){await this._runLayered(u);return}const p=e.releaseStagedBuffers();if(p&&await this._prepare(p),!this._active)return;const c=e.layeredInUse?void 0:t.retireLayered?.();if(c&&await this._prepare(c),!this._active)return;if(this._params.denoiseAlpha){this._defaultPlanner=e.defaultGPUTilePlanner=void 0,await this._executeTile(0);return}const l=()=>{const h=t.weightBuffers.reduce((f,g)=>f+g.size,0);return i.select(this._fallbackPlan,r,o,s,h,(f,g)=>t.tileFootprint(f,g))};let d=l();for(;d;){const h=jt(d),f=t.prepareLargerTileShapes(h,()=>this._active);if(!f||await this._prepare(f)){this._plan=d;break}if(!this._active)return;i.rejectAllocation(d),d=l()}}else{const r=e.releaseStagedBuffers();if(r&&await this._prepare(r),!this._active)return;const o=e.layeredInUse?void 0:t?.retireLayered?.();o&&await this._prepare(o)}await this._executeTile(0)}async _executeTile(e){if(!this._active)return;const t=this._session,i=this._plan,{color:r,albedo:o,normal:s,progress:a}=this._params,u=this._width,p=this._height,c=i.tiles[e],l=Ut(r)?void 0:this._makeImageData(c.output.width,c.output.height),d=Ve();this._profileImage&&t.native.profileNextExecution();const h=Ut(r)?{color:r.data,albedo:o?.data,normal:s?.data}:this._rawData,f=await this._scoped(()=>t.executeTile(h,l,this._outputImageData,c,e===0&&i.tiles.length>1,u,p,this._hdr,this._params.denoiseAlpha,this._inputScale,this._cpuControl));if(!this._active)return;const g=t.device.queue.onSubmittedWorkDone().then(Ve);if(g.catch(()=>{}),this._profileImage){const v=await t.native.getLastExecutionProfile();for(const w of v?.layers??[])this._layerTimes.set(w.id,(this._layerTimes.get(w.id)??0)+w.durationMs)}if(!this._active)return;const m=this._outputImageData||{data:f,width:u,height:p};if(a&&await a({output:m,region:{...c.output},data:l,index:e,count:i.tiles.length}),!this._active)return;const $=e+1<i.tiles.length,y=await g;this._tileTimesMs.push(y-d),this._active&&($?this._scheduleNextTile(()=>{this._active&&this._executeTile(e+1).catch(this._settleError)}):await this._finishTiles(m))}async _finishTiles(e){if(!await this._submissionsSucceeded())return;const t=this._session,i=this._plan,r=this._tileTimesMs,o=this._executionInfo(i.tiles.length===1?"whole":"tiles",i);let s=!1;const a=this._defaultPlanner;if(a&&a===t.defaultGPUTilePlanner){const p=t.native.tileWorkspaceVersion,c=t.tiles.conversion;s=!t.isWarmGPUTileWorkspace(this._imageSize,p),t.defaultGPUWorkspace={size:this._imageSize,version:p,conversion:c},(s||!this._profileImage)&&a.observe(i,r,s)}else t.defaultGPUWorkspace=void 0;const u=this._route.controller;if(!s&&!this._profileImage&&i===this._fallbackPlan&&i.tiles.length>1&&u.enabled&&u.observe(r),this._unregisterDeviceLoss(),this._profileImage){const p=[...this._layerTimes].map(([c,l])=>({id:c,durationMs:l}));this._imageProfile=t.lastImageProfile={totalMs:p.reduce((c,l)=>c+l.durationMs,0),layers:p}}await this._complete(e,o)}_executionInfo(e,t){const i=t.columns*t.rows,r=Aa(this._tileTimesMs);return{route:e,parts:i,durationMs:Ve()-this._executionStartTime,submitMs:r,width:this._width,height:this._height,columns:t.columns,rows:t.rows,overlap:t.overlap,inputPixelCount:t.inputPixelCount,inputShapeCount:t.inputShapeCount,tileCount:i,tileTimeMs:r,tileColumns:t.columns,tileRows:t.rows,tileOverlap:t.overlap}}async _runLayered(e){const t=this._session,{color:i,albedo:r,normal:o,progress:s}=this._params,a=this._width,u=this._height,p=[i.data,r?.data,o?.data].filter(h=>h instanceof GPUBuffer);t.layeredInUse=!0;const c={data:e.output,width:a,height:u};let l,d;try{e.setInputScale(this._hdr?this._inputScale:1),this._profileImage&&(l=e.createProfile());const h=e.plan.jobs,f=h.filter(({kind:$})=>$==="output").length;let g=0;for(let $=0;$<h.length;){if(!this._active)return;const y=e.nextBatch($,this._route.controller.targetTileTimeMs),v=Ve();this._scoped(()=>e.submit(p,$,y.end,$===0&&!!s,!!this._params.denoiseAlpha,l));const w=t.device.queue.onSubmittedWorkDone().then(Ve);if(w.catch(()=>{}),s)for(const _ of h.slice($,y.end)){if(!this._active)return;if(_.kind!=="output")continue;const{start:b,end:B}=_.rows,{outputX:P,outputWidth:T}=e.plan.columns[_.column];await s({output:c,region:{x:P,y:b,width:T,height:B-b},data:void 0,index:g++,count:f})}const x=await w-v;if(!await this._submissionsSucceeded())return;this._tileTimesMs.push(x),!this._profileImage&&this._active&&e.observeBatch(y,x),$=y.end,$<h.length&&this._active&&await new Promise(_=>{this._resumeLayered=_,this._scheduleNextTile(()=>{this._resumeLayered=void 0,_()})})}if(!this._active||(l&&(this._imageProfile=t.lastImageProfile=await l.read()),!this._active))return;const m=e.plan.columns.length;d=this._executionInfo("strips",{columns:m,rows:f/m,overlap:e.plan.overlap,inputPixelCount:e.plan.inputPixelCount,inputShapeCount:1}),this._unregisterDeviceLoss()}finally{l?.dispose(),t.layeredInUse=!1}await this._complete(c,d)}}function zn(n){console.error("OIDN error callback failed",n)}class Oa{_device;_aux;_hdrTransfer;_native;_webnn;_conversion;constructor(e,t,i,r,o){this._device=e,this._aux=t,this._hdrTransfer=i,this._native=r,this._webnn=o}get conversion(){return this._conversion}releaseConversion(){this._conversion?.dispose(),this._conversion=void 0}processImageData(e,t,i,r){const o=e.data,s=o.length/4,a=this._aux?9:3,u=new Float32Array(s*a);if(t&&!i||i&&!t)throw new Error("Normal map and albedo map are both required");if(t&&i&&(t.width!==i.width||t.height!==i.height||e.width!==t.width||e.height!==t.height))throw new Error("Image size mismatch");const p=t?.data,c=i?.data,l=p instanceof Float32Array?1:255,d=c instanceof Float32Array?1:255;for(let h=0;h<o.length;h+=4){const f=h/4*a;for(let g=0;g<3;g++)r?u[f+g]=o[h+g]:u[f+g]=o[h+g]/255,p&&(u[f+g+3]=p[h+g]/l),c&&(u[f+g+6]=c[h+g]/d)}return u}_processCPUTile(e,t,i,r,o,s,a){const u=Math.min(i.width,r-i.x),p=Math.min(i.height,o-i.y),c=u*t;let l=new Float32Array(c*p);for(let d=0;d<p;d++){const h=((d+i.y)*r+i.x)*t;l.set(e.subarray(h,h+c),d*c)}if(s&&(l=to({data:l,channels:t,inputScale:a,transfer:this._hdrTransfer})),u!==i.width||p!==i.height){const d=i.width*t,h=new Float32Array(d*i.height);for(let f=0;f<p;f++){const g=f*c;h.set(l.subarray(g,g+c),f*d)}l=h}return l}_writeTile(e,t,i,r,o,s){const{data:a,width:u}=e,p=i.x-t.x,c=i.y-t.y;for(let l=0;l<i.height;l++)for(let d=0;d<i.width;d++){const h=((l+c)*o+d+p)*3,f=((l+i.y)*u+(d+i.x))*4;for(let g=0;g<3;g++)s?a[f+g]=r[h+g]:a[f+g]=Math.min(Math.max(r[h+g]*255,0),255);e.data[f+3]=s?1:255}}executeTile=async(e,t,i,r,o,s,a,u,p,c,l)=>{const d=this._aux?9:3,h=new ci(r.input.x,r.input.y,r.input.width,r.input.height),f=new ci(r.output.x,r.output.y,r.output.width,r.output.height),g=h.width,m=h.height,$=this._device;if(!(e instanceof Float32Array)){const w=this._conversion??=new ro($,u,this._hdrTransfer),x=this._native,_=x?$.createCommandEncoder({label:"oidn/tile"}):void 0,{color:b,albedo:B,normal:P}=e;w.setImageSize(s,a),w.setInputScale(u?c:1),w.setInputTile(h),o&&w.copyInputDataToOutput(b,_);let T;if(x&&_&&b instanceof GPUBuffer&&(!this._aux||B instanceof GPUBuffer&&P instanceof GPUBuffer))w.forwardPacked(_,this._aux?[b,B,P]:[b],x.packedInputBuffer(g,m),x.precision,s,a,h,p);else{const k=w.forward(s,a,h,b,this._aux?B:void 0,this._aux?P:void 0,p,_);T=this._aux?[k.color,k.albedo,k.normal]:[k.color]}if(x&&_)return w.setOutputTile(f,h),x.executeTile(_,T,g,m,k=>w.inverse(k,b,_));const I=await this._webnn.execute(T,g,m);return w.setOutputTile(f,h),w.inverse(I,b)}const y=this._processCPUTile(e,d,h,s,a,u,c);let v=await(this._webnn?this._webnn.executeCPU(y,g,m):this._native.executeCPU(y,g,m,l));u&&(v=io({data:v,channels:3,inputScale:c,transfer:this._hdrTransfer})),this._writeTile(i,h,f,v,h.width,u);for(let w=0;w<f.height;w++)for(let x=0;x<f.width;x++){const _=(w*f.width+x)*4,b=((w+f.y)*s+(x+f.x))*4;for(let B=0;B<4;B++)t.data[_+B]=i.data[b+B]}};dispose(){this.releaseConversion()}}function Wn(n,e){return Math.ceil(n/e)*e}class Ua{_active=new Set;_settled=!1;_reason;constructor(e){const t=e.lost;if(!t)return;const i=r=>{if(this._settled)return;this._settled=!0,this._reason=r;const o=[...this._active];this._active.clear();for(const s of o)s(r)};t.then(r=>i(new Error(`WebGPU device lost: ${r.message}`)),i)}get lost(){return this._settled}get activeCount(){return this._active.size}register(e){return this._active.add(e),this._settled&&(this._active.delete(e),queueMicrotask(()=>e(this._reason))),()=>this._active.delete(e)}}class za{device;modelSpec;inputChannels;deviceLoss;aux;hdr;hdrTransfer;tiling;defaultPriority;tiles;native;webnn;executeTile;createTilePlanner;layeredRoutes=new Map;_staged;_layeredQueue=Promise.resolve();_layeredPending=0;defaultGPUTilePlanner;defaultGPUWorkspace;automaticTilePreparation;layeredInUse=!1;lastExecution;profileNextImage=!1;lastImageProfile;constructor(e,t,i,r,o,s,a,u,p){this.device=e,this.modelSpec=t,this.inputChannels=i,this.deviceLoss=u,this.aux=r,this.hdr=o.hdr,this.hdrTransfer=o.hdrTransfer,this.native=s.native,this.webnn=s.webnn,this.defaultPriority=o.defaultPriority,this.tiling=new Ia(o.targetSubmitMs,a,p),this.tiles=new Oa(e,r,o.hdrTransfer,s.native,s.webnn),this.executeTile=s.executeTile??this.tiles.executeTile,this.createTilePlanner=s.createTilePlanner??((c,l)=>new fo(c,l))}get defaultTileOverlap(){return tr(this.modelSpec.receptiveField)}resolveRoute(e,t,i){return this.tiling.resolve(i,()=>this.wholeImageFits(e,t))}wholeImageFits(e,t){const i=this.native;if(!i)return!0;const r=this.device.limits,o=Math.min(r.maxStorageBufferBindingSize,r.maxBufferSize),s=r.maxComputeWorkgroupsPerDimension;if(e*t*16>o)return!1;const a=Wn(e,K),u=Wn(t,K);if(Math.ceil(Math.max(a,u)/ge)>s)return!1;const p=i.tileFootprint(a,u);return p!==void 0&&p.largestStorageBuffer<=o&&p.maxWorkgroups<=s}layeredKernels(e){return e.subgroupsAvailable||this.modelSpec===Ci}isWarmGPUTileWorkspace(e,t){const i=this.defaultGPUWorkspace;return i?.size===e&&i.version===t&&i.conversion===this.tiles.conversion}stageLayered(e,t,i,r){return this._serializeLayered(()=>this._stageLayered(e,t,i,r))}async _stageLayered(e,t,i,r){const o=`${t}x${i}`;if(this._staged?.size===o)return!0;this._discardStaged();const s=()=>!this.deviceLoss.lost,a=await this._prepareLayered(e,t,i,r,s);return a?(this._discardStaged(),this._staged={size:o,prepared:a},!0):!1}activateLayeredNow(e,t,i,r,o){return this._serializeLayered(()=>this._activateLayered(e,t,i,r,o))}_serializeLayered(e){this._layeredPending++;const t=this._layeredQueue.then(e,e).finally(()=>{this._layeredPending--});return this._layeredQueue=t.catch(()=>{}),t}async _activateLayered(e,t,i,r,o){const s=()=>o()&&!this.deviceLoss.lost,a=this._staged;let u;if(a?.size===`${t}x${i}`?(this._staged=void 0,u=a.prepared):(this._discardStaged(),u=await this._prepareLayered(e,t,i,r,s)),!!u){if(!s()){u.workspace?.dispose();return}return this.defaultGPUWorkspace=void 0,e.activateLayered(u,s,()=>this.tiles.releaseConversion())}}async _prepareLayered(e,t,i,r,o){let s;try{s=await e.prepareLayered(t,i,r,this.hdrTransfer,o,[],()=>this.tiles.conversion?.bufferBytes()??0)}catch{return}if(s&&!o()){s.workspace?.dispose();return}return s}get stagedLayeredSize(){return this._staged?.size}_discardStaged(){const e=this._staged;this._staged=void 0,e?.prepared.workspace?.dispose()}releaseStagedBuffers(){if(!(!this._layeredPending&&!this._staged?.prepared.workspace))return this._serializeLayered(async()=>{const e=this._staged;e?.prepared.workspace&&(e.prepared.workspace.dispose(),this._staged={size:e.size,prepared:{bands:e.prepared.bands}})})}canProfile(){return!!this.native&&!!this.device.features?.has("timestamp-query")}dispose(){this._discardStaged(),this.layeredRoutes.clear(),this.tiles.dispose(),this.native?.dispose(),this.webnn?.dispose()}}function Ln(){return new DOMException("The denoise operation was aborted.","AbortError")}function Wa(n,e,t){return t.engine==="webnn"?{webnn:new _a(n,e,{precision:t.precision})}:{native:new _s(n,e,{precision:t.precision,kernel:t.kernel,gemm:t.gemm,subgroupMatrix:t.subgroupMatrix})}}function La(n){const{enabled:e,tileSize:t,minTileSize:i,maxTileSize:r,targetTileTimeMs:o}=n.tiling.controller;return{enabled:e,currentTileSize:t,minTileSize:i,maxTileSize:r,targetTileTimeMs:o}}function Da(n){return{configured:n.kernelSetting,gemm:n.gemm,maxSpatialInputBlocks:n.maxSpatialInputBlocks,subgroupsAvailable:n.subgroupsAvailable,subgroupMatrix:n.subgroupMatrix}}class Ra{_device;_engine;_session;constructor(e,t,i={},r={}){const o=Pa(i);this._engine=o.engine;const s=o.modelSpec??or(e),a=mo(e,s),u=o.aux??a.inputChannels===9,p=u?9:3;if(a.inputChannels!==p)throw new Error(`OIDN model expects ${a.inputChannels} input channels, but aux=${u} provides ${p}`);this._device=t;const c=new Ua(t),l=(r.backend??Wa)(t,a,o),d=l.native,h=d?(s===ir||s===Ci)&&d.precision==="fp16"&&d.kernelSetting==="auto"&&o.gemm===void 0&&o.subgroupMatrix===void 0:void 0;this._session=new za(t,a.spec,a.inputChannels,u,o,l,h,c,r.tileSize)}getDevice(){return this._device}async prepare(){const e=this._session;if(e.webnn){await e.webnn.prepare();const t=e.defaultTileOverlap,{tileSize:i,minTileSize:r}=e.tiling.controller;await e.webnn.prewarm([...new Set([i,r])].map(o=>({width:o+2*t,height:o+2*t})));return}await e.native.prepare()}async prepareForImage(e,t,i={}){const r=this._session,o=Gr(i,r.defaultPriority),s=r.resolveRoute(e,t,o),a=Mi(e,t,s.whole?Math.ceil(Math.max(e,t)/K)*K:s.controller.tileSize,r.defaultTileOverlap),u=jt(a),p=r.automaticTilePreparation;p&&await p.catch(()=>{});const c=`${e}x${t}`,l=r.native,d=r.layeredRoutes.get(c);if(!s.whole&&l&&s.automatic&&d!=="tiles"&&r.layeredKernels(l)&&a.tiles.length>1){if(l.currentLayered(e,t))return;const h=await r.stageLayered(l,e,t,r.hdr);if(r.layeredRoutes.set(c,h?"strips":"tiles"),h)return}await r.webnn?.prewarm(u),r.native?.prewarm(u)}getRuntimeInfo(){const e=this._session,t=e.native,i=e.webnn??t,r={kernel:t?Da(t):void 0,webnn:e.webnn?.support,tileController:La(e)};return{configuredEngine:this._engine,gpuEngine:e.webnn?"webnn":"wgsl",precision:i.precision,aux:e.aux,hdr:e.hdr,hdrTransfer:e.hdrTransfer,model:e.modelSpec.id,modelFamily:e.modelSpec.family,inputChannels:e.inputChannels,targetSubmitMs:e.tiling.controller.targetTileTimeMs,resources:i.getResourceInfo(),lastExecution:e.lastExecution,activeExecutionCount:e.deviceLoss.activeCount,debug:r,kernel:r.kernel,webnn:r.webnn,dynamicTile:r.tileController}}profileNextExecution(){return Le("profileNextExecution"),this._session.canProfile()?(this._session.profileNextImage=!0,!0):!1}getLastExecutionProfile(){Le("getLastExecutionProfile");const e=this._session.lastImageProfile;return e?Promise.resolve(e):void 0}denoise(e,t={}){const{signal:i,profile:r,progress:o,scheduling:s,denoiseAlpha:a}=t;return new Promise((u,p)=>{if(i?.aborted){p(Ln());return}let c=!1;const l=()=>{c=!0,i?.removeEventListener("abort",d)},d=()=>{c||(l(),h.abort(),p(Ln()))},h=this._createRun({color:e.color,albedo:e.albedo,normal:e.normal,...Un(t,this._session.defaultPriority),progress:o,scheduling:s,denoiseAlpha:a,error:f=>{c||(l(),p(f))}},r===!0,(f,g,m)=>{c||(l(),u(r===!0&&m?{output:f,stats:g,profile:m}:{output:f,stats:g}))});i?.addEventListener("abort",d,{once:!0}),h.start()})}tileExecute(e){Le("tileExecute");const{color:t,albedo:i,normal:r,denoiseAlpha:o,scheduling:s,progress:a,done:u,error:p}=e;return this._createRun({color:t,albedo:i,normal:r,denoiseAlpha:o,scheduling:s,error:p,...Un(e,this._session.defaultPriority),progress:a&&(({output:c,data:l,region:d,index:h,count:f})=>a(c,l,new ci(d.x,d.y,d.width,d.height),h,f))},!1,c=>u(c)).start()}_createRun(e,t,i){return new Ea(this._session,e,t,i)}dispose(){this._session.dispose()}}async function Na(){if(!navigator.gpu)throw new Error("WebGPU is not available");const n={powerPreference:"high-performance"},e=await navigator.gpu.requestAdapter(n);if(!e)throw new Error("No WebGPU adapter is available");const t={},i=[];e.features.has("timestamp-query")&&i.push("timestamp-query"),e.features.has("bgra8unorm-storage")&&i.push("bgra8unorm-storage"),e.features.has("shader-f16")&&i.push("shader-f16");for(const o of["subgroups","chromium-experimental-subgroup-matrix"])e.features.has(o)&&i.push(o);t.requiredFeatures=i;const r=e.limits;return t.requiredLimits={maxComputeWorkgroupStorageSize:r.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:r.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:r.maxStorageBufferBindingSize,maxBufferSize:r.maxBufferSize,maxComputeWorkgroupSizeX:r.maxComputeWorkgroupSizeX,maxComputeInvocationsPerWorkgroup:r.maxComputeInvocationsPerWorkgroup},e.requestDevice(t)}class Xa{dims=[];paddedDims=[];layout="x";dataType="Float32";getByteSize(){let e=1;for(const t of this.paddedDims)e*=t;return this.dataType==="Float32"?e*=4:this.dataType==="Float16"&&(e*=2),e}}class Ya{desc;data;constructor(e,t){this.desc=e,this.data=t}}class Ga{_view;offset=0;constructor(e){this._view=e}read(e){const t=this._view,i=this.offset;switch(this.offset+=e,e){case 1:return t.getUint8(i);case 2:return t.getUint16(i,!0);case 4:return t.getUint32(i,!0);case 8:return Number(t.getBigUint64(i,!0));default:throw new Error("unsupported read size")}}}function Fa(n){const e=new Uint8Array(n),t=new Ga(new DataView(n));if(t.read(2)!==16855)throw new Error("invalid or corrupted weights blob");const r=t.read(1);if(t.read(1),r!==2)throw new Error("unsupported weights blob version");const o=t.read(8);t.offset=o;const s=t.read(4),a=new Map;for(let u=0;u<s;++u){const p=new Xa,c=t.read(2),l=new TextDecoder().decode(e.subarray(t.offset,t.offset+c));t.offset+=c;const d=t.read(1);for(let $=0;$<d;++$)p.dims.push(t.read(4));p.paddedDims=[...p.dims],new TextDecoder().decode(e.subarray(t.offset,t.offset+d))==="oihw"&&(p.layout="oihw"),t.offset+=d;const f=String.fromCharCode(t.read(1));if(f==="f")p.dataType="Float32";else if(f==="h")p.dataType="Float16";else throw new Error("invalid tensor data type");const g=t.read(8),m=e.slice(g,g+p.getByteSize());a.set(l,new Ya(p,m))}return a}async function Ha(n,e={}){const{device:t,...i}=e,r=t??await Na(),o=Fa(n),s=new Ra(o,r,i);return await s.prepare(),s}function ja(n){return n.buffer instanceof ArrayBuffer&&n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer:new Uint8Array(n).buffer}async function Va(n,e){let t;if(typeof n=="string"||n instanceof URL){const i=await fetch(n);if(!i.ok)throw new Error(`Failed to load denoiser weights from ${String(n)}: HTTP ${i.status}`);t=await i.arrayBuffer()}else n instanceof Uint8Array?t=ja(n):t=n;return Ha(t,e)}async function vi(n,e){const t=await fetch(String(n),{signal:e});if(!t.ok)throw new Error(`Failed to load OIDN weights from ${n}: ${t.status} ${t.statusText}`);const i=await t.arrayBuffer(),r=new Uint8Array(i);if(r[0]!==215||r[1]!==65)throw new Error(`Invalid OIDN TZA weights from ${n}: expected magic D7 41 (received non-TZA content).`);return i}async function Fr(n,e,t={},i=vi){await n.init();const r=n.device;if(n.backend!=="webgpu"||!r)throw new Error("OIDN requires a WebGPU engine.");const o=t.auxiliaryModelUrls,s=await Promise.all([n._getWeights(String(e),()=>i(e,t.signal)),...o?[n._getWeights(String(o.albedo),()=>i(o.albedo,t.signal)),n._getWeights(String(o.normal),()=>i(o.normal,t.signal))]:[]]),a={hdrTransfer:t.hdrTransfer??"pu",device:r,...Vr(t)},u=async(l,d,h)=>{const f=await Va(l,{hdr:d,...a});if(f.getRuntimeInfo().aux!==h)throw f.dispose(),new Error(`OIDN weights do not match aux=${h}.`);return f};let p,c;try{if(p=await u(s[0],t.hdr??!0,t.aux??!0),o){c=await u(s[1],!1,!1);const l=await u(s[2],!1,!1);p.auxiliaryDenoisers={albedo:c,normal:l}}}catch(l){throw c?.dispose(),p?.dispose(),l}return p}function qa(n,e,t={}){return Fr(n,e,t)}let Dn=!1;function Ka(n,e={}){const{model:t="standard",weightsBaseUrl:i,auxiliaryModelUrls:r,...o}=e,s=Fi(t,i),a=i===void 0&&t!=="cleanAuxLarge",u=new Set(i===void 0&&t==="cleanAuxLarge"?[s,...r?[]:Object.values(Hi()).map(String)]:[]),p=async(c,l)=>{try{return await vi(c,l)}catch(d){if(l?.aborted)throw d;if(a&&String(c)===s)return Dn||(Dn=!0,console.warn('Bundled OIDN weights failed to load; falling back to jsDelivr. In Vite development add optimizeDeps: { exclude: ["@meimu/mutracer"] }, or pass weightsBaseUrl to self-host the weights.',d)),vi(Fi(t,qr),l);throw u.has(String(c))?new Error(`Failed to load ${Kr} network from ${c}. Self-host node_modules/oidn-weights/*.tza and pass weightsBaseUrl. ${d instanceof Error?d.message:String(d)}`):d}};return Fr(n,s,{...o,auxiliaryModelUrls:r??(t==="cleanAuxLarge"?Hi(i):void 0)},p)}function nu(n,e){return e.weightsUrl!==void 0?qa(n,e.weightsUrl,e):Ka(n,e)}export{nu as loadOIDNNetwork};
