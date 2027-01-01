// 첫 화면의 그림을 여러 겹으로 쌓는다. 겹의 자리와 움직임은 assets/gallery.css 의 「그림마다 다른 움직임」, 언제 움직일지는 assets/gallery.js 가 정한다.
// pic(파일, 너비, 높이): 언어와 판 번호까지 붙인 그림 태그. 여기에 없는 프로젝트는 그림 한 장을 그대로 쓴다
export const STAGE={
  // 공시 더미에서 한 장이 빠져나와 주황 줄이 그어진다
  'open-proxy':pic=>`<div class="pack">${pic('files-low',850,588)}<div class="slip">${pic('files-page',850,588)}${pic('files-mark',850,588)}</div>${pic('files-top',850,588)}</div>`,
  // 배가 떠났다가 돌아온다
  'world-export':(pic,p)=>`<div class="sail"><svg class="wake" viewBox="0 0 400 231" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true"><path stroke-width="3" d="M352 46 96 194M372 82 150 210"/><path stroke-width="2" stroke-dasharray="46 20 90 26" d="M356 62 60 233M330 92 190 173"/></svg>${pic('world-export',...p.size)}</div>`,
  // 차체가 들리고 배터리와 바퀴가 내려온다
  'industry-dive':pic=>`<div class="auto">${['low','mid','near','shell'].map(n=>pic('car-'+n,940,678)).join('')}</div>`,
  // 필름 두 줄이 서로 반대로 흐른다. 다섯 칸이 되풀이되는 조각을 셋씩 이어, 한 주기만큼 흘러도 끝이 보이지 않는다
  'industry-in-a-minute':pic=>[['back',653],['front',619]].map(([n,h])=>`<div class="run ${n}"><div>${pic('film-'+n,685,h).repeat(3)}</div></div>`).join(''),
  // 위젯의 열차가 D-14 부터 당일까지 하루씩 다가온다
  'market-calendar':(pic,p)=>`<div class="tel">${pic('market-calendar',...p.size)}<div class="pane">${pic('widget-days',400,2175)}</div></div>`,
  // 여섯 판이 뒤에서부터 하나씩 튀어 오른다
  'design-systems':pic=>`<div class="desk">${[['slate',273],['onyx',287],['cloud',247,360],['sage',264,360],['paper',293,394],['pearl',260,361]].map(([n,h,w=395])=>pic('ds-'+n,w,h)).join('')}</div>`,
};
