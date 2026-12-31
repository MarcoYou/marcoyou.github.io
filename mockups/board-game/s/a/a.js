{
const $=i=>document.getElementById(i);
const L='https://marcoyou.github.io/projects/';
// 고려아연 2026년 정기주총 결과 공시. 출석 주식 수 기준 찬성률
const vote=[['1-1','연결 및 별도 재무제표 승인의 건','보통',99.8,1,'재무제표'],['1-2','이익배당 승인의 건(보통주 주당 20,000원)','보통',100,1,'이익배당'],['1-3-1','임의적립금의 미처분이익잉여금 전환의 건','보통',99.5,1,'적립금 전환'],['2-1','소수주주에 대한 보호 관련 정관 명문화의 건','특별',100,1,'소수주주 보호'],['2-2','전자주주총회 제도 도입을 위한 정관 변경의 건','특별',100,1,'전자주총'],['2-3','오기 정정의 건','특별',100,1,'오기 정정'],['2-4','독립이사 구성요건 명확화 및 명칭 변경의 건','특별',100,1,'독립이사'],['2-5','이사의 충실의무 도입을 위한 정관 변경의 건','특별',100,1,'충실의무'],['2-6','분기배당 관련 정관 변경의 건','특별',100,1,'분기배당'],['2-7','감사위원 선·해임 시 의결권 제한 관련 정관 변경의 건','특별',100,1,'의결권 제한'],['2-8','분리선출 감사위원 확대를 위한 정관 변경의 건','특별',53.6,0,'감사위원 확대'],['2-9','액면분할 및 액면분할을 위한 정관 변경의 건','특별',53.0,0,'액면분할'],['2-10','신주발행 시 이사의 충실의무 도입을 위한 정관 변경의 건','특별',52.9,0,'신주발행'],['2-11','집행임원제도 도입을 위한 정관 변경의 건','특별',52.9,0,'집행임원제'],['2-12','주주총회 의장 변경을 위한 정관 변경의 건','특별',55.3,0,'의장 변경'],['2-13','이사회 소집 절차 변경을 위한 정관 변경의 건','특별',99.9,1,'이사회 소집'],['3-1-1','이사 5인 선임의 건','보통',62.9,1,'이사 5명 안',1],['3-1-2','이사 6인 선임의 건','보통',52.2,0,'이사 6명 안',1],['4','감사위원회 위원 선임의 건','보통',67.9,1,'감사위원'],['6','이사 보수한도 승인의 건(120억원)','보통',52.9,1,'보수한도'],['7','임원퇴직금 지급 규정 개정 승인의 건','보통',53.7,1,'퇴직금 규정']];
// 관세청 품목별 수출입 실적, 품목번호 854232(메모리). 달러와 kg
const exp=[['2024.12',285753,7444169908],['2025.01',229214,4765687489],['2025.02',253711,4725936715],['2025.03',333625,6694283585],['2025.04',282833,5761054144],['2025.05',341364,7337463885],['2025.06',378329,8230251105],['2025.07',331552,7560781209],['2025.08',325041,8504645011],['2025.09',369663,9345974750],['2025.10',310321,8886616348],['2025.11',306201,10163661372],['2025.12',359384,12636909750],['2026.01',302639,12111963002],['2026.02',287910,15810749933],['2026.03',375384,20759011368],['2026.04',319354,20829752343],['2026.05',326921,24952044634],['2026.06',363886,29039860581],['2026.07',325402,28007194951],['2026.08',359019,33107974864],['2026.09',456710,37589895050],['2026.10',406996,34327932301],['2026.11',415431,40307322034]];
const cal=[['12/31','12월 소비자물가동향','예상 3.1%',93],['12/30','11월 산업활동동향','발표 0.6%',185],['1/1','12월·연간 수출입동향','예상 87.9%',227],['1/3','제120대 의회 출범','',275],['1/5','11월 구인·이직(JOLTS)','',317],['1/6','CES 2027','',358],['1/8','12월 고용보고서','',399],['1/11','JP모건 헬스케어 컨퍼런스','',441],['1/13','12월 소비자물가(CPI)','예상 3.4%',476]];
const n=x=>x.toLocaleString('en-US');
const W=[
{t:'공시',c:'#e6e6e2',dim:'rgba(22,25,26,.2)',cr:'고려아연 주총 결과 공시',cs:'안건별 찬성률',k:'',name:'Open Proxy MCP',q:'과반이 찬성한 안건이 왜 부결됐을까?',
 a:'이사를 6명 뽑자는 안에 52.2%가 찬성했지만 부결됐습니다. 함께 표결한 5명 안이 62.9%로 더 많은 찬성을 받았습니다. 정관 변경안 다섯 건도 절반을 넘겼지만 3분의 2에 못 미쳐 부결됐습니다.',
 src:['고려아연 주총 결과 공시','https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260325800010'],go:'open-proxy/',
 raw:()=>vote.map((v,i)=>`<div class="r ${v[6]?'key':''}" style="--i:${i}"><b>제${v[0]}호</b><em>${v[3].toFixed(1)}%</em><span>${v[1]}</span><i>${v[4]?'가결':'부결'}</i></div>`).join(''),
 res:()=>`<div class="th" style="left:calc(42% + 10px + (58% - 10px - var(--pad))*.5)"><span>절반</span></div><div class="th" style="left:calc(42% + 10px + (58% - 10px - var(--pad))*.6667)"><span>3분의 2</span></div>`+vote.map((v,i)=>`<div class="v ${v[4]?'':'no'} ${v[6]?'key':''}" style="--i:${i};--v:${v[3]/100}"><u>${v[5]}</u><s></s>${v[6]?`<strong>${v[3]}% ${v[4]?'가결':'부결'}</strong>`:''}</div>`).join(''),rows:21},
{t:'수출',c:'#3b3c3c',on:'#fff',cr:'관세청 수출 신고 실적',cs:'메모리 수출액, 늘어난 품목의 예',k:'exp',name:'World Export Data',q:'수출이 늘면 주가도 오를까?',
 a:'수출이 빠르게 늘어난 품목을 찾아, 만드는 기업을 매달 골랐습니다. 2017년 4월부터 2026년 10월까지 모의 운용하니 연 19.9%로 코스피 비교군 10.7%보다 높았습니다. 최대 낙폭은 −38.5%로 비교군 −34.5%보다 깊었습니다. 배당을 제외하고 거래비용을 차감하기 전의 값입니다.',
 src:['「Agentic Quant」 47쪽','https://securities.miraeasset.com/bbs/maildownload/20261113152451753_156#page=47'],go:'world-export/',
 raw:()=>exp.map((v,i)=>`<div class="r" style="--i:${i}"><b>${v[0]}</b><em class="usd">${n(v[2])}</em><span>854232</span><em class="kg">${n(v[1])}</em></div>`).join(''),
 res:()=>exp.map((v,i)=>`<div class="v ${i==23?'last':''}" style="--i:${i};--v:${v[2]/40307322034}"><s style="background:#dcdcd8"></s>${i==0?'<small style="color:#fff">74억 달러</small>':i==23?'<small>403억 달러</small>':''}</div>`).join('')+`<div class="big" style="color:#fff"><em>수출로 고른 주식</em><b>연 19.9%</b><em>코스피 비교군 10.7%</em><em>최대 낙폭 −38.5%</em></div>`,rows:24},
{t:'일정',c:'#e8703a',cr:'발표 일정표',cs:'휴대폰 첫 화면',k:'',name:'Market Calendar Widgets',q:'밤사이 나온 지표를 아침에 볼 수 있을까?',
 a:'오늘 발표와 예상치, 다음 일정까지 남은 날을 휴대폰 첫 화면에 띄웁니다. 밤에 나온 수치는 최대 12시간 남아 출근길에도 보입니다.',
 src:['설치 안내','https://github.com/MarcoYou/market-calendar-widget'],go:'market-calendar/',
 raw:()=>cal.map(v=>`<div class="r cal" data-y="${v[3]}"><b>${v[0]}</b><span>${v[1]} ${v[2]}</span></div>`).join(''),
 res:()=>`<img class="wid" src="widget-light-ko.webp" alt="12월 소비자물가동향이 맨 위에 있고 1월 일정이 노선도처럼 이어지는 위젯"><img class="wid wid2" src="widget-dark-ko.webp" alt="">`,rows:9},
{t:'장비',c:'#a9b6b0',cr:'리노공업 사업보고서',cs:'18초 영상',k:'',name:'Industry in a Minute',q:'휘어진 칩은 어떻게 검사할까?',p:'#d9deda',
 a:'칩이 휘면 닿지 않는 단자가 생깁니다. 그래서 스프링이 든 핀을 하나씩 세워 높이를 맞춥니다. 리노공업이 만드는 테스트 소켓입니다. 이런 영상을 열 편 만들었습니다.',
 src:['리노공업 사업보고서','https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260318000182'],go:'industry-in-a-minute/',
 raw:()=>`<p class="txt">당사는 전량 수입에 의존하던 검사용 PROBE(SPRING CONTACT PROBE:LEENO PIN)와 반도체 검사용 소켓(IC TEST SOCKET)을 자체브랜드로 개발하여 제조 및 판매하는 사업과 초음파 진단기 등에 적용되는 의료기기 부품을 제조 및 판매하는 사업 등을 영위하고 있습니다. 또한, 당사가 국내 최초로 개발한 LEENO PIN을 적용한 IC TEST SOCKET은 전기전자 부품과 반도체 칩을 안정적으로 테스트할 수 있는 강점이 있습니다. 2025년도 매출기준으로 반도체(메모리 및 비메모리) 테스트 PACKAGE용 장비의 소모성 부품인 IC TEST SOCKET 류는 전체 매출대비 65.48%(2,439억원 : 해외수출 2,288억원, 국내 151억원)를 차지하였으며, 반도체나 인쇄회로기판의 전기적 불량여부를 체크하는 소모성 부품인 LEENO PIN 류는 전체 매출대비 23.38%(871억원 : 해외수출 665억원, 국내 206억원)를 차지하였습니다.</p>`,
 res:()=>`<video class="film" src="/assets/spring-ko.mp4" muted loop playsinline autoplay preload="auto" aria-label="휜 칩을 스프링 핀이 떠받치는 영상"></video>`,rows:1},
{t:'제품',c:'#d5d5d1',cr:'갤럭시 Z 폴드8 겉모습',cs:'속과 배터리 두 개',k:'',name:'Industry Dive',q:'휴대폰을 접으면 배터리도 접힐까?',
 a:'접히지 않습니다. 접히는 선 양쪽에 납작한 배터리가 하나씩 있습니다. 라벨에 적힌 제조사를 공시에서 따라가면 일본 TDK에 닿습니다.',
 src:['TDK 유가증권보고서 53쪽','https://www.tdk.com/system/files/ir_library_report_pdf_T130_en.pdf#page=53'],go:'industry-dive/',
 raw:()=>`<div class="fbox"><img class="fold" src="exterior.webp" alt="접히는 휴대폰의 겉모습"></div>`,res:()=>`<div class="fbox"><img class="fold" src="interior.webp" alt="같은 휴대폰의 속. 접히는 선 양쪽에 배터리가 하나씩 있다"><span class="pin" style="left:29.5%;top:44%;--l:32cqh"><b>배터리</b></span><span class="pin" style="left:61%;top:60%;--l:34cqh"><b>배터리</b></span></div>`,rows:1},
];
const st=$('stage'),raw=$('raw'),res=$('res'),still=matchMedia('(prefers-reduced-motion: reduce)');
let x=42,cur=0,raf=0;
const set=v=>{x=Math.max(0,Math.min(100,v));st.style.setProperty('--x',x+'%');$('slide').value=x};
const slide=(to,ms,done)=>{cancelAnimationFrame(raf);if(still.matches){set(to);done&&done();return}const a=x,t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/ms),e=1-(1-k)**4;set(a+(to-a)*e);if(k<1)raf=requestAnimationFrame(f);else done&&done()};raf=requestAnimationFrame(f)};
function place(){const w=W[cur],h=st.clientHeight,cs=getComputedStyle(st),t=parseFloat(cs.getPropertyValue('--t')),b=parseFloat(cs.getPropertyValue('--b'));st.style.setProperty('--rh',(h-t-b)/w.rows+'px');
 const im=res.querySelector('.wid');if(im){const top=im.offsetTop,ih=im.offsetHeight;raw.querySelectorAll('.cal').forEach(e=>{e.style.height='16px';e.style.top=top+ih*e.dataset.y/620-8+'px'})}}
function draw(i){cur=i;const w=W[i];st.className='stage '+w.k;st.style.setProperty('--p',w.p||w.c);st.style.setProperty('--on',w.on||'#16191a');st.style.setProperty('--dim',w.dim||'#16191a');
 raw.innerHTML=`<span class="cap">${w.cr}</span>`+w.raw();res.innerHTML=`<span class="cap">${w.cs}</span>`+w.res();
 const im=res.querySelector('.wid');if(im&&!im.complete)im.onload=place;const v=res.querySelector('video');if(v){v.muted=true;still.matches?v.pause():v.play&&v.play().catch(()=>{})}place();
 [...$('five').children].forEach((b,k)=>{b.setAttribute('aria-selected',k==i);b.tabIndex=k==i?0:-1});
 $('q').textContent=w.q;const nx=W[(i+1)%5];$('talk').innerHTML=`<div><p class="name">${w.name}</p><p class="ans">${w.a}</p></div><dl><div class="go"><a href="${w.src[1]}">${w.src[0]}</a><a href="${L+w.go}">작업 자세히 보기</a></div></dl><button class="next"><small>다음 질문</small>${nx.q}</button>`}
$('five').innerHTML=W.map((w,i)=>`<button role="tab" id="t${i}" style="--c:${w.c}"><span>${w.t}<small>${w.q}</small></span></button>`).join('');
$('five').onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.id.slice(1);if(i==cur){slide(100,260,()=>slide(42,900));return}slide(100,280,()=>{draw(i);slide(42,950)})};
$('talk').addEventListener('click',e=>{if(!e.target.closest('.next'))return;$('q').scrollIntoView({block:'start',behavior:still.matches?'auto':'smooth'});const i=(cur+1)%5;setTimeout(()=>slide(100,220,()=>{draw(i);slide(42,950)}),still.matches?0:420)});
$('five').onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=$('five').children[(cur+d+5)%5];b.focus();b.click()};
let down=null;
st.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY};cancelAnimationFrame(raf);if(e.pointerType=='mouse'){st.setPointerCapture(e.pointerId);move(e)}});
const move=e=>{const r=st.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
st.addEventListener('pointermove',e=>{if(!down)return;if(e.pointerType!='mouse'&&Math.abs(e.clientX-down.x)<4)return;move(e)});
for(const k of['pointerup','pointercancel'])st.addEventListener(k,()=>down=null);
$('slide').oninput=e=>set(+e.target.value);
new ResizeObserver(place).observe(st);
const log=[['12.31','<a href="https://marcoyou.github.io/projects/industry-in-a-minute/">산업 영상 10편</a>','한글판과 영문판'],['12.25','<a href="https://marcoyou.github.io/whatsmadeof-site/">WhatsMadeOf</a>','제품과 부품의 구조도. 지금 168종'],['12.23','<a href="https://github.com/MarcoYou/market-calendar-widget">시장 일정 위젯</a>','아이폰과 안드로이드'],['11.16','<a href="https://securities.miraeasset.com/bbs/maildownload/20261113152451753_156">Agentic Quant</a>','보고서. AI로 발굴하는 수출의 알파'],['6.29','<a href="https://securities.miraeasset.com/bbs/board/message/view.do?categoryId=1535&messageId=2338650">ESG × AI</a>','보고서. 기업분석, AI가 도와드릴게요'],['4.12','<a href="https://github.com/MarcoYou/open-proxy-mcp">Open Proxy MCP</a>','첫 공개판'],['3.19','2026 상장사 주총 방어 전략 시나리오','보고서']];
$('log').innerHTML=log.map(l=>`<li><time>${l[0]}</time><div>${l[1]}<p>${l[2]}</p></div></li>`).join('');
draw(+new URLSearchParams(location.search).get('t')||0);set(100);setTimeout(()=>slide(42,1250),350);
// 시안 틀 안에서는 바깥 연결을 틀이 연다
if(parent!==window)document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="https://"]');if(a){e.preventDefault();parent.postMessage({open:a.href},'*')}},true);
}
