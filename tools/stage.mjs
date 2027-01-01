// 첫 화면의 그림을 여러 겹으로 쌓는다. 겹의 자리와 움직임은 assets/gallery.css 의 「그림마다 다른 움직임」, 언제 움직일지는 assets/gallery.js 가 정한다.
import {orb} from './orb.mjs';
// pic(파일, 너비, 높이): 언어와 판 번호까지 붙인 그림 태그. 여기에 없는 프로젝트는 그림 한 장을 그대로 쓴다
// 배의 물결. 배 그림의 자(너비 1000)로 그린다: a 는 뱃머리 쪽, b 는 보는 사람 쪽, 원점은 배 뒤 오른쪽 모서리
const sp=(a,b)=>`${Math.round(190+.866*(a+b))} ${Math.round(672+.5*(b-a))}`;
// 잔물결 한 줄: a0 에서 a1 까지, 처음 b0 에서 끝 b1 로 벌어지며 마루 높이 h 로 넘실댄다
const swell=(a0,a1,b0,b1,l,h)=>{const n=Math.max(1,Math.round(Math.abs(a1-a0)/l)),q=i=>[a0+(a1-a0)*i/n,b0+(b1-b0)*i/n];let d='M'+sp(...q(0));for(let i=0;i<n;i++){const[x,y]=q(i+.5);d+=(i?'T':`Q${sp(x,y+h)} `)+sp(...q(i+1))}return d};
// 뱃머리에서 갈라져 뒤로 번지는 물마루, 선체를 따라 이는 흰 물거품, 배가 지나간 자리
const WAKE=`<svg class="wake" viewBox="-900 -50 2000 1250" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path stroke-width="17" d="M${sp(-16,-206)} ${sp(-16,-6)}Q${sp(-10,13)} ${sp(14,13)}L${sp(772,13)}Q916 268 956 176L994 70"/><g stroke-width="11"><path stroke-dasharray="330 30" d="${swell(868,-60,44,104,116,15)}"/><path stroke-dasharray="236 34 180 30" d="${swell(730,-190,92,210,116,17)}"/><path stroke-dasharray="150 30" d="${swell(560,-240,160,318,116,17)}"/><path stroke-dasharray="236 34 180 30" d="${swell(900,60,-200,-430,116,15)}"/></g><g stroke-width="12"><path stroke-dasharray="210 30" d="${swell(-40,-880,-196,-276,120,18)}"/><path stroke-dasharray="330 30" d="${swell(-44,-880,-136,-164,120,16)}"/><path stroke-dasharray="236 34 180 30" d="${swell(-44,-880,-76,-52,120,16)}"/><path stroke-dasharray="210 30" d="${swell(-40,-880,-16,62,120,18)}"/></g></svg>`;
// 바탕의 잔물결: 자리에 머물며 조금씩 밀린다
const SEA=`<svg class="sea" viewBox="0 0 1100 1100" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" aria-hidden="true"><path d="${[[40,200,3],[330,96,3],[90,430,2],[700,92,3],[1000,330,2],[640,960,3],[900,820,3],[300,1050,3],[60,980,2],[1010,600,2],[560,760,2]].map(([x,y,n])=>`M${x} ${y}`+Array.from({length:n},(_,i)=>(i?'t':'q24 -24 ')+'48 -27.7').join('')).join('')}"/></svg>`;
export const STAGE={
  // 떠 있는 AI가 공시 더미에서 한 장을 꺼내, 빛으로 한 줄을 읽으며 칠한다
  'open-proxy':pic=>`<div class="pack">${pic('files-low',850,588)}<div class="slip">${pic('files-page',850,588)}${pic('files-mark',850,588)}</div>${pic('files-top',850,588)}${orb(pic)}</div>`,
  // 배가 떠났다가 돌아온다. 물결은 배 아래에 깔고, 바탕이 뒤집힐 때만 보인다
  'world-export':(pic,p)=>`${SEA}<div class="sail">${WAKE}${pic('world-export',...p.size)}</div>`,
  // 차체가 들리고 배터리와 바퀴가 내려온다
  'industry-dive':pic=>`<div class="auto">${['low','mid','near','shell'].map(n=>pic('car-'+n,940,678)).join('')}</div>`,
  // 필름 두 줄이 서로 반대로 흐른다. 다섯 칸이 되풀이되는 조각을 셋씩 이어, 한 주기만큼 흘러도 끝이 보이지 않는다
  'industry-in-a-minute':pic=>[['back',653],['front',619]].map(([n,h])=>`<div class="run ${n}"><div>${pic('film-'+n,685,h).repeat(3)}</div></div>`).join(''),
  // 위젯의 열차가 D-14 부터 당일까지 하루씩 다가온다
  'market-calendar':(pic,p)=>`<div class="tel">${pic('market-calendar',...p.size)}<div class="pane">${pic('widget-days',400,2175)}</div></div>`,
  // 여섯 판이 뒤에서부터 하나씩 튀어 오른다
  'design-systems':pic=>`<div class="desk">${[['slate',273],['onyx',287],['cloud',247,360],['sage',264,360],['paper',293,394],['pearl',260,361]].map(([n,h,w=395])=>pic('ds-'+n,w,h)).join('')}</div>`,
};
