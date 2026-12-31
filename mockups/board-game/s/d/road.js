import {PROJECTS} from './projects.js';
// 종이 한 장을 접어 내려가는 길. 접힐 때마다 앞면(흰색)과 뒷면(검은색)이 번갈아 나온다.
const C=Math.sqrt(3)/2,NS='http://www.w3.org/2000/svg',svg=document.getElementById('road'),HI='#ee8a58';
const el=(n,a={},p=svg)=>{const e=document.createElementNS(NS,n);for(const k in a)a[k]!=null&&e.setAttribute(k,a[k]);p.append(e);return e};
const pts=a=>a.map(p=>p.map(v=>+v.toFixed(2)).join(',')).join(' ');
const FACE={front:{top:'#fff',edge:'#bfc7c3',ink:'#23292a',sub:'#78828a',line:'#e2e7e5'},back:{top:'#14181a',edge:'#000',ink:'#f2f5f4',sub:'#9aa5a7',line:'#30373a'}};
let uid=0;
// 다리 하나. P 는 접힌 자리의 위 끝(화면 좌표), dir 은 r(오른쪽 아래) 또는 l(왼쪽 아래)
function leg(P,dir,Len,w,face,first,last){
 const iso=(x,y,z=0)=>[P[0]+(x-y)*C,P[1]+(x+y)/2-z],f=FACE[face],g=el('g',{'class':'leg'});
 const a=dir=='r'?[iso(0,0),iso(Len,0),iso(Len+w,w),iso(w,w)]:[iso(0,0),iso(0,Len),iso(w,Len+w),iso(w,w)];
 el('polygon',{points:pts(a.map(([x,y])=>[x,y+16])),fill:'#1b2426',opacity:.2,filter:'url(#soft)'},g);
 el('polygon',{points:pts(a.map(([x,y])=>[x,y+3])),fill:f.edge},g);
 el('polygon',{points:pts(a),fill:f.top},g);
 const id='cut'+uid++;el('polygon',{points:pts(a)},el('clipPath',{id},g));const paper=el('g',{'clip-path':`url(#${id})`},g);
 // 글자를 바닥에 눕히는 방향. along 은 길을 따라, across 는 길을 가로질러
 const M={along:dir=='r'?[C,.5,-C,.5]:[C,-.5,C,.5],across:dir=='r'?[C,-.5,C,.5]:[C,.5,-C,.5]};
 const mat=(how,x,y,z=0)=>{const [sx,sy]=iso(x,y,z);return `matrix(${M[how].map(v=>v.toFixed(4))} ${sx.toFixed(2)} ${sy.toFixed(2)})`};
 const print=(s,x,y,how,o={},p=paper)=>{const e=el('text',{transform:mat(how,x,y),fill:f.ink,...o},p);e.textContent=s;return e};
 const flat=(x,y,wd,ht,how,o,p=paper,z=0)=>el(o.href?'image':'rect',{width:wd,height:ht,transform:mat(how,x,y,z),...o},p);
 const shade=(q,right)=>el('rect',{x:right?q[0]-26:q[0],y:q[1]-18,width:26,height:w+36,fill:`url(#${face}${right?'R':'L'})`},paper);
 return{g,paper,iso,f,print,flat,Len,w,dir,end:dir=='r'?iso(Len,0):iso(0,Len),fold(){if(!first)shade(a[0],dir=='l');if(!last)shade(a[1],dir=='r')}};
}
function prism(L,x,y,a,b,h,c){const {iso,g}=L;
 el('polygon',{points:pts([iso(x,y+b,h),iso(x+a,y+b,h),iso(x+a,y+b),iso(x,y+b)]),fill:c[1]},g);
 el('polygon',{points:pts([iso(x+a,y,h),iso(x+a,y+b,h),iso(x+a,y+b),iso(x+a,y)]),fill:c[2]},g);
 el('polygon',{points:pts([iso(x,y,h),iso(x+a,y,h),iso(x+a,y+b,h),iso(x,y+b,h)]),fill:c[0]},g);}
const DRAW={
 columns(L,p){const d=p.data,max=Math.max(...d.map(r=>r[1])),x0=44,step=(L.Len-x0-14)/d.length;
  d.forEach((r,i)=>{const x=x0+i*step,last=i==d.length-1,h=r[1]/max*112;
   if(last)L.flat(x-1,L.w-2,L.w-26,step-2,'across',{fill:HI});
   L.print(r[0].slice(2),x,L.w-6,'across',{'font-size':8.8,y:9.8,fill:last?'#14181a':L.f.sub});
   L.print(r[1].toLocaleString('en-US'),x,L.w-6,'across',{'font-size':8.8,x:L.w-31,y:9.8,'text-anchor':'end',fill:last?'#14181a':L.f.ink,'font-weight':last?700:500});
   prism(L,x+1.5,8,step*.62,step*.62,h,last?['#ffb891','#e8703a','#b84c20']:['#5b676a','#3a4447','#252c2e']);});},
 parts(L,p){for(const it of p.items){const b=it.w/2/C,h=it.w/it.ar,mid=L.w/2-5,at=L.dir=='r'?[it.at,mid]:[mid,it.at],[sx]=L.iso(...at),[,by]=L.iso(at[0]+b/2,at[1]+b/2);
   const wide=[...it.name].reduce((n,c)=>n+(c>'~'?8.7:c==' '?2.6:6.4),0);
   L.print(it.name,L.w-13,Math.max(it.at,L.w-3+wide/2)+wide/2,'along',{'font-size':9.8,y:9,'font-weight':600,fill:it.hit?HI:'#b6c0c2'});
   el('image',{href:`img/${it.img}.webp`,x:sx-it.w/2,y:by-h,width:it.w,height:h},L.g);}},
 statement(L,p){const n=p.rows.length+1,rh=(L.w-6)/n,fs=rh*.7,X=ONLY?(innerWidth>700?[150,352,470]:[166,322,404]):[121,320,409];
  const row=(r,i,h)=>{const y=3+i*rh;if(r[3])L.flat(0,y,L.Len+L.w,rh,'along',{fill:HI});else if(i<n-1&&!p.rows[i][3])L.flat(0,y+rh-.35,L.Len+L.w,.7,'along',{fill:L.f.line});
   r.slice(0,3).forEach((t,j)=>L.print(t,X[j],y,'along',{'font-size':h?fs*.84:fs,y:rh*.74,'text-anchor':j?'end':'start','font-weight':r[3]?700:h?600:500,fill:r[3]?'#14181a':h||j==2?L.f.sub:L.f.ink}))};
  row(ONLY?['손익계산서 (백만원)','제79기 3분기','제78기 3분기']:p.head,0,1);p.rows.forEach((r,i)=>row(r,i+1));},
 film(L,p){const s=L.w-26;for(let y=4;y<L.Len+L.w;y+=11)for(const x of [4,L.w-10])L.flat(x,y,6,6,'across',{fill:'#dfe5e2',rx:1.5});
  p.frames.forEach((k,i)=>L.flat(13,117+i*(s+8),s,s,'across',{href:`img/film${k}.webp`}));},
 days(L,p){const step=17,x0=130;p.days.forEach((r,i)=>{const x=x0+i*step;if(r[2])L.flat(x-2,L.w,L.w,step-2,'across',{fill:HI});
   L.print(r[0],x,L.w-6,'across',{'font-size':9.2,y:10,'font-weight':600,fill:r[2]?'#14181a':L.f.sub});L.print(r[1],x,L.w-6,'across',{x:31,'font-size':9.2,y:10,'font-weight':r[2]?700:500,fill:r[2]?'#14181a':L.f.ink})});
  const w=104,x=x0+p.days.length*step+14,y=10;for(let z=0;z<=6;z++)L.flat(x-4,y-4,w+8,w+8,'along',{fill:z<6?'#07090a':'#262d2f',rx:15},L.g,z);
  L.flat(x,y,w,w,'along',{href:'img/widget.webp'},L.g,6);}
};
const grad=(id,a,b,c,o)=>`<linearGradient id="${id}" x1="${a}" x2="${b}" y1="0" y2="0"><stop offset="0" stop-color="${c}" stop-opacity="${o}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient>`;
const ONLY=new URLSearchParams(location.search).get('only'),NOTE={export:['관세청 수출 신고','HS 8542.32 메모리, 2024년 12월부터 2026년 11월까지'],proxy:['SK하이닉스 분기보고서','2026년 11월 16일 공시, 연결 포괄손익계산서','https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001715']};
function one(){const big=innerWidth>700,W=big?innerWidth/1.02:330,w=big?122:136,i=PROJECTS.findIndex(p=>p.id==ONLY),p=PROJECTS[i],bays=document.getElementById('bays');svg.replaceChildren();bays.replaceChildren();uid=0;
 el('defs').innerHTML='<filter id="soft" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="11"/></filter>';
 const L=leg(big?[-26,40]:[-26,78],'r',big?500:(W+52)/C,w,'front',1,1);DRAW[p.draw](L,p);const H=big?innerHeight/1.02:78+221+w+40;document.documentElement.classList.toggle('big',big);svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const k=svg.clientWidth/W;svg.style.height=H*k+'px';document.body.style.setProperty('--k',Math.max(.9,k).toFixed(3));
 const n=NOTE[ONLY];bays.innerHTML=`<div class="bay right" style="top:${big?70:6*k}px"><small>${p.name}</small><b>${p.q.join('<br>')}</b><i>${p.a}</i></div><div class="src">${n[2]?`<a href="${n[2]}">${n[0]}</a>`:`<b>${n[0]}</b>`}<p>${n[1]}</p></div>`;}
function build(){if(ONLY)return one();
 const W=390,x0=14,x1=W-14,w=124,wide=innerWidth>=900,start=wide?x0:-26,bays=document.getElementById('bays'),map=document.getElementById('map');
 svg.replaceChildren();bays.replaceChildren();uid=0;
 el('defs').innerHTML='<filter id="soft" x="-20%" y="-20%" width="140%" height="150%"><feGaussianBlur stdDeviation="11"/></filter>'+grad('frontL',0,1,'#1b2426',.17)+grad('frontR',1,0,'#1b2426',.17)+grad('backL',0,1,'#fff',.2)+grad('backR',1,0,'#fff',.2);
 let P=[start,wide?48:20];const at=[];
 PROJECTS.forEach((p,i)=>{const last=i==PROJECTS.length-1,L=leg(P,i%2?'l':'r',(i?x1-x0:x1-start)/C+(last?40:0),w,i%2?'back':'front',!i,last);DRAW[p.draw](L,p);L.fold();at.push(P[1]);P=L.end;});
 const H=P[1]+w+30;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);const k=svg.clientWidth/W;svg.style.height=H*k+'px';document.body.style.setProperty('--k',Math.min(1,k).toFixed(3));
 PROJECTS.forEach((p,i)=>{const b=document.createElement('a');b.className='bay '+(i%2?'left':'right');b.href='#'+p.id;b.id=p.id;b.innerHTML=`<small>${p.name}</small><b>${p.q.join('<br>')}</b><i>${p.a}</i>`;b.style.top=(i?at[i]+18:wide?15:2)*k+'px';bays.append(b);});
 map.innerHTML=PROJECTS.map((p,i)=>`<a href="#${p.id}" class="${i%2?'back':'front'}"><b>${p.short}</b><span>${p.name}</span></a>`).join('');
}
build();addEventListener('resize',build);document.fonts?.ready.then(build);
if(!ONLY)new IntersectionObserver(e=>document.body.classList.toggle('on',!e[0].isIntersecting)).observe(document.querySelector('.me'));
