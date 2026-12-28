(()=>{var U={seed:7,loopMs:6960,bendAmount:15,stemSway:150,swayMix:40,gustSize:100,lean:7,moundHeight:4,moundSize:100,bladeLength:100,bladeWidth:100,focusBlur:5,haze:30,rimStrength:80,litColor:"#BE81B3",hotColor:"#C9539F",shadowColor:"#2C1945",rootColor:"#201335",rockColor:"#3A302F",rockLitColor:"#6B5B57",rockDarkColor:"#1A1418",stemColor:"#8A5789",glowColor:"#2A1F3D",glowAmount:40,flowerSize:100,hover:50,grain:0,vignette:0},ze={into:{},out:{hover:"advanced"}},Je={advanced:U};function Xe(e){var u,f,r,a;let n={...e};for(let[t,m]of Object.entries(ze.into))n[t]=(r=(u=e==null?void 0:e[m])==null?void 0:u[t])!=null?r:(f=Je[m])==null?void 0:f[t];for(let[t,m]of Object.entries(ze.out))n[t]!==void 0&&(n[m]={...(a=n[m])!=null?a:{},[t]:n[t]});return n}var te=(e,n,u)=>Math.min(Math.max(e,n),u),q=e=>te(e,0,1),N=(e,n,u)=>{let f=q((u-e)/(n-e));return f*f*(3-2*f)},C=(e,n)=>typeof e=="number"&&Number.isFinite(e)?e:n;function P(e,n="#000000"){let u=typeof e=="string"?e.trim():"",f=u.match(/^var\([^,]+,\s*(.+)\)$/);if(f&&(u=f[1].trim()),u[0]==="#"){let a=u.slice(1);if((a.length===3||a.length===4)&&(a=a.split("").map(t=>t+t).join("")),a.length>=6){let t=parseInt(a.slice(0,6),16);if(!isNaN(t))return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}}let r=u.match(/rgba?\(([^)]+)\)/);if(r){let a=r[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat);if(a.length>=3&&a.every(t=>!isNaN(t)))return[a[0]/255,a[1]/255,a[2]/255]}return e===n?[0,0,0]:P(n,n)}function _e(e,n,u){return[e[0]+(n[0]-e[0])*u,e[1]+(n[1]-e[1])*u,e[2]+(n[2]-e[2])*u]}function fe(e){return function(){e|=0,e=e+1831565813|0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ee(e,n,u){let f=Math.imul(e,374761393)+Math.imul(n,668265263)+Math.imul(u,-2048144777)|0;return f=Math.imul(f^f>>>13,1274126177),f^=f>>>16,(f>>>0)/4294967296}function oe(e,n,u){let f=Math.floor(e),r=Math.floor(n),a=e-f,t=n-r,m=a*a*(3-2*a),o=t*t*(3-2*t),p=ee(f,r,u),R=ee(f+1,r,u),b=ee(f,r+1,u),F=ee(f+1,r+1,u);return p+(R-p)*m+(b-p)*o+(p-R-b+F)*m*o}function ce(e,n,u){let f=oe(e,n,u)*.6+oe(e*2.1+5.2,n*2.1+1.3,u+1)*.28+oe(e*4.3+2.7,n*4.3+9.1,u+2)*.12;return q((f-.5)*1.9+.5)}function le(e){let n=q(e/.66);return .656-.097*(n*n*(3-2*n))+.007*Math.sin(e*23+1.3)+.005*Math.sin(e*41+.4)}function Qe(e,n,u){let f=0,r=n;for(;f<r;){let a=f+r>>1;e[a]<u?f=a+1:r=a}return f}var Ze={boulder:{pts:[[0,1],[.02,.62],[.09,.32],[.22,.1],[.42,0],[.66,.03],[.84,.14],[.95,.38],[1,.72],[1,1]],peak:[.5,.32]},wedge:{pts:[[0,1],[.06,.68],[.2,.34],[.4,.04],[.5,0],[.62,.12],[.8,.42],[.94,.7],[1,1]],peak:[.47,.35]},small:{pts:[[0,1],[.08,.5],[.3,.1],[.58,0],[.84,.25],[1,.7],[1,1]],peak:[.55,.38]},slab:{pts:[[0,1],[.06,.45],[.28,.12],[.66,0],[.9,.2],[1,.6],[1,1]],peak:[.6,.4]},pointed:{pts:[[0,1],[.15,.5],[.42,.04],[.55,0],[.78,.4],[1,1]],peak:[.5,.4]},edge:{pts:[[0,1],[0,.15],[.45,0],[.85,.3],[1,1]],peak:[.4,.4]}},eo=[{x0:.283,x1:.332,y0:.648,y1:.69,shape:"small"},{x0:.545,x1:.635,y0:.596,y1:.65,shape:"slab"},{x0:-.004,x1:.03,y0:.656,y1:.722,shape:"edge"},{x0:-.01,x1:.166,y0:.607,y1:.78,shape:"wedge"},{x0:.693,x1:.889,y0:.545,y1:.735,shape:"boulder"},{x0:.322,x1:.389,y0:.694,y1:.78,shape:"small"},{x0:.435,x1:.508,y0:.735,y1:.783,shape:"slab"},{x0:.557,x1:.598,y0:.762,y1:.828,shape:"pointed"},{x0:.815,x1:.923,y0:.811,y1:1.04,shape:"small"}],oo=[{x0:.186,x1:.227,yTop:.71,yBase:.79,heads:5,r:3,spread:.6,twig:!1,w:.8},{x0:.347,x1:.383,yTop:.566,yBase:.7,heads:6,r:2.4,spread:.35,twig:!0,w:.7},{x0:.513,x1:.523,yTop:.616,yBase:.66,heads:2,r:2.2,spread:.3,twig:!1,w:.7},{x0:.572,x1:.592,yTop:.514,yBase:.61,heads:3,r:2.6,spread:.35,twig:!0,w:.7},{x0:.677,x1:.689,yTop:.52,yBase:.575,heads:2,r:2.4,spread:.3,twig:!1,w:.7},{x0:.705,x1:.766,yTop:.434,yBase:.575,heads:5,r:3.9,spread:.3,twig:!0,w:.8},{x0:.77,x1:.821,yTop:.607,yBase:.725,heads:5,r:6.5,spread:.58,twig:!1,w:1},{x0:.852,x1:.884,yTop:.507,yBase:.575,heads:3,r:2.6,spread:.35,twig:!0,w:.7},{x0:.962,x1:.977,yTop:.514,yBase:.585,heads:2,r:2.4,spread:.3,twig:!1,w:.7}],W=13,De=14;function to(e,n,u,f,r){let a=fe(n*7919+13),t=new Float32Array(e*W),m=new Float32Array(e),o=100/Math.max(f,10),p=r*Math.PI/180;for(let x=0;x<e;x++){let A=a()<.6?1-Math.sqrt(1-a()):a(),w=-.03+1.06*a(),L=le(w),T=.28+.72*A,h=(w-.5)/T*6*o,i=A*9*o,B=ce(h,i,n),l=ce(h+.25,i,n),v=L+(1.04-L)*Math.pow(A,1.1)-B*u*(.25+.75*A),d=(.011+.058*Math.pow(A,1.5))*(.6+.8*a())*(.7+.6*B),S=.8+2.4*A*A+a()*.6,V=p+(a()-.5)*.55+(l-B)*1.2,k=1-.45*N(.6,1.15,(1-w)*.65+A*.65),z=q((.08+1.1*N(.3,.8,B)-(l-B)*2+(a()-.5)*.25)*k),D=Math.exp(-Math.pow((v-.8)/.09,2))*N(.18,.35,w)*(1-N(.82,.97,w)),G=q((.25+.75*D)*(.35+.65*N(.4,.85,B))+(a()-.5)*.2),c=N(.35,.75,oe(h*.7+31,i*.7+7,n+5)),y=x*W;t[y]=w,t[y+1]=v,t[y+2]=d,t[y+3]=S,t[y+4]=V,t[y+5]=z,t[y+6]=G,t[y+7]=c,t[y+8]=a()*Math.PI*2,t[y+9]=3+Math.floor(a()*5),t[y+10]=Math.pow(1-A,4),t[y+11]=N(.84,1,A),t[y+12]=(.85+.25*a())*Math.sqrt(k),m[x]=v}let R=new Uint32Array(e);for(let x=0;x<e;x++)R[x]=x;R.sort((x,A)=>m[x]-m[A]);let b=new Float32Array(e*W),F=new Float32Array(e);for(let x=0;x<e;x++){let A=R[x];b.set(t.subarray(A*W,A*W+W),x*W),F[x]=m[A]}return{data:b,keys:F}}function no(e,n,u){let r=100/Math.max(u,10),a=new Float32Array(161*6);for(let t=0;t<=160;t++){let m=-.02+1.04*t/160,o=(m-.5)/.28*6*r,p=le(m)-ce(o,0,e)*n*.25+.012;a.set([m,p,0,m,1.02,1],t*6)}return a}function ro(e){let n=fe(e*131+5),u=[],f=[],r=[.75,-.66],a=Math.hypot(r[0],r[1]);return r[0]/=a,r[1]/=a,eo.forEach((t,m)=>{let o=u.length/6,p=Ze[t.shape],R=[],b=p.pts;for(let l=0;l<b.length;l++){let v=b[l],d=b[(l+1)%b.length];if(R.push(v),l<b.length-1){let S=(v[0]+d[0])/2,V=(v[1]+d[1])/2,k=d[0]-v[0],z=d[1]-v[1],D=Math.hypot(k,z)||1,G=(n()-.5)*.08;R.push([S-z/D*G,V+k/D*G])}}let F=p.peak,x=R.map(l=>{let v=.45+(n()-.5)*.2;return[l[0]+(F[0]-l[0])*v+(n()-.5)*.04,l[1]+(F[1]-l[1])*v+(n()-.5)*.04]}),A=(t.x0+t.x1)/2,w=le(A),L=Math.pow(q((t.y1-w)/(1.04-w)),1/1.1),T=Math.pow(1-L,4),h=l=>[t.x0+l[0]*(t.x1-t.x0),t.y0+l[1]*(t.y1-t.y0)],i=(l,v,d,S)=>{let V=(l[0]+v[0]+d[0])/3-F[0],k=(l[1]+v[1]+d[1])/3-F[1],z=V*(t.x1-t.x0)*1.5,D=k*(t.y1-t.y0),G=Math.hypot(z,D)||1,c=z/G*r[0]+D/G*r[1];S&&(c*=.5);let y=te(.5+.45*c+(n()-.5)*.28,.04,1);for(let s of[l,v,d]){let H=h(s);u.push(H[0],H[1],y,s[1],T,m*1.7)}},B=R.length;for(let l=0;l<B;l++){let v=(l+1)%B;i(R[l],R[v],x[v],!1),i(R[l],x[v],x[l],!1),i(F,x[l],x[v],!0)}f.push({first:o,count:u.length/6-o,y:t.y1-.12*(t.y1-t.y0)})}),{data:new Float32Array(u),ranges:f}}function ao(e){let n=fe(e*31+7),u=[],f=[];return oo.forEach((r,a)=>{let t=u.length/12,m=r.yBase-r.yTop,o=(r.x0+r.x1)/2,p=a*3.1,R=w=>te((r.yBase-w)/m,0,1.3),b=(w,L,T,h,i,B,l,v)=>{u.push(w,L,T,h,R(L),i,m,v,o,r.yBase,B,l)},F=(w,L,T,h,i)=>{let B=(T-w)*1200,l=(h-L)*800,v=Math.hypot(B,l)||1,d=-l/v*i,S=B/v*i;b(w,L,d,S,0,1,0,p),b(w,L,-d,-S,0,-1,0,p),b(T,h,d,S,0,1,0,p),b(T,h,d,S,0,1,0,p),b(w,L,-d,-S,0,-1,0,p),b(T,h,-d,-S,0,-1,0,p)},x=(w,L,T,h)=>{let i=T*1.25,B=[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]];for(let l of B)b(w,L,l[0]*i,l[1]*i,1,l[0]*1.25,l[1]*1.25,h)},A=.75*r.w+.6;for(let w=0;w<r.heads;w++){let L=r.x0+(r.x1-r.x0)*(w===0?.5+(n()-.5)*.4:n()),T=w===0?r.yTop:r.yTop+m*r.spread*n(),h=o+(n()-.5)*(r.x1-r.x0)*.25,i=r.yBase,B=h+(L-h)*.2,l=(i+T)/2,v=[];for(let d=0;d<=9;d++){let S=d/9,V=1-S;v.push([V*V*h+2*V*S*B+S*S*L,V*V*i+2*V*S*l+S*S*T])}for(let d=0;d<9;d++)F(v[d][0],v[d][1],v[d+1][0],v[d+1][1],A);if(r.twig&&n()<.8){let d=v[4+Math.floor(n()*4)],S=n()<.5?-1:1,V=d[0]+S*(.006+n()*.01),k=d[1]-(.012+n()*.014);F(d[0],d[1],V,k,A*.8),x(V,k,r.r*.55,n()*10)}x(L,T,r.r*(.85+.4*n()),n()*10)}f.push({first:t,count:u.length/12-t,y:r.yBase})}),{data:new Float32Array(u),ranges:f}}var Ge=`
uniform float uGust;
uniform float uSway;
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float pnoise(vec2 p, float P){
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, P); float x1 = mod(i.x + 1.0, P);
  float a = hash21(vec2(x0, i.y)); float b = hash21(vec2(x1, i.y));
  float c = hash21(vec2(x0, i.y + 1.0)); float d = hash21(vec2(x1, i.y + 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 2.0 - 1.0;
}
float windAt(vec2 p, float t, float ph, float k){
  const float TAU = 6.2831853;
  float g = 0.65 * pnoise(vec2(p.x * 2.5 * uGust - t * 4.0, p.y * 3.5 * uGust + 0.7), 4.0)
          + 0.35 * pnoise(vec2(p.x * 5.0 * uGust - t * 8.0, p.y * 7.0 * uGust + 3.1), 8.0);
  float s = 0.78 + 0.22 * cos(TAU * 3.0 * (t - 0.79));
  float sway = sin(TAU * k * t + ph);
  return s * mix(g * 1.3, sway, uSway) + 0.2;
}
`,so=`#version 300 es
precision highp float;
layout(location=0) in vec2 aV;
layout(location=1) in vec4 aA;
layout(location=2) in vec4 aB;
layout(location=3) in vec4 aC;
layout(location=4) in float aS;
uniform vec2 uRes;
uniform float uT;
uniform float uAmp;
uniform float uLen;
uniform float uWidth;
uniform float uBlurPx;
uniform float uHazeAmt;
uniform vec4 uMouse;
${Ge}
out float vH; out float vSide; out float vLit; out float vRim; out float vHot;
out float vHaze; out float vAlpha; out float vSoft; out float vShade; out float vLight;
void main(){
  float h = aV.x;
  float unit = uRes.y / 800.0;
  float w = windAt(aA.xy, uT, aC.x, aC.y);
  vec2 dm = (aA.xy - uMouse.xy) * vec2(uRes.x / uRes.y, 1.0);
  float near = exp(-dot(dm, dm) / 0.04);
  w += near * uMouse.z * (dm.x * inversesqrt(dm.x * dm.x + 0.0064)) * (1.8 + 1.6 * uMouse.w);
  float bend = w * uAmp;
  float len = aA.z * uRes.y * uLen;
  float sl = sin(aB.x); float cl = cos(aB.x);
  float hh = h * h;
  vec2 p = aA.xy * uRes + vec2(len * (sl * h + bend * hh), -len * h * cl * (1.0 - 0.35 * bend * bend * hh));
  vec2 tang = normalize(vec2(sl + 2.0 * bend * h, -cl) + vec2(1e-5));
  vec2 nrm = vec2(-tang.y, tang.x);
  float halfW = 0.5 * aA.w * uWidth * unit * pow(1.0 - h, 0.75);
  float blur = aC.w * uBlurPx * unit;
  float wTot = halfW + 0.5 + blur * 0.5;
  p += nrm * aV.y * wTot;
  vSoft = clamp((wTot - halfW) / wTot, 0.02, 1.0);
  vAlpha = clamp(0.45 + halfW, 0.0, 1.0) * mix(1.0, 0.55, aC.w);
  vH = h; vSide = aV.y; vLit = aB.y; vHot = aB.w;
  vRim = aB.z * (1.0 + near * uMouse.z * 0.6);
  vHaze = aC.z * uHazeAmt; vShade = aS;
  vLight = clamp(0.5 + 0.45 * w, 0.0, 1.0);
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}`,uo=`#version 300 es
precision highp float;
uniform vec3 uRoot; uniform vec3 uShadow; uniform vec3 uGrass; uniform vec3 uLit;
uniform vec3 uHot; uniform vec3 uRim; uniform vec3 uHaze; uniform float uRimAmt;
in float vH; in float vSide; in float vLit; in float vRim; in float vHot;
in float vHaze; in float vAlpha; in float vSoft; in float vShade; in float vLight;
out vec4 o;
void main(){
  float h = vH;
  vec3 body = mix(uShadow, uGrass, smoothstep(0.0, 0.55, vLit));
  body = mix(body, mix(uLit, uHot, vHot), smoothstep(0.45, 1.0, vLit));
  vec3 col = mix(uRoot, body, smoothstep(0.0, 0.6, h + vLit * 0.2));
  float rim = vRim * smoothstep(0.35, 1.0, h) * (0.45 + 0.75 * vLight) * uRimAmt;
  col = mix(col, uRim, clamp(rim, 0.0, 1.0));
  col *= vShade;
  col = mix(col, uHaze, clamp(vHaze, 0.0, 1.0));
  float cov = clamp((1.0 - abs(vSide)) / max(vSoft, 0.02), 0.0, 1.0);
  float a = cov * vAlpha * (1.0 - 0.45 * smoothstep(0.8, 1.0, h));
  o = vec4(col * a, a);
}`,io=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
layout(location=1) in float aT;
out float vT;
void main(){ vT = aT; gl_Position = vec4(aP.x * 2.0 - 1.0, 1.0 - aP.y * 2.0, 0.0, 1.0); }`,co=`#version 300 es
precision highp float;
uniform vec3 uRoot; uniform vec3 uShadow; uniform vec3 uHaze; uniform float uHazeAmt;
in float vT; out vec4 o;
void main(){
  vec3 top = mix(uShadow, uHaze, uHazeAmt * 0.5);
  o = vec4(mix(top, uRoot, smoothstep(0.0, 0.5, vT)), 1.0);
}`,Ue=`#version 300 es
precision highp float;
out vec2 vUV;
void main(){
  vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  vUV = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}`,fo=`#version 300 es
precision highp float;
uniform vec3 uBg; uniform vec3 uGlow; uniform float uGlowAmt;
in vec2 vUV; out vec4 o;
void main(){
  float y = 1.0 - vUV.y;
  o = vec4(mix(uBg, uGlow, uGlowAmt * pow(smoothstep(0.0, 0.62, y), 1.6)), 1.0);
}`,lo=`#version 300 es
precision highp float;
uniform float uGrain; uniform float uVig; uniform float uSeed; uniform vec2 uRes;
in vec2 vUV; out vec4 o;
float h1(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec2 c = (vUV - 0.5) * vec2(uRes.x / uRes.y, 1.0);
  float v = uVig * smoothstep(0.35, 1.05, length(c) * 1.1);
  float n = h1(gl_FragCoord.xy + vec2(uSeed, uSeed * 0.37)) - 0.5;
  float g = uGrain * 0.35;
  vec3 add = vec3(max(n, 0.0) * 2.0 * g);
  float a = v + (1.0 - v) * max(-n, 0.0) * 2.0 * g;
  o = vec4(add * (1.0 - v), a);
}`,mo=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
layout(location=1) in vec4 aI;
out vec2 vP; out float vShade; out float vY; out float vHaze; out float vSeed;
void main(){
  vP = aP; vShade = aI.x; vY = aI.y; vHaze = aI.z; vSeed = aI.w;
  gl_Position = vec4(aP.x * 2.0 - 1.0, 1.0 - aP.y * 2.0, 0.0, 1.0);
}`,vo=`#version 300 es
precision highp float;
uniform vec3 uRockDark; uniform vec3 uRock; uniform vec3 uRockLit; uniform vec3 uHaze;
uniform float uHazeAmt; uniform float uAspect;
in vec2 vP; in float vShade; in float vY; in float vHaze; in float vSeed;
out vec4 o;
float h21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p){ vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), u.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), u.x), u.y); }
void main(){
  vec3 col = mix(uRockDark, uRock, smoothstep(0.0, 0.5, vShade));
  col = mix(col, uRockLit, smoothstep(0.5, 1.0, vShade));
  vec2 q = vP * vec2(uAspect, 1.0) * 160.0 + vSeed * 17.0;
  float n = vn(q) * 0.6 + vn(q * 2.7) * 0.4;
  col *= 0.82 + 0.36 * n;
  col *= mix(1.0, 0.45, smoothstep(0.55, 1.0, vY));
  col = mix(col, uHaze, clamp(vHaze * uHazeAmt, 0.0, 1.0));
  o = vec4(col, 1.0);
}`,ho=`#version 300 es
precision highp float;
layout(location=0) in vec2 aP;
layout(location=1) in vec2 aO;
layout(location=2) in vec4 aI;
layout(location=3) in vec4 aJ;
uniform vec2 uRes; uniform float uT; uniform float uAmp; uniform float uHead; uniform vec4 uMouse;
${Ge}
out vec2 vUV; out float vKind; out float vH; out float vSeed;
void main(){
  float unit = uRes.y / 800.0;
  vec2 base = aJ.xy;
  float w = windAt(base, uT, base.x * 37.0, 4.0);
  vec2 dm = (base - uMouse.xy) * vec2(uRes.x / uRes.y, 1.0);
  float near = exp(-dot(dm, dm) / 0.04);
  w += near * uMouse.z * (dm.x * inversesqrt(dm.x * dm.x + 0.0064)) * (1.8 + 1.6 * uMouse.w);
  float bend = w * uAmp;
  float hb = aI.x;
  float L = aI.z * uRes.y;
  vec2 p = aP * uRes + vec2(L * bend * hb * hb, L * 0.3 * bend * bend * hb * hb);
  float sc = aI.y > 0.5 ? uHead : 1.0;
  p += aO * unit * sc;
  vUV = aJ.zw; vKind = aI.y; vH = hb; vSeed = aI.w;
  gl_Position = vec4(p.x / uRes.x * 2.0 - 1.0, 1.0 - p.y / uRes.y * 2.0, 0.0, 1.0);
}`,po=`#version 300 es
precision highp float;
uniform vec3 uStem; uniform vec3 uStemTip; uniform vec3 uFlower;
in vec2 vUV; in float vKind; in float vH; in float vSeed;
out vec4 o;
void main(){
  if (vKind < 0.5) {
    float cov = (1.0 - smoothstep(0.35, 1.0, abs(vUV.x))) * 0.95;
    vec3 c = mix(uStem, uStemTip, smoothstep(0.4, 1.0, vH));
    o = vec4(c * cov, cov);
    return;
  }
  float r = length(vUV);
  float ang = atan(vUV.y, vUV.x);
  float edge = 0.86 + 0.07 * sin(ang * 11.0 + vSeed * 13.0) + 0.04 * sin(ang * 23.0 + vSeed * 7.0);
  float cov = 1.0 - smoothstep(edge - 0.14, edge + 0.04, r);
  vec3 dark = uFlower * 0.55;
  vec3 hi = mix(uFlower, vec3(1.0), 0.4);
  vec3 c = mix(dark, uFlower, 1.0 - smoothstep(-0.3, 0.85, vUV.y));
  c = mix(c, hi, (1.0 - smoothstep(-0.75, -0.1, vUV.y)) * (1.0 - smoothstep(0.2, 0.9, abs(vUV.x))) * 0.8);
  c *= 0.92 + 0.16 * fract(sin(dot(floor(vUV * 9.0), vec2(12.9898, 78.233)) + vSeed) * 43758.5453);
  o = vec4(c * cov, cov);
}`;function X(e,n,u,f){let r=(p,R)=>{let b=e.createShader(p);if(e.shaderSource(b,R),e.compileShader(b),!e.getShaderParameter(b,e.COMPILE_STATUS)){let F=e.getShaderInfoLog(b);throw e.deleteShader(b),new Error("Shader compile failed: "+F)}return b},a=r(e.VERTEX_SHADER,n),t=r(e.FRAGMENT_SHADER,u),m=e.createProgram();if(e.attachShader(m,a),e.attachShader(m,t),e.linkProgram(m),e.deleteShader(a),e.deleteShader(t),!e.getProgramParameter(m,e.LINK_STATUS))throw new Error("Program link failed: "+e.getProgramInfoLog(m));let o={};for(let p of f){let R=e.getUniformLocation(m,p);if(R===null)throw new Error("Missing uniform "+p);o[p]=R}return{prog:m,u:o}}function bo(e){let n=X(e,so,uo,["uRes","uT","uAmp","uLen","uWidth","uBlurPx","uHazeAmt","uMouse","uGust","uSway","uRoot","uShadow","uGrass","uLit","uHot","uRim","uHaze","uRimAmt"]),u=X(e,io,co,["uRoot","uShadow","uHaze","uHazeAmt"]),f=X(e,Ue,fo,["uBg","uGlow","uGlowAmt"]),r=X(e,Ue,lo,["uGrain","uVig","uSeed","uRes"]),a=X(e,mo,vo,["uRockDark","uRock","uRockLit","uHaze","uHazeAmt","uAspect"]),t=X(e,ho,po,["uRes","uT","uAmp","uHead","uMouse","uGust","uSway","uStem","uStemTip","uFlower"]),m=new Float32Array(De*2);for(let h=0;h<=6;h++)m.set([h/6,-1,h/6,1],h*4);let o=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,o),e.bufferData(e.ARRAY_BUFFER,m,e.STATIC_DRAW);let p=e.createBuffer(),R=e.createVertexArray();e.bindVertexArray(R),e.bindBuffer(e.ARRAY_BUFFER,o),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,8,0);for(let h=1;h<=4;h++)e.enableVertexAttribArray(h),e.vertexAttribDivisor(h,1);e.bindVertexArray(null);let b=e.createBuffer(),F=e.createVertexArray();e.bindVertexArray(F),e.bindBuffer(e.ARRAY_BUFFER,b),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,12,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,1,e.FLOAT,!1,12,8),e.bindVertexArray(null);let x=e.createBuffer(),A=e.createVertexArray();e.bindVertexArray(A),e.bindBuffer(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,24,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,4,e.FLOAT,!1,24,8),e.bindVertexArray(null);let w=e.createBuffer(),L=e.createVertexArray();e.bindVertexArray(L),e.bindBuffer(e.ARRAY_BUFFER,w),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,48,0),e.enableVertexAttribArray(1),e.vertexAttribPointer(1,2,e.FLOAT,!1,48,8),e.enableVertexAttribArray(2),e.vertexAttribPointer(2,4,e.FLOAT,!1,48,16),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,48,32),e.bindVertexArray(null);let T=e.createVertexArray();return{blade:n,ground:u,sky:f,overlay:r,rock:a,flower:t,stripBuf:o,instBuf:p,bladeVao:R,groundBuf:b,groundVao:F,rockBuf:x,rockVao:A,flowerBuf:w,flowerVao:L,emptyVao:T,bladeKey:"",sceneKey:"",keys:new Float32Array(0),count:0,groundCount:0,events:[]}}var Ie={background:"#0000008C",flowerColor:"#00FF16",speed:47,wind:32,density:51,hover:70},yo={background:"#6D4991",grassColor:"#8A5789",tipColor:"#B8B0E8",flowerColor:"#FFC800",speed:50,wind:100,density:70,scale:200};function xo(e,n,u){let f={current:e},r={current:n},a={get current(){let c=Xe({...yo,...Ie,...u()||{}});return{background:c.background,grassColor:c.grassColor,tipColor:c.tipColor,flowerColor:c.flowerColor,speed:c.speed,wind:c.wind,density:c.density,scale:c.scale,advanced:c.advanced}}},t=r.current,m=f.current;if(!t||!m)return;let o=t.getContext("webgl2",{alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,powerPreference:"low-power"});if(!o){t.dataset.gl="off";return}t.dataset.gl="on";let p=null,R=()=>{try{p=bo(o)}catch(c){console.error(c),p=null}};R();let b=!1,F=c=>{c.preventDefault(),b=!0,p=null,t.dataset.gl="lost"},x=()=>{b=!1,R(),t.dataset.gl="on"};t.addEventListener("webglcontextlost",F),t.addEventListener("webglcontextrestored",x);let A=m.offsetWidth,w=m.offsetHeight,L=new ResizeObserver(()=>{A=m.offsetWidth,w=m.offsetHeight});L.observe(m);let T=!0,h=null;try{h=new IntersectionObserver(c=>{T=c.some(y=>y.isIntersecting)}),h.observe(t)}catch{h=null}let i={x:.5,y:.5,ex:.5,ey:.5,over:0,down:0,overE:0,downE:0},B=c=>{let y=t.getBoundingClientRect();i.x=(c.clientX-y.left)/(y.width||1),i.y=(c.clientY-y.top)/(y.height||1),i.over=1},l=()=>{i.over=0},v=c=>{B(c),i.down=1},d=()=>{i.down=0};window.addEventListener("pointermove",B),window.addEventListener("pointerenter",B),window.addEventListener("pointerleave",l),window.addEventListener("pointerdown",v),window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d);let S=typeof window!="undefined"&&window.matchMedia?window.matchMedia("(prefers-reduced-motion: reduce)"):null,V=0,k=null,z=0,D=0,G=c=>{var He;V=requestAnimationFrame(G);let y=k===null?0:Math.min((c-k)/1e3,1/20);k=c,D++;let s=p;if(!s||b)return;if(!T||document.hidden){k=null;return}let H=a.current,g={...U,...(He=H.advanced)!=null?He:{}},Q=Math.min(window.devicePixelRatio||1,1.5),me=Math.max(1,A*w);me*Q*Q>22e5&&(Q=Math.sqrt(22e5/me));let Y=Math.max(1,Math.round(A*Q)),K=Math.max(1,Math.round(w*Q));(t.width!==Y||t.height!==K)&&(t.width=Y,t.height=K);let $=Math.round(C(g.seed,7)),ne=C(g.moundHeight,4)/100,re=C(g.moundSize,100),de=C(g.lean,7),ae=Math.round(te(25e3*C(H.density,70)/70,2e3,4e4)),ve=`${ae}|${$}|${ne}|${re}|${de}`;if(ve!==s.bladeKey){let M=to(ae,$,ne,re,de);o.bindVertexArray(null),o.bindBuffer(o.ARRAY_BUFFER,s.instBuf),o.bufferData(o.ARRAY_BUFFER,M.data,o.STATIC_DRAW);let _=no($,ne,re);o.bindBuffer(o.ARRAY_BUFFER,s.groundBuf),o.bufferData(o.ARRAY_BUFFER,_,o.STATIC_DRAW),s.groundCount=_.length/3,s.keys=M.keys,s.count=ae,s.bladeKey=ve}let he=`${$}`;if(he!==s.sceneKey){let M=ro($),_=ao($);o.bindVertexArray(null),o.bindBuffer(o.ARRAY_BUFFER,s.rockBuf),o.bufferData(o.ARRAY_BUFFER,M.data,o.STATIC_DRAW),o.bindBuffer(o.ARRAY_BUFFER,s.flowerBuf),o.bufferData(o.ARRAY_BUFFER,_.data,o.STATIC_DRAW),s.events=[...M.ranges.map(O=>({...O,kind:0})),..._.ranges.map(O=>({...O,kind:1}))].sort((O,J)=>O.y-J.y),s.sceneKey=he}let Oe=!!(S&&S.matches),pe=C(H.speed,50)/50;Oe||(z+=y*pe);let be=Math.max(C(g.loopMs,6960),1e3)/1e3,ye=M=>(M%1+1)%1,Ne=ye(z/be),We=ye((z-.15*pe)/be);i.over&&i.overE<.02&&(i.ex=i.x,i.ey=i.y);let xe=1-Math.exp(-y*6);i.ex+=(i.x-i.ex)*xe,i.ey+=(i.y-i.ey)*xe,i.overE+=(i.over-i.overE)*(1-Math.exp(-y*2.5)),i.downE+=(i.down-i.downE)*(1-Math.exp(-y*4));let we=N(0,1,i.overE)*(C(g.hover,50)/50),Ae=N(0,1,i.downE),ge=P(H.background,"#000000"),Re=P(g.glowColor,U.glowColor),Se=C(g.glowAmount,40)/100,se=_e(ge,Re,Se),ue=C(g.haze,30)/100,Ye=P(H.grassColor,"#8A5789"),Ke=P(H.tipColor,"#B8B0E8"),Le=P(H.flowerColor,"#C77FC0"),qe=P(g.litColor,U.litColor),$e=P(g.hotColor,U.hotColor),Be=P(g.shadowColor,U.shadowColor),Ce=P(g.rootColor,U.rootColor),Fe=P(g.stemColor,U.stemColor),je=_e(Fe,Le,.5),ie=C(H.scale,100)/100,Te=C(H.wind,40)/40*(C(g.bendAmount,15)/100),Ve=1/(Math.max(C(g.gustSize,100),10)/100),Ee=q(C(g.swayMix,40)/100);o.viewport(0,0,Y,K),o.disable(o.DEPTH_TEST),o.disable(o.BLEND),o.useProgram(s.sky.prog),o.uniform3fv(s.sky.u.uBg,ge),o.uniform3fv(s.sky.u.uGlow,Re),o.uniform1f(s.sky.u.uGlowAmt,Se),o.bindVertexArray(s.emptyVao),o.drawArrays(o.TRIANGLES,0,3),o.enable(o.BLEND),o.blendFunc(o.ONE,o.ONE_MINUS_SRC_ALPHA),o.useProgram(s.ground.prog),o.uniform3fv(s.ground.u.uRoot,Ce),o.uniform3fv(s.ground.u.uShadow,Be),o.uniform3fv(s.ground.u.uHaze,se),o.uniform1f(s.ground.u.uHazeAmt,ue),o.bindVertexArray(s.groundVao),o.drawArrays(o.TRIANGLE_STRIP,0,s.groundCount);let E=s.blade.u;o.useProgram(s.blade.prog),o.uniform2f(E.uRes,Y,K),o.uniform1f(E.uT,Ne),o.uniform1f(E.uAmp,Te),o.uniform1f(E.uLen,ie*(C(g.bladeLength,100)/100)),o.uniform1f(E.uWidth,ie*(C(g.bladeWidth,100)/100)),o.uniform1f(E.uBlurPx,C(g.focusBlur,5)),o.uniform1f(E.uHazeAmt,ue),o.uniform4f(E.uMouse,i.ex,i.ey,we,Ae),o.uniform1f(E.uGust,Ve),o.uniform1f(E.uSway,Ee),o.uniform3fv(E.uRoot,Ce),o.uniform3fv(E.uShadow,Be),o.uniform3fv(E.uGrass,Ye),o.uniform3fv(E.uLit,qe),o.uniform3fv(E.uHot,$e),o.uniform3fv(E.uRim,Ke),o.uniform3fv(E.uHaze,se),o.uniform1f(E.uRimAmt,C(g.rimStrength,80)/100);let j=s.rock.u;o.useProgram(s.rock.prog),o.uniform3fv(j.uRockDark,P(g.rockDarkColor,U.rockDarkColor)),o.uniform3fv(j.uRock,P(g.rockColor,U.rockColor)),o.uniform3fv(j.uRockLit,P(g.rockLitColor,U.rockLitColor)),o.uniform3fv(j.uHaze,se),o.uniform1f(j.uHazeAmt,ue),o.uniform1f(j.uAspect,Y/K);let I=s.flower.u;o.useProgram(s.flower.prog),o.uniform2f(I.uRes,Y,K),o.uniform1f(I.uT,We),o.uniform1f(I.uAmp,Te*(C(g.stemSway,150)/100)),o.uniform1f(I.uHead,ie*(C(g.flowerSize,100)/100)),o.uniform4f(I.uMouse,i.ex,i.ey,we,Ae),o.uniform1f(I.uGust,Ve),o.uniform1f(I.uSway,Ee),o.uniform3fv(I.uStem,Fe),o.uniform3fv(I.uStemTip,je),o.uniform3fv(I.uFlower,Le);let Me=(M,_)=>{if(_<=M)return;o.useProgram(s.blade.prog),o.bindVertexArray(s.bladeVao),o.bindBuffer(o.ARRAY_BUFFER,s.instBuf);let O=M*W*4,J=W*4;o.vertexAttribPointer(1,4,o.FLOAT,!1,J,O),o.vertexAttribPointer(2,4,o.FLOAT,!1,J,O+16),o.vertexAttribPointer(3,4,o.FLOAT,!1,J,O+32),o.vertexAttribPointer(4,1,o.FLOAT,!1,J,O+48),o.drawArraysInstanced(o.TRIANGLE_STRIP,0,De,_-M)},Z=0;for(let M of s.events){let _=Qe(s.keys,s.count,M.y);Me(Z,_),Z=Math.max(Z,_),M.kind===0?(o.useProgram(s.rock.prog),o.bindVertexArray(s.rockVao)):(o.useProgram(s.flower.prog),o.bindVertexArray(s.flowerVao)),o.drawArrays(o.TRIANGLES,M.first,M.count)}Me(Z,s.count);let ke=C(g.grain,0)/100,Pe=C(g.vignette,15)/100;(ke>0||Pe>0)&&(o.useProgram(s.overlay.prog),o.uniform1f(s.overlay.u.uGrain,ke),o.uniform1f(s.overlay.u.uVig,Pe),o.uniform1f(s.overlay.u.uSeed,D*17%1e3),o.uniform2f(s.overlay.u.uRes,Y,K),o.bindVertexArray(s.emptyVao),o.drawArrays(o.TRIANGLES,0,3)),o.bindVertexArray(null)};return V=requestAnimationFrame(G),()=>{cancelAnimationFrame(V),L.disconnect(),h&&h.disconnect(),window.removeEventListener("pointermove",B),window.removeEventListener("pointerenter",B),window.removeEventListener("pointerleave",l),window.removeEventListener("pointerdown",v),window.removeEventListener("pointerup",d),window.removeEventListener("pointercancel",d),t.removeEventListener("webglcontextlost",F),t.removeEventListener("webglcontextrestored",x);let c=p;if(c&&!o.isContextLost()){for(let y of[c.blade,c.ground,c.sky,c.overlay,c.rock,c.flower])o.deleteProgram(y.prog);for(let y of[c.stripBuf,c.instBuf,c.groundBuf,c.rockBuf,c.flowerBuf])o.deleteBuffer(y);for(let y of[c.bladeVao,c.groundVao,c.rockVao,c.flowerVao,c.emptyVao])o.deleteVertexArray(y)}p=null}}window.OKAetherglint={mount:xo,preset:Ie};})();
