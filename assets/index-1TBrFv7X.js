(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`#version 300 es
out vec2 uv;
void main(){
  uv=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(uv,0.,1.);
}`,t=`#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
float hash(vec2 p){
  vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p){
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
    mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`,n=t+`
void main(){
  vec2 p=mat2(.921,-.39,.39,.921)*((uv-vec2(.045,.27))*vec2(3.75,2.4));
  float r=length(p);
  float grain=hash(gl_FragCoord.xy);
  float light=.19*exp(-6.*abs(r-1.))+.5*step(.998,grain);
  float cloud=noise(uv*3.)+.5*noise(uv*8.)+.25*noise(uv*23.);
  light+=.1*cloud*grain+.6*step(.9996,grain);
  if(r<1.){
    vec3 n=vec3(p,sqrt(1.-r*r));
    float sun=dot(n,vec3(-.77,.55,.32));
    vec2 q=vec2(atan(n.x,n.z),asin(n.y));
    float warp=noise(q*5.)+.42*noise(q*14.)+.15*noise(q*36.);
    float lat=q.y+.09*warp;
    float bands=noise(vec2(q.x*2.,lat*23.))+.45*noise(vec2(q.x*7.,lat*85.));
    light=(.25+.68*bands)*smoothstep(-.24,.88,sun);
    light+=pow(r,16.)*(.19+.54*max(sun,0.));
    light+=.04*grain;
  }
  // The near half of the ring crosses the illuminated disk.
  float ring=length(vec2(p.x,p.y*4.6));
  if((p.y<0.||r>1.)&&ring>1.17&&ring<1.89){
    float density=.2+.65*noise(vec2(ring*150.,1.))+.15*grain;
    if(ring>1.56&&ring<1.61) density*=.08;
    if(ring>1.73) density*=.48;
    if(ring<1.28) density*=.27;
    light=mix(light,density,.92)+.38*exp(-350.*abs(ring-1.54));
  }
  float moon=length((uv-vec2(-.77,.36))*vec2(1.5625,1.));
  if(moon<.061) light=.1+.78*smoothstep(.026,.061,moon)*grain;
  float dots=length(fract(gl_FragCoord.xy/3.)-.5);
  float ink=light*(.75+.36*step(dots,.42))+.12*(grain-.5);
  color=vec4(vec3(max(0.,ink)),1.);
}`;function r(t,n){let r=t.getContext(`webgl2`,{antialias:!1,depth:!1,powerPreference:`low-power`,failIfMajorPerformanceCaveat:!0});if(!r)return;let i=r.createProgram();for(let[t,a]of[[r.VERTEX_SHADER,e],[r.FRAGMENT_SHADER,n]]){let e=r.createShader(t);r.shaderSource(e,a),r.compileShader(e),r.attachShader(i,e),r.deleteShader(e)}if(r.linkProgram(i),!r.getProgramParameter(i,r.LINK_STATUS))return;r.useProgram(i);let a=r.getUniformLocation(i,`size`);return function(){a&&r.uniform2f(a,t.width,t.height),r.viewport(0,0,t.width,t.height),r.drawArrays(r.TRIANGLES,0,3)}}function i(e){let t=r(e,n);t&&new ResizeObserver(()=>{e.width=Math.min(e.clientWidth*1.5,1200),e.height=Math.round(e.width*480/750),t()}).observe(e)}var a=`/assets/atlas-CeGKWonM.png`;function o(e){let t=e.getContext(`2d`);if(!t)return;let n=new window.Image;n.onload=()=>{let{width:r,height:i}=e;t.drawImage(n,0,0);let a=t.getImageData(0,0,r,i),o=a.data,s=document.createElement(`canvas`);s.width=r,s.height=i;let c=s.getContext(`2d`);if(c){c.globalAlpha=.82;for(let e=0;e<i;e++)for(let t=0;t<r;t++){let n=(e*r+t)*4,i=o[n]>0;if(o[n]>=170&&o[n+4]!==o[n]&&o[n+r*4]!==o[n]){let n=c.createRadialGradient(t,e,0,t,e,45);n.addColorStop(0,`#c7ffbc`),n.addColorStop(.09,`#60ffb6ae`),n.addColorStop(.36,`#20d89a50`),n.addColorStop(1,`#02958800`),c.fillStyle=n,c.fillRect(t-45,e-45,90,90),c.fillStyle=`#c9ffec`;for(let n=0;n<100;n++){let r=n*2.4,i=Math.random()**2*39;c.fillRect(t+i*Math.sin(r),e+i*Math.cos(r),1.4,1)}}let a=i&&(!o[n+4]||!o[n+r*4]),s=t%4<2&&e%4<2?1:.12,l=(i?.37+.6*s:0)+Math.random()*.19+(a?1.5:0);o[n]=1+l*15,o[n+1]=8+l*96,o[n+2]=10+l*79}t.putImageData(a,0,0),t.globalCompositeOperation=`lighter`,t.drawImage(s,0,0)}},n.src=a}var s=t+`
uniform vec2 size;
float terrain(vec2 p){
  float h=0., weight=.55;
  for(int i=0;i<7;i++){
    h+=weight*abs(2.*noise(p)-1.);
    p=mat2(1.6,-1.25,1.25,1.6)*p+3.7;
    weight*=.51;
  }
  return h;
}
void main(){
  vec2 p=gl_FragCoord.xy/size.y*3.2;
  float h=terrain(p+noise(p*.8));
  vec3 n=normalize(vec3(dFdx(h)*size.y,dFdy(h)*size.y,7.));
  float sun=max(0.,dot(n,normalize(vec3(-.8,.8,.5))));
  float tile=hash(floor(p*34.));
  float strength=.035+.25*sun*(1.-.65*h)+.12*(1.-h)+tile*.025;
  color=vec4(vec3(1.,.6,.2)*strength+(hash(gl_FragCoord.xy)-.5)*.04,1.);
}`;function c(e){e.width=92,e.height=240;let t=e.getContext(`2d`);if(t){t.fillStyle=`#ffc466`;for(let e=0;e<240;e++){let n=70+Math.random()*22;for(let r=0;r<n;r++)t.globalAlpha=(r/n)**3*(.18+.78*Math.random()),t.fillRect(r,e,1,1)}}}function l(){let e=document.querySelector(`.switch`),t=document.querySelector(`.backdrop > canvas`),n=!1;function i(){let i=window.location.hash===`#survey`;if(document.body.dataset.display=i?`survey`:`terminal`,e.href=i?`#terminal`:`#survey`,e.textContent=i?`Switch to Terminal`:`Switch to Survey`,!i||n)return;n=!0,c(document.querySelector(`.scan`));let a=r(t,s);a&&new ResizeObserver(()=>{if(!t.clientWidth)return;let e=Math.min(1.4,1800/Math.max(t.clientWidth,t.clientHeight));t.width=Math.round(t.clientWidth*e),t.height=Math.round(t.clientHeight*e),a()}).observe(t)}window.addEventListener(`hashchange`,i),document.querySelector(`footer`).hidden=!1,i(),o(document.querySelector(`.atlas canvas`))}var u=3e3;function d(e){let t=521;function n(){return t=t*16807%2147483647,t/2147483647}let r=Array.from({length:5},(e,t)=>({x:446+550*t,y:[393,359,381,333,390][t],half:72-t*5})),i=[{...r.at(-1),x:r.at(-1).x-u},...r,{...r[0],x:r[0].x+u}],a=new Uint16Array(3001),o=e=>{let t=Array.from({length:Math.ceil(u/e)+2},n);return n=>{let r=Math.floor(n/e);return t[r]+(t[r+1]-t[r])*(n/e-r)}},s=o(71),c=o(19),l=o(5);for(let e=0;e<=u;e++){let t=i.findIndex(t=>e<=t.x+t.half),n=i[t],o=i[t-1],d=n.x-n.half-o.x-o.half,f=d>0?Math.min(1,(e-o.x-o.half)/d):0,p=o.y+(n.y-o.y)*f,m=Math.min(...r.map(t=>Math.abs(e-t.x)-t.half)),h=Math.min(1,e/80,(u-e)/80,Math.max(0,m/48));a[e]=Math.round(p-h*(s(e)*64+c(e)*19+l(e)*6-13))}let d=`M0 `+a[0],f=``,p=``,m=``;for(let e=0;e<u;e+=2){let t=a[e];d+=`L`+(e+2)+` `+a[e+2];let r=a[Math.max(0,e-10)]-t,i=Math.round(4+n()*8+Math.max(0,r)*1.3);f+=`M${e} ${t+1}v${i}`,p+=`M${e} ${t+i}v${Math.round(12+n()*23)}`;for(let r=0;r<4;r++)m+=`M${e} ${t+Math.round(n()**2*68)}h1`}let h=r.map(({x:e,y:t,half:n},r)=>`<g transform="translate(${e} ${t})">
 <path d="M-${n} 0H${n}" stroke-width="3"/>
 <path d="M-${n} 7H${n}" stroke-width="5" stroke-dasharray="2 5"/>
 <path d="M-${n} -10v15M${n} -10v15" stroke-width="2"/>
 <path d="M-10 0h20M0 -5v10" stroke-width="2"/>
 <path class="beacons" d="M-${n} -14v4M${n} -14v4" stroke-width="5"/>
 <text y="29" font-size="14" text-anchor="middle" stroke="none" fill="currentColor">LZ – 0${r+1}</text></g>`).join(``);e.querySelector(`#ground`).innerHTML=`<g id="landscape"><path d="${d}V480H0Z" fill="#020606" stroke="none"/>
    <path d="${f}" opacity=".31" stroke-width="2"/>
    <path d="${p}" opacity=".12" stroke-width="2"/>
    <path d="${m}" opacity=".42"/>
    <path d="${d}" opacity=".8"/>${h}</g><use href="#landscape" x="-3000"/><use href="#landscape" x="${u}"/>`;let g=Array.from({length:370},()=>{let e=Math.floor(n()*1200),t=Math.floor(n()*480);return n()<.04?`M${e-2} ${t}h4m-2 -2v4`:`M${e} ${t}h1`});return e.querySelector(`#stars`).innerHTML=`<g id="star-row"><path id="star-tile" d="${g.join(``)}"/><use href="#star-tile" x="1200"/></g><use href="#star-row" y="-480"/>`,{pads:r,ground:a}}var f=document.querySelector(`time`),p=new Intl.DateTimeFormat(`en-GB`,{timeZone:`Europe/Belgrade`,timeStyle:`medium`});function m(){f.textContent=p.format(new Date)}m(),setInterval(m,1e3);var h=document.querySelector(`.flight`),g=h.querySelector(`.scope`),_=g.querySelector(`canvas`),v=h.querySelector(`#lander`),ee=h.querySelector(`#telemetry`),y=h.querySelector(`[role=status]`),b=h.querySelector(`.start`),x=h.querySelector(`.steer`),S=new Set,C=new Map,w=new Map;function T(){S.clear(),C.clear(),w.clear()}var E=g.querySelector(`#stars`),te=g.querySelector(`#impact`),D=g.querySelector(`#fragments`),ne=g.querySelector(`#ground`),re=g.querySelector(`#progress`),ie=g.querySelector(`#fuel`),ae=g.querySelector(`#altitude`),oe=g.querySelector(`#target`),O=d(g),k=h.querySelector(`#pitch`),se=h.querySelector(`#leg`),A=h.querySelector(`#points`),ce=g.querySelector(`#prediction`),j=g.querySelector(`#shadow`),M=11,N=0,P=0,F,I,L,R=!1,z,B,V,H,U,W,G=(e,t,n)=>Math.min(n,Math.max(t,e));function K(e=z){let t=1/0;for(let n=-19;n<=19;n++)t=Math.min(t,O.ground[(Math.round(e)+n+u)%u]);return t}function le(e,t){let n=0;for(let t=0;t<3;t++){let t=Math.max(0,e-B-18),r=(Math.sqrt(H*H+22*t)-H)/M;n=V*r,e=K((z+n%u+u)%u)}ce.setAttribute(`transform`,`translate(${175+n} ${e+t})`)}function q(e=K()){ae.textContent=`ALT `+Math.round(e-B-18)+` M`;let t=Math.max(0,112-B);k.textContent=`Tilt `+Math.round(U)+`°`,j.setAttribute(`cy`,e+t),j.setAttribute(`cx`,175),j.setAttribute(`opacity`,G(1-(e-B-18)/155,0,.85)),R&&le(e,t),_.style.transform=`translateX(${-10+10*Math.cos(2*Math.PI*z/u)}%)`,E.setAttribute(`transform`,`translate(${-z*.4} ${t*.4%480})`),ne.setAttribute(`transform`,`translate(${175-z} ${t})`),re.setAttribute(`transform`,`translate(`+(370+z/u*204)+` 0)`),v.setAttribute(`transform`,`translate(175 `+(B+t)+`) rotate(`+U+`)`);let n=Math.round((O.pads[P].x-z+1.5*u)%u-u/2);oe.textContent=`LZ 0`+(P+1)+` / `+Math.abs(n)+` M `+(n<0?`←`:`→`),ie.textContent=`FUEL `+Math.ceil(W)+`%`,ee.textContent=`V `+Math.abs(H).toFixed(1)+(H<0?`↑`:`↓`)+`  H `+Math.abs(V).toFixed(1)+(V<0?`←`:`→`)}function J(){g.classList.remove(`crashed`),D.replaceChildren(),se.textContent=String(P+1).padStart(2,`0`),A.textContent=`Score `+String(N).padStart(4,`0`),z=O.pads[P].x-175-P*42,B=120,V=0,H=U=0,W=100,F=!1,q()}function Y(e,t=!1){cancelAnimationFrame(I),R=!1,F=t,T(),v.classList.remove(`firing`),x.hidden=!0,g.disabled=!1,b.textContent=t?P===4?`▷ Replay`:`▷ Next`:`▷ Retry`,y.textContent=e}function X(e){if(te.setAttribute(`transform`,`translate(175 ${B+18})`),g.classList.add(`crashed`),Y(`Crash · `+e),window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let t=G(Math.hypot(V,H),28,90);for(let e=0;e<18;e++){let n=document.createElementNS(`http://www.w3.org/2000/svg`,`path`);n.setAttribute(`d`,e%3?`M0 0h3`:`M0 0l5 -2 2 4`),D.append(n);let r=(Math.random()-.5)*t*2+V*.3,i=t*(.18+Math.random()*.8),a=Array.from({length:17},(e,t)=>{let n=t/16;return{transform:`translate(${r*n}px,${-4*i*n*(1-n)}px) rotate(${n*540}deg)`,opacity:1-n*n}});n.animate(a,{duration:360+i*8,fill:`forwards`})}}function Z(e){if(!R)return;let t=G((e-L)/1e3,0,.08);L=e;let n=t=>S.has(t)||[...C.values()].includes(t)||w.get(t)>e,r=n(`ArrowUp`)?Math.min(t,W/11):0,i=r>0,a=Number(n(`ArrowRight`))-Number(n(`ArrowLeft`));U=(U+a*105*t+540)%360-180;let o=U*Math.PI/180;W=Math.max(0,W-11*r),i&&W===0&&(y.textContent=`Fuel empty · Coasting`),V+=42*Math.sin(o)*r,H+=M*t-42*Math.cos(o)*r,z=(z+V*t+u)%u,B+=H*t;let s=K(),c=B+18>=s;if(c&&(B=s-18),v.classList.toggle(`firing`,i),q(s),c){let e=O.pads[P];if(Math.abs(z-e.x)>e.half-19)return X(`Missed LZ 0`+(P+1));if(H>28)return X(`Descent too fast`);if(Math.abs(V)>30)return X(`Too much drift`);if(Math.abs(U)>12)return X(`Excess tilt`);let t=1-Math.abs(z-e.x)/(e.half-19),n=Math.round(100*t+W+50*(1-H/28)+50*(1-Math.abs(V)/30));return N+=n,A.textContent=`Score `+String(N).padStart(4,`0`),U=V=H=0,q(),Y((P===4?`Basin complete`:`Touchdown`)+` · +`+n,!0)}I=requestAnimationFrame(Z)}function Q(){R||(F&&(P=(P+1)%O.pads.length,P===0&&(N=0)),J(),g.disabled=!0,h.classList.remove(`idle`),R=!0,b.textContent=`End`,b.focus({preventScroll:!0}),x.hidden=!1,y.textContent=`V ≤ 28 · H ≤ 30 · Tilt ≤ 12°`,L=window.performance.now(),I=requestAnimationFrame(Z))}g.addEventListener(`click`,Q),b.addEventListener(`click`,()=>R?Y(`Flight ended`):Q());var $=new Map([[`ArrowLeft`,`ArrowLeft`],[`ArrowUp`,`ArrowUp`],[`ArrowRight`,`ArrowRight`],[`KeyZ`,`ArrowLeft`],[`KeyX`,`ArrowRight`],[`ShiftLeft`,`ArrowUp`],[`ShiftRight`,`ArrowUp`],[`KeyA`,`ArrowLeft`],[`KeyW`,`ArrowUp`],[`KeyD`,`ArrowRight`]]);window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey||(e.key===`Enter`&&!e.repeat&&e.target===document.body&&h.clientWidth&&(e.preventDefault(),Q()),!R))return;if(e.key===`Escape`)return Y(`Flight ended`);let t=$.get(e.code)||$.get(e.key);t&&(e.preventDefault(),S.add(t))}),window.addEventListener(`keyup`,e=>S.delete($.get(e.code)||$.get(e.key))),window.addEventListener(`blur`,T),document.addEventListener(`visibilitychange`,()=>{document.hidden&&R&&Y(`Flight ended`)});for(let e of x.children){let t=e.dataset.key,n=()=>w.set(t,window.performance.now()+(t===`ArrowUp`?140:75));e.addEventListener(`pointerdown`,r=>{e.setPointerCapture(r.pointerId),C.set(r.pointerId,t),n()}),e.addEventListener(`lostpointercapture`,e=>C.delete(e.pointerId)),e.addEventListener(`click`,e=>{e.detail===0&&n()})}h.hidden=!1,h.classList.add(`idle`),y.textContent=`← → Rotate · ↑ Thrust`,J(),_.clientWidth&&i(_),l();