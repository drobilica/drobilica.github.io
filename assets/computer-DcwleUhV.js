import{n as e,t}from"./index-DZAN8d3W.js";var n=e=>`${e}<g transform="scale(-1 1)">${e}</g>`,r=`<path fill="currentColor" stroke="none" d="M14.8 16.6H23.2L22 18H16Z"/>`,i=(e,t,i)=>n(`<g class="gear">
    <path d="${e}"/>
    <path class="fine" d="${t}"/>
    <path stroke-width="1.9" d="${i}"/>
    ${r}
  </g>`),a=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);a.setAttribute(`width`,`0`),a.setAttribute(`height`,`0`),a.style.position=`absolute`,a.innerHTML=`<defs>
  <radialGradient id="bloom">
    <stop stop-color="var(--ink)"/>
    <stop offset=".44" stop-color="var(--ink)" stop-opacity=".36"/>
    <stop offset="1" stop-color="var(--ink)" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="plume" x2="0" y2="1">
    <stop stop-color="var(--ink)"/>
    <stop offset=".38" stop-color="var(--ink)" stop-opacity=".58"/>
    <stop offset="1" stop-color="var(--ink)" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="glare" cx=".88" cy=".27" r=".57">
    <stop stop-color="var(--ink)" stop-opacity=".84"/>
    <stop offset=".2" stop-color="var(--ink)" stop-opacity=".46"/>
    <stop offset="1" stop-color="var(--ink)" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="beacon-glass">
    <stop stop-color="var(--ink)" stop-opacity=".26"/>
    <stop offset=".36" stop-color="var(--ink)" stop-opacity="0"/>
    <stop offset=".78" stop-color="var(--ink)" stop-opacity=".04"/>
    <stop offset="1" stop-color="var(--ink)" stop-opacity=".32"/>
  </linearGradient>
  <linearGradient id="beam">
    <stop stop-color="var(--ink)" stop-opacity=".68"/>
    <stop offset="1" stop-color="var(--ink)" stop-opacity="0"/>
  </linearGradient>
</defs>`,document.body.append(a);function o(e){return`<path fill="url(#glare)" d="${e}"/>`}var s=`<g class="burn" stroke="none">
  <ellipse cy="14" rx="10" ry="12" fill="url(#bloom)" opacity=".48"/>
  <g class="jet" fill="url(#plume)">
    <path d="M-5.4 11L-7 24H7L5.4 11Z" opacity=".24"/>
    <path d="M-5 11L0 26L5 11Z"/>
    <path d="M-3.4 11L0 21L3.4 11Z"/>
  </g>
  <g fill="url(#bloom)">
    <ellipse class="surge" cy="15" rx="2.6" ry="4"/>
    <ellipse cy="11.4" rx="9" ry="2.6"/>
  </g>
</g>`;function c(e,t,n){return`<g transform="scale(${e} 1)">
    ${s}
    <path fill="var(--night)" stroke-linejoin="miter" d="${t}"/>
    <path class="fine" d="${n}"/>
  </g>`}var l=c(1,`M-3 6L-6 10V11H6V10L3 6Z`,`M-6 10H6M-1.6 6L-3 10M1.6 6L3 10`),u=c(.76,`M-4 4L-2.5 6.4L-5 8.5L-6 11H6L5 8.5L2.5 6.4L4 4Z`,`M-2.5 6.4H2.5M-5 8.5H5M-5.6 10H5.6`),d=c(1.28,`M-4 4V6.8L-6 8.2V11H6V8.2L4 6.8V4Z`,`M-4 6.8H4M-6 8.2H6M-4 8.2V11M4 8.2V11M-2 9.6H2`),f=c(.65,`M-5 3V6L-3.8 7.5L-6 11H6L3.8 7.5L5 6V3Z`,`M-5 6H5M-3.8 7.5H3.8M-5.4 10H5.4`),p=`
  <path class="fine" d="M-7 -15.5V-21"/>
  <path d="M-8 -21H-6M7 -14.7L10 -16V-20"/>
  <g transform="translate(10 -20)">
    <g class="dish" stroke-width=".48">
      <circle class="back-feed" r=".46" fill="currentColor" stroke="none"/>
      <path class="supports" stroke-width=".35" fill="none"/>
      <path class="shell"/>
      <path class="rim" fill="var(--night)"/>
      <path class="face" stroke="none" fill="currentColor" opacity=".16"/>
      <path class="ribs" fill="none" stroke-width=".29" opacity=".7"/>
      <path class="struts" stroke-width=".35" fill="none"/>
      <circle class="feed" r=".46" fill="currentColor" stroke="none"/>
    </g>
    <circle class="hub" r=".66" stroke-width=".46"/>
  </g>`,m;function h(){let e=Math.PI/5,t=4.35;return Array.from({length:240},(n,r)=>{let i=r/240*Math.PI*2,a=Math.sin(i)*Math.cos(e),o=Math.sin(e),s=Math.cos(i)*Math.cos(e),c=Math.hypot(a,o),l=-2.35*c,u=-6.35*c,d=Array.from({length:16},(e,n)=>{let r=n/16*Math.PI*2;return`${(t*Math.cos(r)).toFixed(2)} ${(l+t*Math.abs(s)*Math.sin(r)).toFixed(2)}`});return{rotation:`rotate(${Math.atan2(a,o)*180/Math.PI})`,shell:`M${d[8]}Q0 ${-l} ${d[0]}`,rim:`M${d.join(`L`)}Z`,arms:`M${d[1]}L0 ${u}L${d[7]}M0 ${u}L${d[4]}`,ribs:[2,6,10,14].map(e=>`M0 0Q${t*Math.cos(e*Math.PI/8)*.55} 0 ${d[e]}`).join(``),tip:String(u),front:s>=0}})}function g(e){let t=e.querySelector(`.back-feed`),n=e.querySelector(`.shell`),r=e.parentElement.querySelector(`.hub`),i=e.querySelector(`.ribs`),a=e.querySelector(`.face`),o=e.querySelector(`.rim`),s=e.querySelector(`.supports`),c=e.querySelector(`.struts`),l=e.querySelector(`.feed`),u=m??=h();function d(d){let f=u[d];e.setAttribute(`transform`,f.rotation),n.setAttribute(`d`,f.shell),o.setAttribute(`d`,f.rim),a.setAttribute(`d`,f.front?f.rim:``),i.setAttribute(`d`,f.front?``:f.ribs),r.setAttribute(`visibility`,f.front?`hidden`:`visible`),s.setAttribute(`d`,f.front?``:f.arms),c.setAttribute(`d`,f.front?f.arms:``),l.setAttribute(`cy`,f.tip),l.setAttribute(`visibility`,f.front?`visible`:`hidden`),t.setAttribute(`cy`,f.tip),t.setAttribute(`visibility`,f.front?`hidden`:`visible`)}let f=matchMedia(`(prefers-reduced-motion: no-preference)`),p=0,g=-1,_=!1;function v(e){let t=Math.floor(e/25)%u.length;t!==g&&d(t),g=t,p=requestAnimationFrame(v)}function y(){cancelAnimationFrame(p),_&&f.matches?p=requestAnimationFrame(v):(g=-1,d(36))}f.addEventListener(`change`,y);let b=new IntersectionObserver(([t])=>{e.isConnected&&(_=t.isIntersecting,y())});return b.observe(e),d(36),()=>{b.disconnect(),cancelAnimationFrame(p),f.removeEventListener(`change`,y)}}var _=`<g class="beacon" transform="translate(-13 -19.5)">
  <path d="M0 11.5V2.4M-2.7 2.4H2.7"/>
  <g stroke="none" fill="currentColor">
    <g class="beam" fill="url(#beam)">
      <path d="M1 -.95L17 -4V4L1 .95Z"/>
      <path d="M1 -.52L14 -1.6V1.6L1 .52Z"/>
    </g>
    <path fill="var(--night)" d="M-2.6 2V-1Q-2.6 -2.6 0 -2.6T2.6 -1V2Z"/>
    <path d="M-.48 1.9V.61H.48V1.9Z" opacity=".42"/>
    <path d="M-.59 .66H.59V.96H-.59Z"/>
    <g class="reflector">
      <circle r="1.68" fill="url(#bloom)"/>
      <path d="M-1.6 -.5A1.68 1.68 0 0 1 1.6 -.5Q0 -2.07 -1.6 -.5Z" opacity=".75"/>
    </g>
    <g class="bulb">
      <circle cy="-.16" r="2.45" fill="url(#bloom)" opacity=".58"/>
      <path d="M-.38 .65C-.38 .3 -.82 .25 -.82 -.35A.82 .82 0 1 1 .82 -.35C.82 .25 .38 .3 .38 .65Z" opacity=".32"/>
      <path stroke="currentColor" stroke-width=".18" fill="none" d="M-.21 .55V-.43H.21V.55"/>
      <rect x="-.42" y="-.64" width=".84" height=".38" rx=".18"/>
    </g>
    <g class="housing" transform="scale(0 1)">
      <path fill="var(--night)" d="M.45 -1.65Q-3.85 0 .45 1.65L-.7 .82V-.82Z"/>
      <path opacity=".65" d="M.45 -1.65Q-3.85 0 .45 1.65Q-2.68 0 .45 -1.65Z"/>
    </g>
    <g class="rear">
      <circle r="1.64" fill="var(--night)"/>
      <path d="M-1.61 -.28A1.64 1.64 0 0 1 1.61 -.28Q0 -2.16 -1.61 -.28Z" opacity=".66"/>
      <circle r="1.5" opacity=".14"/>
    </g>
    <ellipse class="flash" rx="10" ry="8" fill="url(#bloom)"/>
    <path opacity=".7" d="M-2 -.95Q-2 -1.8 -.7 -1.9Q-1.65 -1.5 -1.65 -.9V.8H-2Z"/>
  </g>
  <path stroke-width=".35" fill="url(#beacon-glass)" d="M-2.6 2V-1Q-2.6 -2.6 0 -2.6T2.6 -1V2Z"/>
</g>`;function v(e){let t=Array.from({length:65},(e,t)=>{let n=t/64*2*Math.PI;return{side:Math.sin(n),depth:Math.cos(n)}}),n=matchMedia(`(prefers-reduced-motion: no-preference)`),r=[];function i(t,n){r.push(e.querySelector(t).animate(n,{duration:1350,iterations:1/0}))}for(let e of[1,-1])i(e===1?`.reflector`:`.rear`,t.map(({side:t,depth:n})=>({transform:`translate(${.46*t*e}px, ${.1*n*e}px) scaleX(${Math.abs(n)})`,opacity:+(n*e>0)})));i(`.bulb`,t.map(({depth:e})=>({opacity:Math.min(1,Math.max(.12,1+e*2))}))),i(`.housing`,t.map(({side:e})=>({transform:`scaleX(${e})`}))),i(`.beam`,t.map(({side:e,depth:t},n)=>{let r=t*.21;return{transform:`rotate(${Math.atan2(r,e)-(n>48?2*Math.PI:0)}rad) scaleX(${Math.hypot(e,r)})`,opacity:.66+.32*t}})),i(`.flash`,t.map(({side:e,depth:t})=>({transform:`translateX(${.46*e}px)`,opacity:.08+.78*Math.max(0,t)**12})));function a(){for(let e of r)n.matches?e.play():e.cancel()}return n.addEventListener(`change`,a),a(),()=>{for(let e of r)e.cancel();n.removeEventListener(`change`,a)}}function y(e){let t=e.querySelector(`.dish`),n=e.querySelector(`.beacon`),r=t&&g(t),i=n&&v(n);return()=>{r?.(),i?.()}}var b=[{name:`Kestrel`,detail:`Ribbed cone`,art:`
      <g class="engines">${l}</g>
      ${i(`M11 1L19 17`,`M6 5L16.5 12M13 5L16.5 12`,`M12 3L15 9`)}
      <g class="window">${o(`M-12 0V-8L-6 -17H5L11 -10V0`)}
      ${p}
      </g><g class="seat"></g>
      <path d="M-14 -1H14V4L10 6H-10L-14 4Z"/>
      ${n(`<path class="fine" d="M5 -1V6M10 -1V6M11 1H14M7 1H8.5"/>`)}
      <path class="fine" d="M-3 6V1H3V6M-1.5 3H1.5"/>`},{name:`Pip`,detail:`Narrow bell`,art:`
      <g class="engines">${u}</g>
      ${i(`M10 2L15 8L19 17`,`M6 5L15 8M12 3L17 12.5`,`M15 8L17 12.5`)}
      <g class="window">${o(`M-10 -1V-8A10 10 0 0 1 10 -8V-1`)}
      ${n(`<path d="M10 -6H12L14 -3V0H10Z"/><path class="fine" d="M10 -3H14"/>`)}
      </g><g class="seat"></g>
      <path d="M-14 -1H14V2L10 5H-10L-14 2Z"/>
      <path class="fine" d="M-14 1H14M-9 1L-7 5M9 1L7 5M-4 3H4"/>`},{name:`Badger`,detail:`Wide skirt`,art:`
      <g class="engines">${d}</g>
      ${i(`M12 1L19 10V17`,`M8 5L19 12M17 17L19 14L21 17`,`M19 10V14`)}
      <g class="window">${o(`M-9 0V-13L-6 -17H6L9 -13V0`)}
      ${_}
      ${n(`<path d="M9 -8H14L16 -6V4H9Z"/>
        <path class="fine" d="M9 -5H16M11 -3H14V2H11ZM12 -1H13"/>`)}
      </g><g class="seat"></g>
      <path d="M-9 -1H9V5H-9Z"/>
      <path class="fine" d="M-4 -1V5M4 -1V5M-2 1H2M-2 3H2"/>`},{name:`Manta`,detail:`Twin flared nozzles`,art:`
      <g class="engines">${n(`<g transform="translate(8 0)">${f}</g>`)}</g>
      ${i(`M13 1L19 17`,`M16 4L18 14M9 4L17 12`,`M14.5 5L16 9`)}
      <g class="window">${o(`M-12 0L-7 -14L-4 -17H4L7 -14L12 0Z`)}
      ${n(`<path d="M11 -3L15 -3L17 1V4H11Z"/><path class="fine" d="M12 -1H16"/>`)}
      </g><g class="seat"></g>
      <path d="M-12 -1H12V4H-12Z"/>
      ${n(`<path class="fine" d="M4 -1V4M6 1H10M6 2.5H10"/>`)}`}];function x(e,t){return`<g transform="translate(${e} ${18-t})">
    <circle r="${t}" stroke-width="1.35"/>
    <g class="rim-spin">
      <circle r="${t-1.1}" fill="none" stroke-width=".7" stroke-dasharray="1 1"/>
      <circle r="${t*.57}" stroke-width=".65"/>
      <path class="fine" d="M0 -${t*.55}V${t*.55}M-${t*.5} -${t*.28}L${t*.5} ${t*.28}M-${t*.5} ${t*.28}L${t*.5} -${t*.28}"/>
    </g>
    <circle r="1.18" fill="currentColor" stroke="none"/>
  </g>`}function S(e,t,n,r,i=``){return`<g class="seat"></g>
    <path d="${e}"/>
    <path class="fine" d="${t}"/>
    ${i}
    ${n.map(e=>x(e,r)).join(``)}`}var C=[{name:`Scout`,detail:`Open survey buggy`,art:S(`M-20 0H7L12 -4H17L21 1V5H14L9 8H-10L-15 5H-20ZM-14 11L-6 5H6L14 11`,`M-18 3H17M-4 0V5H4V0M10 0H15M-15 6L-14 11M15 6L14 11`,[-14,14],7,`<path d="M-18 -1V-8H-7V-1ZM-14 -8V-1M-10 -8V-1"/><path d="M-16 -7V-17M-17 -17H-15" stroke-width=".75"/><path d="M17 1H20V4H17Z" fill="currentColor" stroke="none"/>`)}];function w(e){return`<g transform="translate(${e} 3)">
    <g class="rim-spin" fill="none">
      <circle r="5" stroke-width=".46" stroke-linecap="butt" stroke-dasharray=".64 .23"/>
      <circle r="4.51" stroke-width=".63" opacity=".36"/>
      <circle r="4.12" stroke-width=".12" stroke-dasharray=".21 .32"/>
      <circle r="3.83" stroke-width=".33"/>
      <path d="M-3.53 -1.45L.25 -.8L3.53 1.45L-.25 .8ZM1.45 -3.53L.85 .25L-1.45 3.53L-.85 -.25Z" stroke-width=".13" opacity=".72"/>
      <path d="M-3.72 0A3.72 3.72 0 0 1 -3.06 -2.1M3.72 0A3.72 3.72 0 0 1 3.06 2.1" stroke-width=".36"/>
      <path d="M-3.8 0L.5 -.85L3.8 0L-.5 .85ZM0 -3.8L.85 .5L0 3.8L-.85 -.5Z" stroke-width=".14"/>
      <path d="M-2.7 -2.7L.8 -.1L2.7 2.7L-.8 .1ZM2.7 -2.7L.1 .8L-2.7 2.7L-.1 -.8Z" stroke-width=".17"/>
      <circle r="1.83" stroke-width=".45" stroke-dasharray=".72 .23"/>
      <circle r="1.34" stroke-width=".22"/>
    </g>
    <circle r=".85" stroke-width=".4"/><circle r=".3" stroke="none" fill="currentColor"/>
  </g>`}function T(e){let t=4-6.25*Math.cos(e)-1.4*Math.sin(e),n=4.4-6.25*Math.sin(e)+1.4*Math.cos(e);return`translate(-5 -3.4) rotate(${Math.atan2(-t,n)*180/Math.PI}) scale(1 ${Math.hypot(t,n)/6})`}function E(t){return`M4.65 -6.85C9.5 -9.4 9.7 ${-3.25-t} ${8.75-e*t} ${1.6-t}`}function D(n){let r=n.querySelector(`.swingarm`);if(!r)return;let i=n.querySelector(`.rear-coil`),a=n.querySelector(`.slider`),o=n.querySelector(`.brake-hose`),s=0,c=0;return(n,l)=>{if(Math.abs(l-s)>.001){let e=t(l);r.setAttribute(`transform`,`rotate(${e*180/Math.PI} -1 1)`),i.setAttribute(`transform`,T(e)),s=l}Math.abs(n-c)>.001&&(a.setAttribute(`transform`,`translate(${-n*e} ${-n})`),o.setAttribute(`d`,E(n)),c=n)}}var O={lander:b,rover:C,bike:[{name:`Apex`,detail:`Lunar supermoto`,art:`<g class="apex" stroke-width=".45" stroke-linecap="round" stroke-linejoin="round">
      <g class="swingarm">${w(-10)}
      <!-- Chain, box-section swingarm and two pivot bearings -->
      <path d="M-10 1.25L-1 .05A1 1 0 0 1 -1 1.95L-10 4.75" fill="none" stroke="var(--night)" stroke-width=".54"/>
      <path d="M-10 1.25L-1 .05A1 1 0 0 1 -1 1.95L-10 4.75" fill="none" stroke-width=".28" stroke-linecap="butt" stroke-dasharray=".38 .12"/>
      <path d="M-10.55 2.6L-2 -.24L-.1 1.9L-9.95 3.62Z" stroke-width=".4"/>
      <path d="M-8 2.38L-2.4 .65L-2.85 1.62L-8 2.78Z" stroke-width=".18" fill="currentColor" opacity=".7"/>
      <circle cx="-10" cy="3" r=".57" stroke-width=".27"/>
      <circle cx="-7.25" cy="2.4" r=".45" stroke-width=".23"/></g>
      <g class="rear-coil" transform="${T(0)}">
        <path d="M0 .24V5.8" stroke="var(--night)" stroke-width="1.96"/>
        <path d="M0 .24V5.8" stroke-width=".56"/>
        <path d="M-.66 .4H.66V3.9H-.66Z" stroke-width=".23"/>
        <path d="M-.85 .95H.85L-.85 1.65L.85 1.37L-.85 2.32L.85 2.04L-.85 2.99L.85 2.71L-.85 3.66L.85 3.38L-.85 4.33L.85 4.05L-.85 5H.85" stroke-width=".26" fill="none"/>
        <path d="M-.9 .65H.9M-.9 5.23H.9" stroke-width=".32"/>
        <circle cy="6" r=".36" stroke-width=".23"/>
      </g>
      <!-- Telescopic lower legs and axle-mounted caliper and fender -->
      <g class="slider">${w(10)}
        <path d="M7.35 -4.13L10 3" stroke="var(--night)" stroke-width="1.6"/>
        <path d="M6.95 -4L9.62 3.13M7.67 -4.28L10.34 2.86" stroke-width=".43"/>
        <path d="M8 .05L9.15 -.38L10.63 2.95L9.42 3.42Z" stroke-width=".24"/>
        <path d="M8.44 .48L9.21 .2M8.64 1L9.41 .72M8.84 1.52L9.61 1.24" stroke-width=".2"/>
        <path d="M7.7 1.54L8.76 .95L9.45 2.05L8.11 2.78Z" stroke-width=".3"/>
        <circle cx="10" cy="3" r=".54" stroke-width=".25"/>
        <path d="M6.7 -2.42Q10 -4.43 14.85 -1.6L11.8 -2.25Q9.2 -2.82 7.25 -1.97Z" stroke-width=".27"/>
      </g>
      <path d="M5.45 -6.54L7.52 -1.09L8.99 -1.63L6.95 -7.03Z" stroke-width=".32"/>
      <path d="M6.15 -6.33L7.89 -1.64M7.24 -1.66L8.83 -2.23M7.02 -2.26L8.61 -2.83" stroke-width=".29"/>
      <path class="brake-hose" d="${E(0)}" fill="none" stroke-width=".2"/>
      <path d="M6.25 -6.8L8.9 -6.2L8.4 -4.35L7.2 -4.15Z"/>
      <path d="M7.47 -5.87L8.43 -5.65M7.64 -5.34L8.29 -5.19" stroke-width=".33"/>
      <!-- Swept seat, battery casing, motor and bash plate -->
      <path d="M-13 -5.9L-8 -5.12L-3 -3.4H.6L3.3 -5.9L6 -5.35L5.3 -.9L3 3.4H-2.25L-4.4 -2.25L-11 -4.87Z"/>
      <path fill="currentColor" stroke="none" d="M-12.8 -5.7L-7.8 -4.87L-3 -3.35L1 -3.2L-.35 -2.45L-5 -2.95ZM1.25 -3.1L3.6 -5.55L5.85 -5.1L3.65 -2Z"/>
      <path d="M-4.3 -2.4L-1.9 .45L1 -2.8L4.2 -1.8L2.45 2.35H-1M-2 3.25H3L4 2.2M-9 -4.4L-7.6 -3.45L-5 -2.25"/>
      <path d="M1.1 -1.8L3 -1.15M.75 -1.1L2.65 -.45M.65 -.4L2.3 .25M.6 .35L2 .85" stroke-width=".24"/>
      <path d="M-5 -2.45L-3 .84L-1.2 -1.25ZM1.9 1.37L3.23 .9L2.44 2.02Z" stroke-width=".23"/>
      <path d="M-2.8 3.4L-1.7 4H2.73L4 2.67M-.6 3.7H1.7" stroke-width=".29"/>
      <circle cx="-1.2" cy="1" r="1.82" stroke-width=".32"/><circle cx="-1.2" cy="1" r="1.48" stroke-width=".18" stroke-dasharray=".4 .76"/>
      <circle cx="-1.2" cy="1" r="1.12" stroke-width=".27"/>
      <path d="M-1.83 .58L-.57 1.42M-1.83 1.42L-.57 .58M-8.75 -4.72L-5 -3.7" stroke-width=".25"/>
      <path d="M-2.5 2.7H.4M4.4 -6.8H6.3" stroke-width=".7"/>

    </g><g class="seat"></g>`},{name:`Orbit`,monowheel:!0,detail:`Self-balancing monowheel`,art:`<g class="seat"></g>
 <g class="rim-spin"><circle r="18" fill="none" stroke-width="2"/><circle r="16.5" fill="none" stroke-width=".75" stroke-dasharray="2 1"/></g>
 <path d="M-14 1H6L11 -5L15 0L10 9H-9ZM-8 9L-3 14H4L9 9Z"/>
 <path class="fine" d="M-10 4H10M-6 6H6M-3 10V13M3 10V13M-6 0L-11 -6V-10M9 0V-7H5"/>`}]};function k(e,{kind:t,index:n}){let r=O[t][n];if(!r)return;let i=document.createElementNS(`http://www.w3.org/2000/svg`,`g`);i.innerHTML=r.art;let a=new Map;function o(t,...n){let r=e.querySelector(t);a.set(r,[...r.children]),r.replaceChildren(...n)}if(t===`lander`){let[t,n]=i.querySelectorAll(`.gear`);o(`#left-arm`,n.parentElement),o(`#right-arm`,t),o(`.engine-mount`,i.querySelector(`.engines`)),o(`#dome`,i.querySelector(`.window`),...e.querySelector(`#dome`).querySelectorAll(`:scope > g`)),i.querySelector(`.seat`).remove()}else e.dataset.drive=t;o(`.deck`,i);let s=e.querySelector(`.cabin-seat`),c=e.querySelector(`.deck`);i.querySelector(`.apex`)&&c.after(s);let l=D(i),u=i.querySelectorAll(`.rim-spin`);e.dataset.model=r.name;let d=y(e);return{monowheel:`monowheel`in r&&r.monowheel,roll(e){l?.(e.fork.travel,e.shock.travel);for(let t of u){let n=l&&t===u[1]?e.frontTravel:e.travel,r=Number(t.firstElementChild.getAttribute(`r`))||6;t.setAttribute(`transform`,`rotate(${n*180/(Math.PI*r)})`)}},pause:()=>d(),resume:()=>{d=y(e)},restore(){d(),c.before(s),delete e.dataset.model,delete e.dataset.drive;for(let[e,t]of a)e.replaceChildren(...t)}}}var A=``;function j(e){if(!A){let t=e.cloneNode(!0);t.querySelectorAll(`.cabin-seat,.jet,#rcs,#vent,.cracks,[data-shard][visibility]`).forEach(e=>e.remove());for(let e of t.querySelectorAll(`[id], [data-part]`))e.removeAttribute(`id`),e.removeAttribute(`transform`),e.removeAttribute(`visibility`),e.removeAttribute(`style`);A=t.innerHTML}return A}function M(e,t,n,r,i){let a={...O,lander:[...b,{name:`Original`,detail:`Classic lunar module`,art:j(t)}]},o=t.dataset.drive||`lander`,s=Math.max(0,a[o].findIndex(e=>e.name===t.dataset.model));e.innerHTML=`
    <div class="chassis">
      <header><i></i> PLANETFALL <span>PAD / 0${n}</span>
      <button type="button" class="disconnect" aria-label="Close terminal">×</button></header>
      <div class="tube">
        <div class="readout"><div class="kinds"><button data-kind="lander">Lander</button><button data-kind="rover">Rover</button><button data-kind="bike">Bike</button></div><span class="serial"></span></div>
        <div class="projector">
          <button type="button" class="prev" aria-label="Previous vehicle">‹</button>
          <svg viewBox="-42 -32 84 66" stroke="currentColor" fill="none" stroke-linejoin="round" aria-hidden="true">
            <defs><linearGradient id="holo-light" x2="0" y2="1"><stop stop-color="currentColor" stop-opacity="0"/><stop offset="1" stop-color="currentColor" stop-opacity=".26"/></linearGradient></defs>
            <path d="M-30 -17L-12 26H12L30 -17Z" fill="url(#holo-light)" stroke="none"/>
            <g stroke-width=".38"><ellipse cy="26" rx="23" ry="4" opacity=".5"/><ellipse cy="26" rx="16" ry="2.6"/><ellipse cy="26" rx="10" ry="1.4" fill="currentColor" opacity=".55"/></g>
            <g class="model" fill="var(--night)"></g>
          </svg>
          <button type="button" class="next" aria-label="Next vehicle">›</button>
        </div>
        <div class="selection" aria-live="polite"><strong></strong><span></span></div>
      </div>
      <div class="controls"><span>${r?`REPLACES UNIT`:`PAD CLEAR`}</span>
      <button type="button" class="dispatch">Order Planetfall</button></div>
    </div>`;let c=e.querySelector(`.model`),l;function u(t){l?.();let n=a[o];for(let e of[d(`.prev`),d(`.next`)])e.disabled=n.length===1,e.style.visibility=e.disabled?`hidden`:``;s=(s+t+n.length)%n.length;let r=n[s];e.querySelector(`.serial`).textContent=`${o===`lander`?`LM`:o===`rover`?`RV`:`BK`} / 0${o===`lander`&&s===b.length?0:s+1}`,e.querySelector(`strong`).textContent=r.name,e.querySelector(`.selection span`).textContent=r.detail,c.innerHTML=r.art,c.setAttribute(`transform`,c.querySelector(`.apex`)?`scale(1.55)`:``),c.setAttribute(`stroke-width`,o===`lander`&&s===b.length?`2`:`1.1`),l=y(c)}let d=t=>e.querySelector(t);function f(){l?.(),e.onkeydown=null,e.replaceChildren()}let p=e.querySelectorAll(`[data-kind]`);function m(){for(let e of p)e.setAttribute(`aria-pressed`,String(e.dataset.kind===o))}for(let e of p)e.onclick=()=>{o=e.dataset.kind,s=0,m(),u(0)};return m(),d(`.prev`).onclick=()=>u(-1),d(`.next`).onclick=()=>u(1),d(`.disconnect`).onclick=()=>i(),d(`.dispatch`).onclick=()=>i({kind:o,index:s}),e.onkeydown=t=>{if(t.code===`ArrowLeft`||t.code===`KeyA`)u(-1);else if(t.code===`ArrowRight`||t.code===`KeyD`)u(1);else if(t.code===`Escape`||t.code===`KeyE`)t.repeat||i();else if(t.key===`Tab`){let n=[...e.querySelectorAll(`button:enabled`)];n[(n.indexOf(document.activeElement)+(t.shiftKey?-1:1)+n.length)%n.length].focus({preventScroll:!0})}else return;t.preventDefault(),t.stopPropagation()},u(0),d(`.dispatch`).focus({preventScroll:!0}),f}export{k as fitVehicle,M as openComputer};