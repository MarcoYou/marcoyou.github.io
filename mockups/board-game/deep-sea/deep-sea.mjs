/**
 * Deep Sea — a dependency-free, opt-in binary ocean effect.
 * Include deep-sea.css and mount once after document.body exists.
 * No automatic global click interception on unmarked targets.
 */
let mounted = null;
const markup = `<button class="marco-deep-pool" type="button" aria-label="Wake the creature beneath the data sea">
<div class="marco-deep-code" aria-hidden="true">
<span><i>100</i> <i>100</i> <i>010</i> <i>011</i> <i>010</i> <i>011</i> <i>010</i> <i>010</i> <i>001</i> <i>011</i> <i>100</i> <i>000</i>&nbsp;<i>100</i> <i>100</i> <i>010</i> <i>011</i> <i>010</i> <i>011</i> <i>010</i> <i>010</i> <i>001</i> <i>011</i> <i>100</i> <i>000</i>&nbsp;</span>
<span><i>110</i> <i>010</i> <i>000</i> <i>100</i> <i>010</i> <i>001</i> <i>100</i> <i>111</i> <i>110</i> <i>010</i> <i>100</i> <i>101</i>&nbsp;<i>110</i> <i>010</i> <i>000</i> <i>100</i> <i>010</i> <i>001</i> <i>100</i> <i>111</i> <i>110</i> <i>010</i> <i>100</i> <i>101</i>&nbsp;</span>
<span><i>011</i> <i>111</i> <i>110</i> <i>101</i> <i>110</i> <i>101</i> <i>001</i> <i>101</i> <i>100</i> <i>111</i> <i>010</i> <i>111</i>&nbsp;<i>011</i> <i>111</i> <i>110</i> <i>101</i> <i>110</i> <i>101</i> <i>001</i> <i>101</i> <i>100</i> <i>111</i> <i>010</i> <i>111</i>&nbsp;</span>
<span><i>111</i> <i>010</i> <i>100</i> <i>011</i> <i>010</i> <i>101</i> <i>100</i> <i>101</i> <i>111</i> <i>100</i> <i>100</i> <i>110</i>&nbsp;<i>111</i> <i>010</i> <i>100</i> <i>011</i> <i>010</i> <i>101</i> <i>100</i> <i>101</i> <i>111</i> <i>100</i> <i>100</i> <i>110</i>&nbsp;</span>
<span><i>010</i> <i>111</i> <i>011</i> <i>011</i> <i>011</i> <i>101</i> <i>010</i> <i>001</i> <i>110</i> <i>111</i> <i>110</i> <i>000</i>&nbsp;<i>010</i> <i>111</i> <i>011</i> <i>011</i> <i>011</i> <i>101</i> <i>010</i> <i>001</i> <i>110</i> <i>111</i> <i>110</i> <i>000</i>&nbsp;</span>
<span><i>110</i> <i>000</i> <i>011</i> <i>010</i> <i>111</i> <i>111</i> <i>100</i> <i>010</i> <i>110</i> <i>100</i> <i>101</i> <i>011</i>&nbsp;<i>110</i> <i>000</i> <i>011</i> <i>010</i> <i>111</i> <i>111</i> <i>100</i> <i>010</i> <i>110</i> <i>100</i> <i>101</i> <i>011</i>&nbsp;</span>
<span><i>101</i> <i>010</i> <i>011</i> <i>111</i> <i>011</i> <i>000</i> <i>000</i> <i>101</i> <i>101</i> <i>010</i> <i>100</i> <i>011</i>&nbsp;<i>101</i> <i>010</i> <i>011</i> <i>111</i> <i>011</i> <i>000</i> <i>000</i> <i>101</i> <i>101</i> <i>010</i> <i>100</i> <i>011</i>&nbsp;</span>
</div>
</button>
<canvas class="marco-deep-art" aria-hidden="true"></canvas>`;
export function mountDeepSea({
  targetSelector = '[data-deep-sea-target]',
  deferSelector = '',
  every = 3,
  cooldownMs = 9500,
  origin = null, // () => [clientX, clientY], where the tentacle emerges; default: the corner current
  ariaLabel = 'Wake the creature beneath the data sea'
} = {}) {
  if (mounted) return mounted;
  if (!document.body) throw new Error('Mount Deep Sea after the body is ready.');
  if (targetSelector) document.querySelectorAll(targetSelector);
  if (deferSelector) document.querySelectorAll(deferSelector);
  every = Number.isFinite(every) ? Math.max(1, Math.floor(every)) : 3;
  cooldownMs = Number.isFinite(cooldownMs) ? Math.max(0, cooldownMs) : 9500;
  const template = document.createElement('template');
  template.innerHTML = markup;
  const pool = template.content.querySelector('.marco-deep-pool');
  const canvas = template.content.querySelector('.marco-deep-art');
  pool.setAttribute('aria-label', ariaLabel);
  const ctx=canvas.getContext('2d'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if(!ctx)return null;
  document.body.append(template.content);
  const controller = new AbortController(), signal=controller.signal;
  let last=-Infinity,clicks=0,busy=false,replay=false,raf=0,pendingReach=null,destroyed=false;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ease=t=>t*t*(3-2*t);
  function canvasSize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
  function center(el){const r=el.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2];}
  function activate(x,y,onReach){
    if(destroyed||reduced.matches||busy||!Number.isFinite(x)||!Number.isFinite(y))return false;
    const w=innerWidth,h=innerHeight,box=pool.getBoundingClientRect();
    // Emerge inside the dense corner current, above the bottom edge.
    const from=origin?.();
    const start=from?{x:from[0],y:from[1]}:{x:box.left+box.width*.74,y:box.top+box.height*.58};
    const end={x:clamp(x,12,w-12),y:clamp(y,12,h-12)};
    const dx=end.x-start.x,dy=end.y-start.y,length=Math.hypot(dx,dy);
    if(length<40)return false;
    canvasSize();
    const side=dx<0?-1:1,bow=clamp(length*.35,66,220);
    const c1={x:start.x-side*25,y:start.y-bow};
    const c2={x:end.x-side*clamp(length*.28,40,195),y:clamp(end.y+bow*.48,25,h-25)};
    function point(t,phase=0){
      const u=1-t;
      const curve={x:u*u*u*start.x+3*u*u*t*c1.x+3*u*t*t*c2.x+t*t*t*end.x,
             y:u*u*u*start.y+3*u*u*t*c1.y+3*u*t*t*c2.y+t*t*t*end.y};
      const undulation=Math.sin(t*Math.PI*2.4-phase)*9*Math.sin(t*Math.PI);
      return{x:curve.x+undulation*.35,y:curve.y+undulation};
    }
    function tangent(t,phase){const a=point(Math.max(0,t-.003),phase),b=point(Math.min(1,t+.003),phase),n=Math.hypot(b.x-a.x,b.y-a.y)||1;return{x:(b.x-a.x)/n,y:(b.y-a.y)/n};}
    const rows=Math.min(140,Math.max(24,Math.ceil(length/6)));
    const base=w<620?23:33;
    // The actual flowing surface is deformed, not covered with a separate ripple graphic.
    // Cache the groups' local offsets; each row's normal lateral current keeps flowing.
    const surfaceRows=[...pool.querySelectorAll('.marco-deep-code > span')].map((row,ri)=>{
      const rect=row.getBoundingClientRect(), color=getComputedStyle(row).color;
      return {row,ri,color,particles:[...row.querySelectorAll('i')].map(el=>{
        const r=el.getBoundingClientRect();
        return {el,x:r.left+r.width*.5-rect.left,y:r.top+r.height*.5-rect.top,
          initialX:r.left+r.width*.5,initialY:r.top+r.height*.5,bit:el.textContent,lift:null};
      }).filter(p=>Math.abs(p.initialX-start.x)<190&&Math.abs(p.initialY-start.y)<120)};
    });
    // Launch a handful of the surface's own bits from the opening, with their original color/text.
    const near=surfaceRows.flatMap(row=>row.particles.map(p=>({p,row,d:Math.hypot(p.initialX-start.x,(p.initialY-start.y)*1.8)})))
      .filter(a=>a.d<40&&a.p.initialX>box.left&&a.p.initialX<box.right&&a.p.initialY>box.top&&a.p.initialY<box.bottom)
      .sort((a,b)=>a.d-b.d).slice(0,6);
    near.forEach(({p},i)=>{p.lift={delay:95+i*18,duration:490+i%3*65,vx:(p.initialX<start.x?-1:1)*(18+i*6),height:32+i%3*11};});
    function drawSurface(progress,elapsed){
      const pressure=ease(clamp(elapsed/150,0,1))*(elapsed<1060?1:1-ease(clamp((elapsed-1060)/860,0,1)));
      const waveTime=Math.max(0,elapsed-85);
      const waveRadius=waveTime*.13;
      // Read all row positions first; then update the visible digits as an elliptical traveling wave.
      const positions=surfaceRows.map(({row})=>row.getBoundingClientRect());
      for(let k=0;k<surfaceRows.length;k++){
        const sr=surfaceRows[k],r=positions[k];
        for(const p of sr.particles){
          const x=r.left+p.x,y=r.top+p.y,dx=x-start.x,dy=(y-start.y)*1.9;
          if(x<box.left-40||x>box.right+40||y<box.top-25||y>box.bottom+25){p.el.style.transform='';p.el.style.opacity='';continue;}
          const dist=Math.max(1,Math.hypot(dx,dy)),nx=dx/dist,ny=dy/dist/1.9;
          const localPush=(18+10*Math.min(1,progress))*pressure*Math.exp(-Math.pow(dist/37,2));
          const wave=5.5*Math.sin((dist-waveRadius)*.17)*Math.exp(-Math.pow((dist-waveRadius)/24,2))*Math.exp(-waveTime/650);
          const push=localPush+wave;
          const sx=nx*push,sy=ny*push-2.4*pressure*Math.exp(-Math.pow(dist/43,2));
          // The hole opens between groups instead of leaving digits printed over the creature.
          const opening=1-pressure*.94*Math.exp(-Math.pow(dist/15,2));
          let opacity=opening;
          if(p.lift){
            const l=p.lift,t=clamp((elapsed-l.delay)/l.duration,0,1);
            // Lift away from the current, then settle at a different point. No reversing arc.
            const age=elapsed-l.delay;
            if(age>0){
              const takeoff=ease(clamp(age/55,0,1)),refill=ease(clamp((age-l.duration-65)/260,0,1));
              opacity*=1-takeoff*(1-refill);
            }
            if(age>0&&age<l.duration+80){
              for(let digit=0;digit<p.bit.length;digit++){
                const q=clamp((age-digit*9)/(l.duration+digit*30),0,1);
                if(q<=0||q>=1)continue;
                const height=l.height+(digit-1)*8;
                // A ballistic trajectory: x is monotonic, y follows a gravity-driven parabola.
                // Landing lies farther along the current rather than directly at the source.
                const sign=p.initialX>box.right-32?-1:Math.sign(l.vx);
                const travel=sign*(36+Math.abs(l.vx)*.68+digit*9);
                const launchX=p.initialX+(digit-1)*5,launchY=p.initialY;
                const px=launchX+travel*q;
                const py=launchY-4*height*q*(1-q)+7*q*q;
                const fade=ease(clamp(q/.12,0,1))*(1-ease(clamp((q-.8)/.2,0,1)));
                ctx.save();
                ctx.font='600 '+(w<620?9:10)+'px ui-monospace,SFMono-Regular,Consolas,monospace';
                ctx.textAlign='center';ctx.textBaseline='middle';
                ctx.fillStyle=sr.color;ctx.globalAlpha=fade*.86;
                ctx.translate(px,py);ctx.rotate((digit-1)*.64*q+travel*.005*q);
                ctx.fillText(p.bit[digit],0,0);ctx.restore();
              }
            }
          }
          p.el.style.transform='translate('+sx.toFixed(2)+'px,'+sy.toFixed(2)+'px) rotate('+(ny*pressure*4).toFixed(1)+'deg)';
          p.el.style.opacity=opacity.toFixed(3);
        }
      }
    }
    function draw(progress,elapsed){
      ctx.clearRect(0,0,w,h);
      const phase=elapsed*.0045;
      drawSurface(progress,elapsed);
      if(progress<.005)return;
      const visible=Math.max(1,Math.ceil(rows*progress));
      // Draw far-to-near data layers. Radial shading and foreshortening give the tube volume.
      for(let layer=0;layer<3;layer++){
        for(let i=0;i<=visible;i++){
          const t=Math.min(progress,i/rows),u=t/Math.max(progress,.001),p=point(t,phase),v=tangent(t,phase);
          const distance=t*length;
          // A narrow submerged root widens above the waterline; the first samples are refracted.
          const emergence=ease(clamp(distance/36,0,1));
          const radius=1.8+base*Math.pow(Math.max(0,1-u),.8)*(.46+.54*emergence);
          const size=clamp(5.7+radius*.16,6,11.4);
          const cols=Math.max(1,Math.min(9,Math.floor((radius*2)/(size*.66))));
          const tilt=Math.atan2(v.y,v.x)+Math.PI/2;
          for(let j=0;j<cols;j++){
            const pos=cols===1?0:(j/(cols-1)*2-1)*.92;
            const depth=Math.sqrt(Math.max(0,1-pos*pos));
            const shift=Math.sin(t*15-phase+j*.7)*.7;
            const offset=(pos+shift*.03)*radius;
            const z=depth*radius;
            const px=p.x-v.y*offset+v.x*(layer===0?z*.10:layer===1?z*.04:0);
            const py=p.y+v.x*offset+(layer===0?z*.38:layer===1?z*.15:-z*.10);
            const bit=((i*13+j*7+Math.floor(i/3))%5<3)?'1':'0';
            const r=layer===2?Math.round(170+75*depth):layer===1?Math.round(89+80*depth):44;
            const g=layer===2?Math.round(62+105*depth):layer===1?Math.round(49+58*depth):62;
            const b=layer===2?Math.round(25+39*depth):layer===1?Math.round(37+23*depth):83;
            const alpha=(layer===0?.24:layer===1?.48:.91)*(i===visible?.78:1)*(.16+.84*ease(clamp(distance/26,0,1)));
            ctx.save();ctx.translate(px,py);ctx.rotate(tilt*.17);
            ctx.font=(layer===2?'600 ':'500 ')+(size*(layer===0?.88:1)).toFixed(1)+'px ui-monospace, SFMono-Regular, Consolas, monospace';
            ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='rgba('+r+','+g+','+b+','+alpha+')';
            ctx.fillText(bit,0,0);ctx.restore();
          }
        }
      }
      // Paired suction cups, following the curved underside and tapering toward the tip.
      // A recessed shaded center and a copper lip make each cup read as an actual concavity.
      const cupCount=Math.max(2,Math.min(23,Math.floor(length/(w<620?25:33))));
      for(let i=0;i<cupCount;i++){
        for(let row=0;row<2;row++){
          const t=(i+.5+row*.18)/cupCount;
          if(t>=progress||t*length<27)continue;
          const u=t/Math.max(progress,.001),dist=t*length;
          const radius=1.8+base*Math.pow(Math.max(0,1-u),.8)*(.46+.54*ease(clamp(dist/36,0,1)));
          if(radius<5.2)continue;
          const p=point(t,phase),v=tangent(t,phase);
          // The two rows wrap around the visible belly with different projected widths.
          const off=radius*(row===0?-.43:.27);
          const x=p.x-v.y*off,y=p.y+v.x*off;
          const organic=1+Math.sin(i*2.1+row*.9)*.12;
          const rx=clamp(radius*.285*organic,1.8,7.1),ry=rx*(row===0?.61:.83);
          const a=ease(clamp((dist-27)/28,0,1))*.86;
          ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(v.y,v.x)+row*.06);
          ctx.globalAlpha=a;
          const lip=ctx.createRadialGradient(-rx*.26,-ry*.35,rx*.08,0,0,rx*1.2);
          lip.addColorStop(0,'#ffdbb0');lip.addColorStop(.42,'#f4a06b');lip.addColorStop(.81,'#cb6c36');lip.addColorStop(1,'#7f472e');
          ctx.fillStyle=lip;ctx.beginPath();ctx.ellipse(0,0,rx,ry,0,0,Math.PI*2);ctx.fill();
          const cavity=ctx.createRadialGradient(rx*.14,ry*.21,0,0,0,rx*.65);
          cavity.addColorStop(0,'#72462f');cavity.addColorStop(.72,'#9c4d30');cavity.addColorStop(1,'#eaa474');
          ctx.fillStyle=cavity;ctx.beginPath();ctx.ellipse(.15,.3,rx*.64,ry*.61,0,0,Math.PI*2);ctx.fill();
          ctx.strokeStyle='rgba(255,218,176,.72)';ctx.lineWidth=.7;ctx.beginPath();ctx.ellipse(0,0,rx*.84,ry*.83,0,Math.PI,Math.PI*1.86);ctx.stroke();
          ctx.restore();
        }
      }
      if(progress>.985){const p=point(1,phase);ctx.strokeStyle='rgba(211,113,51,.56)';ctx.lineWidth=1;ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.stroke();}
    }
    busy=true;pendingReach=onReach||null;last=performance.now();pool.classList.add('awake');canvas.classList.add('active');
    const begin=performance.now();let reached=false;
    function step(now){
      const elapsed=now-begin;
      if(elapsed<620){draw(ease(clamp((elapsed-100)/520,0,1)),elapsed);raf=requestAnimationFrame(step);return;}
      if(!reached){reached=true;draw(1,elapsed);const fn=pendingReach;pendingReach=null;fn?.();if(destroyed||!busy)return;}
      if(elapsed<1060){draw(1,elapsed);raf=requestAnimationFrame(step);return;}
      if(elapsed<1730){draw(1-ease((elapsed-1060)/670),elapsed);raf=requestAnimationFrame(step);return;}
      if(elapsed<1920){draw(0,elapsed);raf=requestAnimationFrame(step);return;}
      for(const row of surfaceRows)for(const p of row.particles){p.el.style.transform='';p.el.style.opacity='';}
      reset();
    }
    raf=requestAnimationFrame(step);return true;
  }
  function reset() {
    cancelAnimationFrame(raf); raf=0; busy=false;
    const reach = pendingReach; pendingReach=null;
    for(const el of pool.querySelectorAll('i')) {el.style.transform='';el.style.opacity='';}
    ctx.clearRect(0,0,innerWidth,innerHeight);
    canvas.classList.remove('active');pool.classList.remove('awake');
    reach?.();
  }
  function syncReduced() {
    pool.disabled=reduced.matches;
    if(reduced.matches && busy) reset();
  }
  pool.addEventListener('click',()=>{
    const candidates=targetSelector ? [...document.querySelectorAll(targetSelector)].filter(el=>{
      const r=el.getBoundingClientRect();
      return r.width>0&&r.height>0&&r.top>65&&r.bottom<innerHeight-30&&r.left<innerWidth&&r.right>0;
    }) : [];
    const target=candidates.find(el=>deferSelector&&el.matches(deferSelector))||candidates[0];
    activate(...(target?center(target):[innerWidth*.57,innerHeight*.47]));
  },{signal});
  document.addEventListener('click',e=>{
    if(destroyed||replay||reduced.matches||!targetSelector||!(e.target instanceof Element))return;
    const el=e.target.closest(targetSelector);
    if(!el||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    clicks++;
    if(busy||performance.now()-last<cooldownMs||(clicks-1)%every!==0)return;
    const [x,y]=e.detail===0?center(el):[e.clientX,e.clientY];
    // Deferring an action is opt-in; ordinary navigation does not wait.
    if(deferSelector&&el.matches(deferSelector)){
      const started=activate(x,y,()=>{replay=true;try{el.click()}finally{replay=false}});
      if(started){e.preventDefault();e.stopImmediatePropagation();}
    }else activate(x,y);
  },{capture:true,signal});
  window.addEventListener('resize',()=>{if(busy)reset();canvasSize();},{signal});
  reduced.addEventListener('change',syncReduced,{signal});
  syncReduced();
  const api = {
    reach(x,y){return activate(x,y);},
    get active(){return busy;},
    destroy(){
      if(destroyed)return;
      destroyed=true;controller.abort();reset();pool.remove();canvas.remove();mounted=null;
    }
  };
  mounted=api;
  return api;
}
