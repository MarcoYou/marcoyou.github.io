// 프로젝트 페이지의 차트. 숫자를 그림(SVG)으로 바꾼다. 좌표를 백분율로 두어 폭이 달라도 글자 크기가 그대로다. 색은 gallery.css가 정한다
const n=v=>+v.toFixed(2),pc=v=>n(v)+'%';
// 세로 막대: data 값, marks {순번: 글자}, ticks {순번: 글자}, hot 강조할 순번, say 그림을 못 보는 사람을 위한 설명
export const columns=({data,marks={},ticks={},hot=data.length-1,say})=>{
  const last=data.length-1,max=Math.max(...data),gap=100/data.length*.26,step=(100+gap)/data.length,h=v=>v/max*100,mid=i=>i*step+(step-gap)/2;
  return `<svg class="ch" role="img" aria-label="${say}">${data.map((v,i)=>`<rect${i===hot?' class="hot"':''} x="${pc(i*step)}" y="${pc(100-h(v))}" width="${pc(step-gap)}" height="${pc(h(v))}"/>`).join('')}<line x1="0" x2="100%" y1="100%" y2="100%"/>${Object.entries(marks).map(([i,t])=>`<text class="vl" x="${pc(+i===last?100:mid(+i))}" y="${pc(100-h(data[i]))}" dy="-7" text-anchor="${+i===last?'end':'middle'}">${t}</text>`).join('')}${Object.entries(ticks).map(([i,t])=>`<text x="${pc(+i===last?100:+i===0?0:mid(+i))}" y="100%" dy="18" text-anchor="${+i===last?'end':+i===0?'start':'middle'}">${t}</text>`).join('')}</svg>`;
};
// 가로 막대 한 줄: 이름, 막대, 값
export const row=({name,value,max,text,hot,cls=''})=>`<div class="rw${hot?' h':''}"><span>${name}</span><svg class="hb${cls?' '+cls:''}" aria-hidden="true"><rect width="${pc(value/max*100)}" height="100%"/></svg><b>${text}</b></div>`;
// 네모로 세기: all 가운데 on 개를 채운다
export const count=({all,on,cols,say})=>{const s=20,g=5;return `<svg class="cn" viewBox="0 0 ${cols*(s+g)-g} ${Math.ceil(all/cols)*(s+g)-g}" role="img" aria-label="${say}">${Array.from({length:all},(_,i)=>{const f=i<on?0:.6;return `<rect class="${i<on?'on':'off'}" x="${i%cols*(s+g)+f}" y="${Math.floor(i/cols)*(s+g)+f}" width="${s-2*f}" height="${s-2*f}"/>`}).join('')}</svg>`};
// 네모 하나가 한 건인 벽. 무늬로 그려 가볍다
export const wall=({all,cols,id,say,cls=''})=>{const s=8,full=Math.floor(all/cols),rest=all%cols;return `<svg class="wl${cls?' '+cls:''}" viewBox="0 0 ${cols*s-3} ${Math.ceil(all/cols)*s-3}" ${say?`role="img" aria-label="${say}"`:'aria-hidden="true"'}><defs><pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><rect width="5" height="5"/></pattern></defs><rect width="${cols*s}" height="${full*s-3}" fill="url(#${id})"/>${rest?`<rect y="${full*s}" width="${rest*s}" height="${s}" fill="url(#${id})"/>`:''}</svg>`};
// 앞뒤 값: 이름, 처음 값, 나중 값
export const change=(name,from,to)=>`<div><dt>${name}</dt><dd><s>${from}</s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5"/></svg><b>${to}</b></dd></div>`;
