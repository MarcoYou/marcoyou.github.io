// World Export 페이지. 글은 L('한국어','English')로 나란히 적는다
import {facing,row,count,wall,change} from '../lib/charts.mjs';
const REPORT='https://securities.miraeasset.com/bbs/maildownload/20261113152451753_156',DART='https://dart.fss.or.kr/dsaf001/main.do?rcpNo=';
// 2022년 1분기부터 2026년 3분기까지 분기별. 수출은 백만 달러(무역협회 공개 통계, 2026년 12월 조회), 매출은 공시(고려아연과 SK하이닉스는 조 원, 나머지는 억 원)
const chips=[17631,17770,15575,10801,8844,9679,11045,13326,15479,17666,18766,20108,16186,21329,25411,31687,48682,74822,98705],hynix=[12.2,13.8,11,7.7,5.1,7.3,9.1,11.3,12.4,16.4,17.6,19.8,17.6,22.2,24.4,32.8,52.6,79.3,104.6];
const silver=[418.3,348.8,378.4,387,341.9,382.2,428.1,434.7,383.8,438.2,522.8,509.3,484.6,535.2,681.7,726.7,1168.2,1353.6,1221.6],zinc=[275.6,497.9,326.2,551.8,401.2,394.6,300.1,326.8,278.2,230.6,221.5,270.6,176.2,202.1,247.8,345.1,322.4,252.7,251.2],lead=[124.6,148.2,118.5,225.7,133.7,145.4,161.8,206.8,138.5,120,128.1,130.7,144.5,102.1,124.1,128.1,162.6,142.7,118.4],koreazinc=[2.66,2.86,2.75,2.97,2.53,2.47,2.3,2.42,2.38,3.06,3.21,3.42,3.84,3.83,4.16,4.78,6.08,6.38,6.1];
const miryang=[0,4,12.1,22.1,27.9,42.1,45,46.7,53.2,59.1,65.1,78.3,81.7,101.3,111.6,114.1,135.8,158.5,156.6],wonju=[62.2,64.7,50.7,51.3,54.4,64.8,64.8,71.2,75.3,95.4,88.3,99.1,103.5,119.2,100.2,108.1,107.4,134.3,126.8],iksan=[27.5,29.5,24,27.2,18.1,19.9,30.2,26.8,28.1,37.5,34.8,39,30.5,35.5,35.4,23.6,26.3,36.1,28.5],samyang=[2022,2553,2115,2400,2456,2854,3352,3267,3857,4244,4390,4789,5290,5531,6320,6377,7144,7703,7918];
const transformers=[9.4,16.4,25.3,29.6,41.5,58.6,80.6,102,96.2,150,133.2,154.6,103,90.6,84.1,71.2,58.6,62.1,46.7],cheryong=[96,131,250,384,304,460,418,658,650,776,694,508,502,604,698,437,347,356,380];

export default ({L,tab})=>{
  const out=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> ${tab}</span></a>`,src=(...x)=>`<p class="src">${x.join('')}</p>`;
  const page=(...p)=>out(`${REPORT}#page=${p[0]}`,L(`보고서 ${p.join(', ')}쪽`,`Report, ${p[1]?'pp':'p'}. ${p.join(p[1]-p[0]===1?'–':', ')}`));
  const ticks={0:L('22년','2022'),4:L('23년','2023'),8:L('24년','2024'),12:L('25년','2025'),16:L('26년','2026'),18:L('3분기','3Q')};
  // 수출과 매출을 맞댄 네 가지 사례
  const KITA='https://stat.kita.net/stat/kts/',item=(...hs)=>out(KITA+'pum/ItemImpExpList.screen',L('무역협회 품목 수출 ','KITA exports by item, ')+'HS '+hs.join(', ')),filed=(no,ko,en)=>out(DART+no,L(ko+' 분기보고서',en+' quarterly report'));
  const cases=[
    {id:'hynix',tab:L('SK하이닉스','SK hynix'),a:L('메모리 반도체 수출','Memory chip exports'),au:L('억 달러','USD bn'),b:L('SK하이닉스 매출','SK hynix sales'),bu:L('조 원','KRW tn'),up:[chips],down:hynix,marks:{14:[L('254','25.4'),'24.4'],18:[L('987','98.7'),'104.6']},
      say:L('1년 사이 수출 3.9배, 매출 4.3배','Exports\u00a0×3.9, sales\u00a0×4.3 in\u00a0a\u00a0year'),
      cap:L('<b>품목 하나.</b> 매출 전부가 메모리 한 품목에 이어집니다. 2023년의 불황도 지금의 호황도 위아래가 같은 모양입니다.','<b>One item.</b> All of its sales link to one item, memory. The slump of 2023 and the boom of today have the same shape above and below.'),
      src:[item('8542.32'),filed('20261116001715','SK하이닉스','SK hynix'),page(32,33)]},
    {id:'zinc',tab:L('고려아연','Korea Zinc'),a:L('은, 아연, 연 수출','Silver, zinc and lead exports'),au:L('억 달러','USD bn'),b:L('고려아연 매출','Korea Zinc sales'),bu:L('조 원','KRW tn'),up:[lead,zinc,silver],parts:[L('은','Silver'),L('아연','Zinc'),L('연','Lead')],down:koreazinc,marks:{14:[L('10.5','1.05'),'4.2'],18:[L('15.9','1.59'),'6.1']},
      say:L('1년 사이 수출 51.0%, 매출 46.3% 증가','Exports\u00a0+51.0%, sales\u00a0+46.3% in\u00a0a\u00a0year'),
      cap:L('<b>품목 셋.</b> 제련해서 파는 은, 아연, 연의 수출을 더합니다. 1년 사이 늘어난 몫은 모두 은입니다.','<b>Three items.</b> Exports of the silver, zinc and lead that it smelts are added up. All of the growth in the past year is silver.'),
      src:[item('7106.91','7901.11','7901.12','7801.10'),filed('20261116000994','고려아연','Korea Zinc'),page(34)]},
    {id:'ramen',tab:L('삼양식품','Samyang'),a:L('공장이 있는 세 도시의 라면 수출','Ramen exports from three cities'),au:L('백만 달러','USD mn'),b:L('삼양식품 매출','Samyang Foods sales'),bu:L('억 원','KRW bn'),up:[iksan,wonju,miryang],parts:[L('밀양','Miryang'),L('원주','Wonju'),L('익산','Iksan')],down:samyang,marks:{14:['247',L('6,320','632')],18:['312',L('7,918','792')]},
      say:L('1년 사이 수출 26.1%, 매출 25.3% 증가','Exports\u00a0+26.1%, sales\u00a0+25.3% in\u00a0a\u00a0year'),
      cap:L('<b>공장 세 곳.</b> 전국의 라면 수출에서 삼양식품 공장이 있는 밀양, 원주, 익산의 몫만 골라 더합니다. 밀양은 2022년 5월부터 수출이 잡혔고, 지금은 셋 가운데 가장 큽니다.','<b>Three plants.</b> Of Korea’s ramen exports, this adds up only what left Miryang, Wonju and Iksan, where Samyang has its plants. Miryang first appears in May 2022 and is now the largest of the three.'),
      src:[out(KITA+'prod/ProdWholeList.screen',L('무역협회 지자체 수출 HS 1902.30','KITA exports by city, HS 1902.30')),filed('20261116001082','삼양식품','Samyang Foods'),page(33)]},
    {id:'power',tab:L('제룡전기','Cheryong'),a:L('소형 변압기 수출','Small transformer exports'),au:L('백만 달러','USD mn'),b:L('제룡전기 매출','Cheryong Electric sales'),bu:L('억 원','KRW bn'),up:[transformers],down:cheryong,marks:{14:['84.1',L('698','69.8')],18:['46.7',L('380','38.0')]},
      say:L('1년 사이 수출 44.5%, 매출 45.5% 감소','Exports\u00a0−44.5%, sales\u00a0−45.5% in\u00a0a\u00a0year'),
      cap:L('<b>덜 알려진 기업.</b> 대전 공장 한 곳에서 변압기를 만들고, 2026년 3분기까지 매출의 83.6%가 수출입니다. 늘 때뿐 아니라 줄 때도 수출과 함께 움직입니다.','<b>A lesser-known company.</b> It makes transformers at one plant in Daejeon, and exports were 83.6% of its sales in the first nine months of 2026. The two move together on the way down as well as up.'),
      src:[item('8504.21'),filed('20261112000148','제룡전기','Cheryong Electric'),page(36)]}];
  const face=c=>`<figure class="fc c-${c.id}"><p class="ft"><b>${c.parts?'':'<i></i>'}${c.a}</b>${c.parts?`<span class="lg">${c.parts.map((t,i)=>`<i class="p${i+1}"></i>${t}`).join('')}</span>`:''}<span>${c.au}</span></p>
${facing({up:c.up,down:c.down,ticks,marks:c.marks,say:`${c.a} ${c.marks[14][0]}, ${c.marks[18][0]} ${c.au}. ${c.b} ${c.marks[14][1]}, ${c.marks[18][1]} ${c.bu}. ${L('2025년 3분기와 2026년 3분기','3Q25 and 3Q26')}`,under:`<b><i class="on"></i>${c.b}</b><span>${c.bu}</span>`,peak:L('고점 = 100','Peak = 100')})}
<figcaption><p class="say">${c.say}</p><p class="cap">${c.cap}</p>${src(...c.src)}</figcaption></figure>`;
  const held=[[3,'19.9%','32.8%','−38.5%','0.65'],[6,'18.9%','33.1%','−38.1%','0.62'],[12,'17.2%','32.6%','−37.4%','0.58']],swap=i=>held.map(x=>`<i class="h${x[0]}">${x[i]}</i>`).join('');
  // 사업보고서 원문에서 찾은 제품과 이어진 수출 품목
  const read=[
    ['HPSP','20260319000776',L('당사는 반도체 전공정(Front-End)에서 <mark>고압 수소 어닐링 장비</mark>의 연구개발, 제조 및 판매를 전문으로 하고 있습니다.','We develop, make and sell <mark><span class="nw">high-pressure</span> hydrogen annealing equipment</mark> for front-end chipmaking.'),'8486.20',L('반도체 제조 장비','Chipmaking machines')],
    [L('LG에너지솔루션','LG Energy Solution'),'20260312000217',L('<mark>EV용 배터리, ESS용 배터리, 소형 Application용 배터리</mark> 등','<mark>Batteries for EVs, energy storage and small devices</mark>, and others'),'8507.60',L('리튬이온 배터리','Lithium-ion batteries')],
    [L('삼양식품','Samyang Foods'),'20260318001082',L('<mark>봉지면, 용기면</mark>, 스낵류 등','<mark>Packet and cup noodles</mark>, snacks and other foods'),'1902.30',L('라면','Instant noodles')]];
  return {
  word:'t-we',h1:'World <br>Export',
  text:L('제품 이름을 읽고 수출 품목에 잇는 일은 AI가, 규칙과 판단은 제가 맡습니다.','AI reads the product names and links them to export items. The rules and the judgement are mine.'),
  about:L('AI로 무역 데이터를 기업 실적 데이터로 바꾸고, 그 결과를 펀더멘털 분석과 시스테마틱 전략에 씁니다.','AI turns trade data into company results, which I use in fundamental analysis and systematic strategies.'),
  main:`<section id="convert">
<div class="hd"><h2>${L('변환','Convert')}</h2><fieldset class="sw four"><legend class="sr">${L('기업 고르기','Choose a company')}</legend>${cases.map((c,i)=>`<label><input type="radio" name="case" id="case-${c.id}"${i?'':' checked'}><span>${c.tab}</span></label>`).join('')}</fieldset></div>
<div class="fh"><p class="ld">${L('수출통계는 한 달에 세 번, 기업 실적은 분기가 끝나고 한 달쯤 뒤에 나옵니다. 그래서 제품을 수출 품목에 이어 두면 매출의 방향을 먼저 봅니다. 품목 하나로 맞는 기업도 있고, 품목을 더하거나 공장이 있는 도시로 좁혀야 맞는 기업도 있습니다.','Export data comes out three times a month, company results about a month after the quarter ends. So once products are linked to export items, you see first where sales are heading. For some companies one item is enough. Others need several items added up, or only the cities where they have plants.')}</p>
<fieldset class="sw"><legend class="sr">${L('차트 보기','Chart view')}</legend>${[['open',L('펼쳐 보기','Mirrored')],['shut',L('합쳐 보기','Overlaid')]].map(([k,t],i)=>`<label><input type="radio" name="fold" id="fold-${k}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</fieldset></div>
<div class="cs">
${cases.map(face).join('\n')}
</div>
</section>
<section id="mapping">
<h2>${L('연결','Link')}</h2>
<p class="ld">${L('사업보고서에서 제품 이름을 찾아 수출 품목에 잇습니다. 한 건은 금방이지만 기업 310곳의 11년 치는 3,022건입니다. 그래서 AI에게 맡겼습니다.','Product names in annual reports have to be linked to export items. One report is quick, but 310 companies over 11 years come to 3,022 reports. So I gave the work to AI.')}</p>
<ul class="dc">
${read.map(([who,no,text,hs,item])=>`<li><a href="${DART}${no}" target="_blank" rel="noopener noreferrer"><span><b>${who}</b>${L('2025 사업보고서','Annual report 2025')}</span><q>${text}</q><span class="sr"> ${tab}</span></a><div class="tg"><span>HS ${hs}</span><span>${item}</span></div></li>`).join('\n')}
</ul>
${wall({all:3022,cols:106,id:'one',cls:'wd',say:L('네모 하나가 사업보고서 한 건, 모두 3,022건','One square for each annual report, 3,022 in all')})}${wall({all:3022,cols:64,id:'two',cls:'sm'})}
<dl class="fx">
<div><dt>3,022</dt><dd>${L('읽은 사업보고서','annual reports read')}</dd></div>
<div><dt>15,716</dt><dd>${L('찾은 제품 이름','product names found')}</dd></div>
<div><dt>189</dt><dd>${L('수출 품목 113개에 이은 기업','companies linked to 113 export items')}</dd></div>
<div><dt>${L('약 100억','c. 10 bn')}</dt><dd>${L('AI가 읽고 쓴 토큰','tokens read and written by AI')}</dd></div>
</dl>
<div class="be"><p>${L('AI가 같은 실수를 되풀이하지 않게 규칙 284개와 자동 검사를 붙였습니다.','I added 284 rules and automatic checks so that AI does not repeat its mistakes.')}</p><dl>${change(L('표본 정확도','Accuracy on a sample'),'85%','95%')}${change(L('같은 검증에 쓴 토큰','Tokens for the same check'),L('93만','930k'),L('41만','410k'))}</dl></div>
${src(page(8),page(11,12))}
</section>
<section>
<h2>${L('활용','Use')}</h2>
<div class="two">
<div class="pn2"><h3>${L('펀더멘털','Fundamental')}</h3><p>${L('실적 발표 전에 매출의 방향을 봅니다.','See which way revenue is heading before the results.')}</p>
${count({all:33,on:28,cols:11,say:L('33개사 가운데 28곳 일치','28 of 33 companies')})}
<p class="cap">${L('2026년 3분기 실적을 먼저 낸 33개사 가운데 <b>28곳</b>에서 수출과 매출이 같은 방향으로 움직였습니다.','Exports and revenue moved the same way at <b>28</b> of the first 33 companies to report 3Q26.')}</p>
<table><caption class="sr">${L('전년 대비 증감률','Change, year on year')}</caption><thead><tr><th scope="col">${L('전년 대비','Year on year')}</th><th scope="col">${L('품목 수출','Exports')}</th><th scope="col">${L('실제 매출','Revenue')}</th></tr></thead><tbody>${[[L('SK하이닉스','SK hynix'),'311.7','327.9'],[L('고려아연','Korea Zinc'),'43.1','46.3'],[L('세아제강','SeAH Steel'),'43.1','43.8']].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>+${b}%</td><td>+${c}%</td></tr>`).join('')}</tbody></table>
<p class="cap">${L('품목 수출은 제품별 매출 비중으로 가중 평균한 증가율입니다. 매출 증가율과의 오차는 중앙값 13%p입니다.','Export growth is weighted by each company’s product mix. The median gap to revenue growth is 13 percentage points.')}</p>
${src(page(40))}</div>
<div class="pn2 k" id="study"><h3>${L('시스테마틱','Systematic')}</h3><p>${L('수출 증가율이 높은 품목의 기업을 매달 담습니다.','Each month, the strategy buys the companies behind the fastest-growing export items.')}</p>
<fieldset class="sw"><legend class="sr">${L('보유 기간','Holding period')}</legend>${held.map(([m],i)=>`<label><input type="radio" name="hold" id="hold-${m}"${i?'':' checked'}><span>${L(`${m}개월`,`${m} months`)}</span></label>`).join('')}</fieldset>
<p class="cap up">${L('연복리 수익률','Annualised return')}</p>
${row({name:L('수출 모멘텀','Export momentum'),value:19.9,max:20,text:swap(1),hot:true,cls:'grow'})}
${row({name:L('시장','Market'),value:10.7,max:20,text:'10.7%'})}
<table><caption class="sr">${L('위험과 성과','Risk and return')}</caption><thead><tr><th scope="col"><span class="sr">${L('지표','Measure')}</span></th><th scope="col">${L('수출 모멘텀','Momentum')}</th><th scope="col">${L('시장','Market')}</th></tr></thead><tbody>${[[L('변동성','Volatility'),2,'27.5%'],[L('최대 낙폭','Max drawdown'),3,'−34.5%'],[L('샤프비율','Sharpe ratio'),4,'0.43']].map(([a,i,c])=>`<tr><th scope="row">${a}</th><td>${swap(i)}</td><td>${c}</td></tr>`).join('')}</tbody></table>
<p class="cap">${L('코스피 116종목, 2017년 4월~2026년 10월. 배당 제외, 거래비용 차감 전 백테스트입니다.','116 KOSPI stocks, April 2017 to October 2026. Backtest, excluding dividends and before trading costs.')}</p>
${src(page(47,51))}</div>
</div>
<div class="ru"><h3>${L('시스테마틱 전략의 규칙','Rules of the systematic strategy')}</h3>
<dl>${[[L('신호','Signal'),L('품목군별 3개월 누적 수출 증가율','Three-month export growth of each item group')],[L('편입','Selection'),L('코스피 116종목 가운데 신호 상위 35%','Top 35% by signal among 116 KOSPI stocks')],[L('보유','Holding'),L('매달 16일 편성, 3개월 보유','Formed on the 16th of each month, held for three months')],[L('비중','Weights'),L('시가총액 기준, 종목당 최대 20%','By market value, at most 20% per stock')]].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
<p class="cap">${L('거래비용을 편도 20bp로 가정하면 롱숏 전략의 수익률은 연\u00a0약\u00a01.0%p 낮아집니다.','Assuming trading costs of 20 bp each way, the long-short version loses about 1.0 percentage point a year.')}</p>
${src(page(43))}</div>
</section>
<section>
<h2>${L('검증','Test')}</h2>
<p class="ld">${L('반도체 호황 덕분은 아니었을까요? 전략이 담은 업종은 해마다 바뀌었고, 반도체 랠리 이전에도 시장을 앞섰습니다.','Was it only the chip boom? The strategy’s sectors changed from year to year, and it beat the market even before the rally.')}</p>
<div class="two">
<div class="yr"><h3>${L('편입 업종의 비중','Sector weights')}</h3>
${[[L('2017–18년','2017–18'),L('반도체','Chips'),40,L('약 40%','c. 40%')],[L('2019년','2019'),L('반도체','Chips'),1,'1%'],[L('2020년','2020'),L('제약·바이오','Biopharma'),35,'35%'],[L('2023년','2023'),L('2차전지','Batteries'),28,'28%'],['',L('완성차','Cars'),28,'28%'],[L('2024년~','2024–'),L('반도체','Chips'),40,L('약 40%','c. 40%')]].map(([y,k,v,t])=>row({name:`<em>${y}</em>${k.replace('·','<span class="dot">·</span>')}`,value:v,max:44,text:t})).join('\n')}</div>
<div><h3>${L('반도체 랠리 이전의 연복리 수익률','Annualised return before the chip rally')}</h3>
${row({name:L('수출 모멘텀','Export momentum'),value:10.7,max:12,text:'10.7%',hot:true})}
${row({name:L('시장','Market'),value:2.7,max:12,text:'2.7%'})}
<p class="cap">${L('2017년 4월~2025년 5월. 전체 기간에서 시장 민감도를 조정한 초과수익은 연 <b>7.9%</b>, t값은 2.82입니다(p값 0.005, <span class="nw">Newey-West</span> 12개월).','April 2017 to May 2025. Over the full period, the excess return after adjusting for market beta is <b>7.9%</b> a year, with a <span class="nw">t-statistic</span> of 2.82 (p = 0.005, <span class="nw">Newey-West</span>, 12 months).')}</p></div>
</div>
${src(page(52,54))}
</section>
<section id="sales">
<h2>${L('추정','Estimate')}</h2>
<p class="ld">${L('방향을 넘어 매출액까지 맞혀 봅니다. 실제 매출과의 평균 오차이며, 낮을수록 정확합니다.','Next comes the amount, not only the direction. The bars show the mean error against actual revenue, so lower is better.')}</p>
<div class="two">
<div><h3>${L('화낙, 중국 로봇 매출','FANUC, robot sales in China')}</h3>
${row({name:L('직전 분기 그대로','Last quarter, unchanged'),value:17.6,max:20,text:'17.6%'})}
${row({name:L('일본의 전체 수출','All exports from Japan'),value:18.5,max:20,text:'18.5%'})}
${row({name:L('일본의 중국행 수출','Japan’s exports to China'),value:7.27,max:20,text:'7.3%',hot:true})}
<p class="cap">${L('수출 목적지를 나누자 오차가 절반 아래로 줄었습니다. 2023년부터 15개 분기입니다.','Splitting exports by destination cut the error by more than half over the 15 quarters since 2023.')}</p>
${src(out('https://www.fanuc.co.jp/en/ir/announce/pdf/2026/reference202609_e.pdf#page=26',L('화낙 실적 자료 26쪽','FANUC results, p. 26')),out('https://www.e-stat.go.jp/en/stat-search/files?toukei=00350300&tstat=000001013144',L('일본 무역통계','Trade Statistics of Japan')))}</div>
<div><h3>${L('마이크론, D램 매출','Micron, DRAM revenue')}</h3>
${row({name:L('직전 분기 그대로','Last quarter, unchanged'),value:16.37,max:20,text:'16.4%'})}
${row({name:L('일본의 메모리 수출','Japan’s memory exports'),value:14.09,max:20,text:'14.1%',hot:true})}
${row({name:L('대만 수입까지 결합','Plus Taiwan’s imports'),value:16.45,max:20,text:'16.5%'})}
<p class="cap">${L('대만 수입까지 더하자 오차가 커져 이 방식은 보류했습니다. 일본 수출만 쓴 방식도 28개 분기 결과라 더 지켜봐야 합니다.','Adding Taiwan’s imports made the error larger, so that version is on hold. The gain from Japan’s exports rests on 28 quarters and needs more time.')}</p>
${src(out('https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm',L('마이크론 연차보고서','Micron annual report')),out('https://www.e-stat.go.jp/en/stat-search/files?toukei=00350300&tstat=000001013144',L('일본 무역통계','Trade Statistics of Japan')),out('https://publicinfo.trade.gov.tw/cuswebo/FSC3000C?table=FSC3010F',L('대만 무역통계','Trade Statistics of Taiwan')))}</div>
</div>
</section>
<section>
<h2>${L('확장','Extend')}</h2>
<p class="ld">${L('2026년 12월에는 기업 390곳, 품목 199개로 넓혔습니다. 같은 기계 수출도 제품으로 나누면 볼 기업이 달라집니다.','In December 2026 the map grew to 390 companies and 199 items. Split by product, the same machinery exports point to different companies.')}</p>
<ul class="mp">
${[[L('고속전철','High-speed trains'),L('현대로템','Hyundai Rotem'),'https://www.hyundai-rotem.co.kr/ko/business/rail/details.do?productNm=%EA%B3%A0%EC%86%8D%EC%A0%84%EC%B2%A0'],[L('콘덴싱 보일러','Condensing boilers'),L('경동나비엔','KyungDong Navien'),'https://www.kdnavien.co.kr/ko/business/environment/boiler'],[L('농업용 트랙터','Farm tractors'),L('대동','Daedong'),'https://www.daedong-kioti.com/introduce/kioti']].map(([a,b,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer"><span>${a}</span><i aria-hidden="true"></i><b>${b}</b><span class="sr"> ${tab}</span></a></li>`).join('\n')}
</ul>
<div class="hdd" id="share"><h3>${L('하드디스크 출하 용량의 제조사별 비중','Share of hard disk capacity shipped, by maker')}</h3><p class="cap">${L('통계만으로 제조사를 나눌 수 없어 각 사의 발표를 더했습니다. 2026년 3분기입니다.','Trade data cannot tell the makers apart, so I added what each one reports. Figures for 3Q26.')}</p>
${row({name:'Western Digital',value:47,max:50,text:'47.0%'})}
${row({name:'Seagate',value:41.7,max:50,text:'41.7%'})}
${row({name:L('도시바','Toshiba'),value:11.3,max:50,text:'11.3%'})}
${src(out('https://investor.wdc.com/static-files/0c54ec27-0e0d-46b1-a56b-2c72b02815ff#page=5',L('WD 발표 5쪽','WD, p. 5')),out('https://s24.q4cdn.com/101481333/files/content_files/STX-US-CORRECTED-TRANSCRIPT-Seagate-Technology-Holdings-PlcSTXUS-Q1-2027-Earnings-Call-27-ET-PM-26-10-2026-2026-10-26-0.pdf#page=6',L('시게이트 발표 6쪽','Seagate, p. 6')),out('https://www.forbes.com/sites/tomcoughlin/2026/11/10/third-quarter-2026-hard-disk-drive-industry-update/',L('Coughlin 시장 조사','Coughlin market survey')))}</div>
<a class="tg on go" href="${REPORT}" target="_blank" rel="noopener noreferrer"><span>PDF</span><span>${L('Agentic Quant 보고서','Agentic Quant, the report (Korean)')}<span class="sr"> ${tab}</span></span></a>
</section>`};
};
