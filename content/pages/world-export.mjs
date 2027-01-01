// World Export Data 페이지. 글은 L('한국어','English')로 나란히 적는다
import {columns,row,count,wall,change} from '../lib/charts.mjs';
const REPORT='https://securities.miraeasset.com/bbs/maildownload/20261113152451753_156',DART='https://dart.fss.or.kr/dsaf001/main.do?rcpNo=';
// 2024년 1분기부터 분기별로: 메모리 반도체 수출(HS 8542.32, 십억 달러), SK하이닉스 연결 매출(조 원)
const shipped=[15.479,17.666,18.766,20.108,16.186,21.329,25.411,31.687,48.682,74.822,98.705],earned=[12.4,16.4,17.6,19.8,17.6,22.2,24.4,32.8,52.6,79.3,104.6];

export default ({L,tab})=>{
  const out=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> ${tab}</span></a>`,src=(...x)=>`<p class="src">${x.join('')}</p>`;
  const page=(...p)=>out(`${REPORT}#page=${p[0]}`,L(`보고서 ${p.join(', ')}쪽`,`Report, ${p[1]?'pp':'p'}. ${p.join(p[1]-p[0]===1?'–':', ')}`));
  const ticks={0:L('24년 1분기','1Q24'),4:L('25년','2025'),8:L('26년','2026'),10:L('3분기','3Q')};
  const held=[[3,'19.9%','32.8%','−38.5%','0.65'],[6,'18.9%','33.1%','−38.1%','0.62'],[12,'17.2%','32.6%','−37.4%','0.58']],swap=i=>held.map(x=>`<i class="h${x[0]}">${x[i]}</i>`).join('');
  // 사업보고서 원문에서 찾은 제품과 이어진 수출 품목
  const read=[
    ['HPSP','20260319000776',L('당사는 반도체 전공정(Front-End)에서 <mark>고압 수소 어닐링 장비</mark>의 연구개발, 제조 및 판매를 전문으로 하고 있습니다.','We develop, make and sell <mark><span class="nw">high-pressure</span> hydrogen annealing equipment</mark> for front-end chipmaking.'),'8486.20',L('반도체 제조 장비','Chipmaking machines')],
    [L('LG에너지솔루션','LG Energy Solution'),'20260312000217',L('<mark>EV용 배터리, ESS용 배터리, 소형 Application용 배터리</mark> 등','<mark>Batteries for EVs, energy storage and small devices</mark>, and others'),'8507.60',L('리튬이온 배터리','Lithium-ion batteries')],
    [L('삼양식품','Samyang Foods'),'20260318001082',L('<mark>봉지면, 용기면</mark>, 스낵류 등','<mark>Packet and cup noodles</mark>, snacks and other foods'),'1902.30',L('라면','Instant noodles')]];
  return {
  word:'t-we',h1:'World<br>Export<br>Data',
  text:L('제품 이름을 읽고 수출 품목에 잇는 일은 AI가, 규칙과 판단은 제가 맡습니다.','AI reads the product names and links them to export items. The rules and the judgement are mine.'),
  about:L('AI로 무역 데이터를 기업 실적 데이터로 바꾸고, 그 결과를 펀더멘털 분석과 시스테마틱 전략에 씁니다.','AI turns trade data into company earnings data, which I use in fundamental analysis and systematic strategies.'),
  main:`<section>
<h2>${L('변환','Convert')}</h2>
<p class="ld">${L('수출은 한 달에 세 번 나오고, 기업 실적은 분기가 끝나고 한 달쯤 뒤에 나옵니다. 수출을 실적으로 바꾸면 그만큼 먼저 볼 수 있습니다.','Korea publishes export data three times a month, while company results come about a month after the quarter ends. Convert exports into earnings, and you see them that much sooner.')}</p>
<div class="cvt">
<figure><figcaption><b>${L('메모리 반도체 수출','Memory chip exports')}</b><span>${L('억 달러','USD bn')}</span></figcaption>${columns({data:shipped,ticks,marks:{6:L('254','25.4'),10:L('987','98.7')},say:L('한국의 분기별 메모리 반도체 수출. 2025년 3분기 254억 달러, 2026년 3분기 987억 달러','Korea’s quarterly memory chip exports. 25.4 billion dollars in 3Q25, 98.7 billion in 3Q26')})}</figure>
<div class="lk"><b class="tg on"><span>AI</span></b><span>${L('수출 품목을<br> 기업 제품에 연결','matches exports<br> to products')}</span></div>
<figure><figcaption><b>${L('SK하이닉스 매출','SK hynix revenue')}</b><span>${L('조 원','KRW tn')}</span></figcaption>${columns({data:earned,ticks,marks:{6:'24.4',10:'104.6'},say:L('SK하이닉스 분기 매출. 2025년 3분기 24.4조 원, 2026년 3분기 104.6조 원','SK hynix quarterly revenue. 24.4 trillion won in 3Q25, 104.6 trillion in 3Q26')})}</figure>
</div>
<p class="say">${L('1년 사이 수출은 3.9배, 매출은 4.3배','In a year, exports rose <span class="nw">3.9-fold</span> and revenue <span class="nw">4.3-fold</span>')}</p>
${src(out('https://www.data.go.kr/data/15100475/openapi.do',L('관세청 수출입실적 HS 8542.32','Korea Customs Service, HS 8542.32')),out(DART+'20261116001715',L('SK하이닉스 분기보고서','SK hynix quarterly report')),page(31))}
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
<div><dt>${L('약 100억','10 bn')}</dt><dd>${L('AI가 읽고 쓴 토큰','tokens read and written by AI')}</dd></div>
</dl>
<div class="be"><p>${L('AI가 같은 실수를 되풀이하지 않게 규칙 284개와 자동 검사를 붙였습니다.','I added 284 rules and automatic checks so that AI does not repeat its mistakes.')}</p><dl>${change(L('정확도','Accuracy'),'85%','95%')}${change(L('토큰','Tokens'),L('93만','930k'),L('41만','410k'))}</dl></div>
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
<div class="pn2 k" id="study"><h3>${L('시스테마틱','Systematic')}</h3><p>${L('수출 증가율이 높은 품목의 기업을 매달 담습니다.','Each month, the strategy buys companies with the fastest-growing exports.')}</p>
<fieldset class="sw"><legend class="sr">${L('보유 기간','Holding period')}</legend>${held.map(([m],i)=>`<label><input type="radio" name="hold" id="hold-${m}"${i?'':' checked'}><span>${L(`${m}개월`,`${m} months`)}</span></label>`).join('')}</fieldset>
<p class="cap up">${L('연복리 수익률','Annualised return')}</p>
${row({name:L('수출 모멘텀','Export momentum'),value:19.9,max:20,text:swap(1),hot:true,cls:'grow'})}
${row({name:L('시장','Market'),value:10.7,max:20,text:'10.7%'})}
<table><caption class="sr">${L('위험과 성과','Risk and return')}</caption><thead><tr><th scope="col"><span class="sr">${L('지표','Measure')}</span></th><th scope="col">${L('수출 모멘텀','Momentum')}</th><th scope="col">${L('시장','Market')}</th></tr></thead><tbody>${[[L('변동성','Volatility'),2,'27.5%'],[L('최대 낙폭','Max drawdown'),3,'−34.5%'],[L('샤프 비율','Sharpe ratio'),4,'0.43']].map(([a,i,c])=>`<tr><th scope="row">${a}</th><td>${swap(i)}</td><td>${c}</td></tr>`).join('')}</tbody></table>
<p class="cap">${L('코스피 116종목, 2017년 4월~2026년 10월. 배당 제외, 거래비용 차감 전 백테스트입니다.','116 KOSPI stocks, April 2017 to October 2026. Backtest, excluding dividends and before trading costs.')}</p>
${src(page(47,51))}</div>
</div>
</section>
<section>
<h2>${L('검증','Test')}</h2>
<p class="ld">${L('반도체 호황 덕분은 아니었을까요? 전략이 담은 업종은 해마다 바뀌었고, 반도체 랠리 이전에도 시장을 앞섰습니다.','Was it only the chip boom? The strategy’s sectors changed from year to year, and it beat the market even before the rally.')}</p>
<div class="two">
<div class="yr"><h3>${L('편입 업종의 비중','Sector weights')}</h3>
${[[L('2017–18년','2017–18'),L('반도체','Chips'),40,L('약 40%','c. 40%')],[L('2019년','2019'),L('반도체','Chips'),1,'1%'],[L('2020년','2020'),L('제약·바이오','Pharma'),35,'35%'],[L('2023년','2023'),L('2차전지','Batteries'),28,'28%'],['',L('완성차','Cars'),28,'28%'],[L('2024년~','2024–'),L('반도체','Chips'),40,L('약 40%','c. 40%')]].map(([y,k,v,t])=>row({name:`<em>${y}</em>${k.replace('·','<span class="dot">·</span>')}`,value:v,max:44,text:t})).join('\n')}</div>
<div><h3>${L('반도체 랠리 이전의 연복리 수익률','Annualised return before the chip rally')}</h3>
${row({name:L('수출 모멘텀','Export momentum'),value:10.7,max:12,text:'10.7%',hot:true})}
${row({name:L('시장','Market'),value:2.7,max:12,text:'2.7%'})}
<p class="cap">${L('2017년 4월~2025년 5월. 전체 기간에서 시장 민감도를 조정한 초과수익은 연 <b>7.9%</b>이고, t값은 2.82로 우연이라 보기 어렵습니다.','April 2017 to May 2025. Over the full period, the excess return after adjusting for market beta is <b>7.9%</b> a year. A <span class="nw">t-statistic</span> of 2.82 makes chance unlikely.')}</p></div>
</div>
${src(page(52,54))}
</section>
<section id="sales">
<h2>${L('추정','Estimate')}</h2>
<p class="ld">${L('방향을 넘어 매출액까지 맞혀 봅니다. 실제 매출과의 평균 오차이며, 낮을수록 정확합니다.','Next comes the amount, not only the direction. The bars show the mean error against actual revenue, so lower is better.')}</p>
<div class="two">
<div><h3>${L('화낙, 중국 로봇 매출','FANUC, robot sales in China')}</h3>
${row({name:L('직전 분기 유지','Same as last quarter'),value:17.6,max:20,text:'17.6%'})}
${row({name:L('일본의 전체 수출','All exports from Japan'),value:18.5,max:20,text:'18.5%'})}
${row({name:L('일본의 중국행 수출','Japan’s exports to China'),value:7.27,max:20,text:'7.3%',hot:true})}
<p class="cap">${L('수출 목적지를 나누자 오차가 절반 아래로 줄었습니다. 2023년부터 15개 분기입니다.','Splitting exports by destination cut the error by more than half over the 15 quarters since 2023.')}</p>
${src(out('https://www.fanuc.co.jp/en/ir/announce/pdf/2026/reference202609_e.pdf#page=26',L('화낙 실적 자료 26쪽','FANUC results, p. 26')),out('https://www.e-stat.go.jp/en/stat-search/files?toukei=00350300&tstat=000001013144',L('일본 무역통계','Trade Statistics of Japan')))}</div>
<div><h3>${L('마이크론, D램 매출','Micron, DRAM revenue')}</h3>
${row({name:L('직전 분기 유지','Same as last quarter'),value:16.37,max:20,text:'16.4%'})}
${row({name:L('일본의 메모리 수출','Japan’s memory exports'),value:14.09,max:20,text:'14.1%',hot:true})}
${row({name:L('대만 수입까지 결합','Plus Taiwan’s imports'),value:16.45,max:20,text:'16.5%'})}
<p class="cap">${L('자료를 더하자 오차가 커져 결합안은 보류했습니다. 28개 분기로는 개선이 이어진다고 단정하기 어렵습니다.','Adding more data made the error larger, so the combination is on hold. 28 quarters are not enough to be sure that the gain will last.')}</p>
${src(out('https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm',L('마이크론 연차보고서','Micron annual report')),out('https://www.e-stat.go.jp/en/stat-search/files?toukei=00350300&tstat=000001013144',L('일본 무역통계','Trade Statistics of Japan')),out('https://publicinfo.trade.gov.tw/cuswebo/FSC3000C?table=FSC3010F',L('대만 무역통계','Trade Statistics of Taiwan')))}</div>
</div>
</section>
<section>
<h2>${L('확장','Extend')}</h2>
<p class="ld">${L('2026년 12월에는 기업 390곳, 품목 199개로 넓혔습니다. 같은 기계 수출도 제품으로 나누면 볼 기업이 달라집니다.','In December 2026 the map grew to 390 companies and 199 items. Split by product, the same machinery exports point to different companies.')}</p>
<ul class="mp">
${[[L('고속전철','High-speed trains'),L('현대로템','Hyundai Rotem'),'https://www.hyundai-rotem.co.kr/ko/business/rail/details.do?productNm=%EA%B3%A0%EC%86%8D%EC%A0%84%EC%B2%A0'],[L('콘덴싱 보일러','Condensing boilers'),L('경동나비엔','KyungDong Navien'),'https://www.kdnavien.co.kr/ko/business/environment/boiler'],[L('농업용 트랙터','Farm tractors'),L('대동','Daedong'),'https://www.daedong-kioti.com/introduce/kioti']].map(([a,b,u])=>`<li><a href="${u}" target="_blank" rel="noopener noreferrer"><span>${a}</span><i aria-hidden="true"></i><b>${b}</b><span class="sr"> ${tab}</span></a></li>`).join('\n')}
</ul>
<div class="hdd" id="share"><h3>${L('하드디스크, 제조사별 출하 용량','Hard disk capacity shipped, by maker')}</h3><p class="cap">${L('통계만으로 제조사를 나눌 수 없어 각 사의 발표를 더했습니다. 2026년 3분기입니다.','Trade data cannot tell the makers apart, so I added what each one reports. Figures for 3Q26.')}</p>
${row({name:'Western Digital',value:47,max:50,text:'47.0%'})}
${row({name:'Seagate',value:41.7,max:50,text:'41.7%'})}
${row({name:L('도시바','Toshiba'),value:11.3,max:50,text:'11.3%'})}
${src(out('https://investor.wdc.com/static-files/0c54ec27-0e0d-46b1-a56b-2c72b02815ff#page=5',L('WD 발표 5쪽','WD, p. 5')),out('https://s24.q4cdn.com/101481333/files/content_files/STX-US-CORRECTED-TRANSCRIPT-Seagate-Technology-Holdings-PlcSTXUS-Q1-2027-Earnings-Call-27-ET-PM-26-10-2026-2026-10-26-0.pdf#page=6',L('시게이트 발표 6쪽','Seagate, p. 6')),out('https://www.forbes.com/sites/tomcoughlin/2026/11/10/third-quarter-2026-hard-disk-drive-industry-update/',L('Coughlin 시장 조사','Coughlin market survey')))}</div>
<a class="tg on go" href="${REPORT}" target="_blank" rel="noopener noreferrer"><span>PDF</span><span>${L('Agentic Quant 보고서','Agentic Quant, the report (Korean)')}<span class="sr"> ${tab}</span></span></a>
</section>`};
};
