// 프로젝트 페이지의 차트. 숫자를 그림(SVG)으로 바꾼다. 좌표를 백분율로 두어 폭이 달라도 글자 크기가 그대로다. 색은 gallery.css가 정한다
const n=v=>+v.toFixed(2),pc=v=>n(v)+'%';
// 세로 막대: data 값, marks {순번: 글자}, ticks {순번: 글자}, hot 강조할 순번, miss 빠진 순번, none 비워 둘 순번, over 겹쳐 그릴 값과 inner 그 값의 글자, say 그림을 못 보는 사람을 위한 설명
export const columns=({data,marks={},ticks={},hot=data.length-1,miss=[],none=[],over=[],inner={},say})=>{
  const last=data.length>5?data.length-1:-1,first=data.length>5?0:-1,max=Math.max(...data),gap=100/data.length*.26,step=(100+gap)/data.length,h=v=>v/max*100,mid=i=>i*step+(step-gap)/2;
  return `<svg class="ch" role="img" aria-label="${say}">${data.map((v,i)=>none.includes(i)?'':`<rect${miss.includes(i)?' class="miss"':i===hot?' class="hot"':''} x="${pc(i*step)}" y="${pc(100-h(v))}" width="${pc(step-gap)}" height="${pc(h(v))}"/>`).join('')}${over.map((v,i)=>`<rect class="over" x="${pc(i*step)}" y="${pc(100-h(v))}" width="${pc(step-gap)}" height="${pc(h(v))}"/>`).join('')}<line x1="0" x2="100%" y1="100%" y2="100%"/>${Object.entries(inner).map(([i,t])=>`<text class="vi" x="${pc(mid(+i))}" y="${pc(100-h(over[i]))}" dy="16" text-anchor="middle">${t}</text>`).join('')}${Object.entries(marks).map(([i,t])=>`<text class="vl" x="${pc(+i===last?100:mid(+i))}" y="${pc(100-h(data[i]))}" dy="-7" text-anchor="${+i===last?'end':'middle'}">${t}</text>`).join('')}${Object.entries(ticks).map(([i,t])=>`<text x="${pc(+i===last?100:+i===first?0:mid(+i))}" y="100%" dy="18" text-anchor="${+i===last?'end':+i===first?'start':'middle'}">${t}</text>`).join('')}</svg>`;
};
// 합쳐지는 막대: 위는 up(여러 줄이면 아래부터 쌓는다), 아래는 down. 펼쳐진 채로 나타나 가운데에서 접혀 겹치고, 그대로 머문다. 위와 아래를 저마다 가장 큰 값에 맞춘다. ticks 는 가운데 줄의 글자, marks 는 {순번: [위 글자, 아래 글자]}. 왼쪽 막대가 더 길면 u1, u2 … 를 붙여 좁은 화면에서 글자를 그만큼 비킨다
export const facing=({up,down,ticks,marks,say,under,value,peak})=>{
  const k=down.length,gap=100/k*.26,step=(100+gap)/k,w=pc(step-gap),mid=i=>i*step+(step-gap)/2,sum=down.map((_,i)=>up.reduce((s,p)=>s+p[i],0)),top=Math.max(...sum),low=Math.max(...down);
  const edge=i=>`x="${pc(i*step+step-gap)}" text-anchor="end"`,at=i=>i===k-1?edge(i):`x="${i?pc(mid(i)):0}" text-anchor="${i?'middle':'start'}"`,lift=(a,i)=>{const n=Math.ceil(((a[i-1]-a[i])/Math.max(...a)*136-3)/4);return n>0?` class="u${n}"`:''},bar=(c,i,y,h)=>h?`<rect class="${c}" x="${pc(i*step)}" y="${pc(y)}" width="${w}" height="${pc(h)}"/>`:'';
  const tone=up.length>1?j=>'p'+(up.length-j):()=>'p2',stack=i=>{let y=100;return up.map((p,j)=>{const h=p[i]/top*100;y-=h;return bar(tone(j),i,y,h)}).join('')};
  return `<div class="pl"><p class="ft tw">${value}</p><svg class="fu" role="img" aria-label="${say}">${down.map((_,i)=>stack(i)).join('')}${Object.entries(marks).map(([i,t])=>`<text${lift(sum,+i)} ${edge(+i)} y="${pc(100-sum[i]/top*100)}" dy="-6">${t[0]}</text>`).join('')}</svg>
<svg class="fq" aria-hidden="true">${Object.entries(ticks).map(([i,t])=>`<text ${at(+i)} y="50%" dy="4">${t}</text>`).join('')}</svg>
<div class="fw"><svg class="fd" aria-hidden="true">${down.map((v,i)=>bar('on',i,0,v/low*100)).join('')}${Object.entries(marks).map(([i,t])=>`<text${lift(down,+i)} ${edge(+i)} y="${pc(down[i]/low*100)}" dy="16">${t[1]}</text>`).join('')}</svg></div><span class="pk" aria-hidden="true">${peak}</span><p class="ft bt" aria-hidden="true">${under}</p></div>`;
};
// 가로 막대 한 줄: 이름, 막대, 값
export const row=({name,value,max,text,hot,cls=''})=>`<div class="rw${hot?' h':''}"><span>${name}</span><svg class="hb${cls?' '+cls:''}" aria-hidden="true"><rect width="${pc(value/max*100)}" height="100%"/></svg><b>${text}</b></div>`;
// 네모로 세기: all 가운데 on 개를 채운다
export const count=({all,on,cols,say})=>{const s=20,g=5;return `<svg class="cn" viewBox="0 0 ${cols*(s+g)-g} ${Math.ceil(all/cols)*(s+g)-g}" role="img" aria-label="${say}">${Array.from({length:all},(_,i)=>{const f=i<on?0:.6;return `<rect class="${i<on?'on':'off'}" x="${i%cols*(s+g)+f}" y="${Math.floor(i/cols)*(s+g)+f}" width="${s-2*f}" height="${s-2*f}"/>`}).join('')}</svg>`};
// 네모 하나가 한 건인 벽. 무늬로 그려 가볍다
export const wall=({all,cols,id,say,cls=''})=>{const s=8,full=Math.floor(all/cols),rest=all%cols;return `<svg class="wl${cls?' '+cls:''}" viewBox="0 0 ${cols*s-3} ${Math.ceil(all/cols)*s-3}" ${say?`role="img" aria-label="${say}"`:'aria-hidden="true"'}><defs><pattern id="${id}" width="${s}" height="${s}" patternUnits="userSpaceOnUse"><rect width="5" height="5"/></pattern></defs><rect width="${cols*s}" height="${full*s-3}" fill="url(#${id})"/>${rest?`<rect y="${full*s}" width="${rest*s}" height="${s}" fill="url(#${id})"/>`:''}</svg>`};
// 작은 화살표로 이은 두 값과 단위
export const moved=(from,to,unit)=>`<span class="un"><span class="fv"><s>${from}</s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5"/></svg><b>${to}</b></span>${unit}</span>`;
// 앞뒤 값: 이름, 처음 값, 나중 값
export const change=(name,from,to)=>`<div><dt>${name}</dt><dd><s>${from}</s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5"/></svg><b>${to}</b></dd></div>`;
