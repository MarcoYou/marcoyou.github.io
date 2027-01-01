// Open Proxy 페이지. 글은 L('한국어','English')로 나란히 적는다
import {columns,row} from '../lib/charts.mjs';
const DART='https://dart.fss.or.kr/dsaf001/main.do?rcpNo=',GIT='https://github.com/MarcoYou/open-proxy-mcp';
// 주별 누적 인증 키와 영업일 하루 평균 활성 키 (2026.06.29~09.05)
const keys=[242,286,300,310,314,323,346,363,377,380],active=[122,155,157,130,107,127,131,144,160,167];

export default ({L,tab,img,video})=>{
  const out=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> ${tab}</span></a>`,src=(...x)=>`<p class="src">${x.join('')}</p>`;
  // 질문, 공시에서 읽은 줄, 답
  const ask=[
    [L('삼성전자 DX랑 DS 부문 영업이익이 각각 얼마야?','What did Samsung’s DX and DS divisions each earn?'),'20260310002820',L('삼성전자','Samsung Electronics'),L('2025 사업보고서','Annual report 2025'),L('영업이익은 <mark>DX 부문이 <span class="nw">12조 8,527억원</span>, DS 부문이 <span class="nw">24조 8,581억원</span></mark>, SDC가 <span class="nw">4조 1,163억원</span>','Operating profit was <mark>KRW 12.85 tn at DX, 24.86 tn at DS</mark> and 4.12 tn at SDC'),['DS',L('DX의 1.9배','1.9 times DX')]],
    [L('주성엔지니어링 수출 비중 얼마야?','How much of its sales does Jusung Engineering export?'),'20260318000323',L('주성엔지니어링','Jusung Engineering'),L('2025 사업보고서','Annual report 2025'),L('매출 합계 310,693백만원, 내수 109,837, <mark>수출 200,856</mark>','Total sales KRW 310,693 mn, domestic 109,837, <mark>exports 200,856</mark>'),[L('수출','Exports'),'64.6%']],
    [L('고려아연 이사 6명 안은 과반인데 왜 부결됐어?','Why was the six-director proposal at Korea Zinc rejected despite a majority?'),'20260325800010',L('고려아연','Korea Zinc'),L('주주총회 결과','AGM results'),L('보통결의요건 충족 의안이 복수일 경우 <mark>다득표 의안이 <span class="nw">가결된 것으로 함</span></mark>','If more than one proposal meets the threshold, <mark>the one with more <span class="nw">votes passes</span></mark>'),[L('5명 62.9%','Five 62.9%'),L('6명 52.2%','Six 52.2%')]]];
  const list=(name,from,rows)=>`<div><h3>${name}<span>${from}</span></h3><ul class="mp">${rows.map(([a,b])=>`<li><div><span>${a}</span><i aria-hidden="true"></i><b>${b}</b></div></li>`).join('')}</ul></div>`;
  return {
  word:'t-op',h1:'Open <br>Proxy',
  text:L('맞는 공시를 찾아 건네고 어디를 읽을지 알려 줍니다. AI는 원문을 읽고 답하며, 답마다 공시 링크가 붙습니다.','It finds the right filing and shows AI where to read. AI answers from the original text, and each answer links to the filing.'),
  about:L('AI에게 한국과 미국의 모든 기업 공시를 건네고 읽을 곳을 알려 주는 도구입니다. 답마다 공시 원문 링크가 붙습니다.','A tool that hands AI every company filing in Korea and the US and shows it where to read. Each answer links to the original filing.'),
  main:`<section id="analysis">
<h2>${L('질의','Ask')}</h2>
<p class="ld">${L('MCP는 AI에 외부 자료를 연결하는 규격입니다. Claude나 ChatGPT에 연결하고 평소처럼 물으면, 숫자와 출처가 차트로 열립니다.','MCP is a standard that connects AI to outside data. Connect the tool to Claude or ChatGPT, ask as usual, and the figures open as a chart with their sources.')}</p>
<div class="ch1"><p class="q">${L('엔비디아 분기별 매출이랑 영업이익 어떻게 변했어?','How did NVIDIA’s quarterly revenue and operating income change?')}</p>
<div class="wg">${[['nvda','day wd'],['nvda-m','day sm'],['nvda-dark','eve wd'],['nvda-m-dark','eve sm']].map(([n,c],i)=>img(n+'.webp',i?'':L('Open Proxy가 채팅에 띄운 엔비디아 분기 매출과 영업이익 차트. 2026년 10월 분기 매출 1,158억 달러, 영업이익 775억 달러','The chart that Open Proxy opens in the chat. NVIDIA, quarter to October 2026: revenue 115.8 billion dollars, operating income 77.5 billion dollars'),c)).join('')}</div></div>
<p class="say">${L('1년 사이 매출은 2.0배, 영업이익은 2.2배','In a year, revenue doubled and operating income rose <span class="nw">2.2-fold</span>')}</p>
${src(out('https://www.sec.gov/Archives/edgar/data/1045810/000104581026000101/nvda-20261025.htm',L('엔비디아 분기보고서 10-Q','NVIDIA 10-Q')))}
</section>
<section>
<h2>${L('근거','Evidence')}</h2>
<p class="ld">${L('답은 숫자 하나지만, 근거는 수백 쪽 가운데 한 줄입니다. 그래서 공시와 함께 읽을 줄을 AI에게 알려 줍니다.','The answer is one figure, but the evidence is one line in hundreds of pages. So the tool hands AI the filing and the line to read.')}</p>
<ul class="dc ask">
${ask.map(([q,no,who,doc,text,[a,b]])=>`<li><p class="q">${q}</p><a href="${DART}${no}" target="_blank" rel="noopener noreferrer"><span><b>${who}</b>${doc}</span><q>${text}</q><span class="sr"> ${tab}</span></a><div class="tg"><span>${a}</span><span>${b}</span></div></li>`).join('\n')}
</ul>
</section>
<section>
<h2>${L('범위','Coverage')}</h2>
<p class="ld">${L('AI가 도구 46개 가운데 질문에 맞는 것을 골라 씁니다.','Out of 46 tools, AI picks the ones that fit the question.')}</p>
<div class="two cov">
${list(L('한국','Korea'),L('DART, 거래소','DART, KRX'),[[L('사업·분기보고서','Periodic reports').replace('·','<span class="dot">·</span>'),L('실적, 부문, 제품','results, segments')],[L('재무제표 주석','Notes to the accounts'),L('부문 손익, 배당','segments, dividends')],[L('잠정실적','Preliminary earnings'),L('가장 빠른 실적','earliest results')],[L('공급계약','Supply contracts'),L('금액, 기간','amount, period')],[L('지분, 자기주식','Ownership, buybacks'),L('최대주주, 소각','top holders, cancellations')],[L('주주총회','Shareholder meetings'),L('안건, 찬성률','agenda, votes')]])}
${list(L('미국','United States'),L('SEC','SEC'),[['10-K, 10-Q',L('실적, 주석, 위험요인','results, notes, risks')],['8-K',L('실적 발표, 계약서','earnings, contracts')],['3, 4, 5, 144',L('내부자 거래','insider trades')],['13D, 13G',L('대량보유','large holdings')],['13F',L('기관 보유 종목','fund holdings')],['S-1, 424B',L('상장, 증자','listings, offerings')]])}
</div>
</section>
<section>
<h2>${L('시연','Demo')}</h2>
<p class="ld">${L('Claude에 연결해 물어본 실제 화면입니다.','Real screens from Claude with the tool connected, translated from Korean.')}</p>
<div class="two">
<div class="pn2"><h3>${L('재무','Financials')}</h3><p>${L('사업보고서에서 부문별 매출과 영업이익을 찾습니다.','Finds revenue and operating profit by division in the annual report.')}</p>${video('notes',L('삼성전자 부문별 실적을 묻는 화면, 누르면 멈춤','Question about Samsung’s divisions, press to pause'))}<p class="cap">${L('매출은 DX가, 영업이익은 DS가 더 컸습니다.','DX sold more, DS earned more.')}</p></div>
<div class="pn2 k" id="review"><h3>${L('의결권','Voting')}</h3><p>${L('안건과 표결을 대조하고 검토 초안을 씁니다.','Compares proposals with votes and drafts a review.')}</p>${video('votes',L('고려아연 주주총회 결과를 묻는 화면, 누르면 멈춤','Question about the Korea Zinc shareholder meeting, press to pause'))}<p class="cap">${L('GPT와 Claude가 각각 10개사 안건 113건의 검토 초안을 끝까지 완성했습니다.','GPT and Claude each completed draft reviews of 113 proposals from 10 companies.')}</p></div>
</div>
</section>
<section id="report">
<h2>${L('비교','Compare')}</h2>
<p class="ld">${L('삼성전자의 최근 3년 배당을 Claude에 물었습니다. 검색으로 답하면 가장 최근 결산이 빠졌고, 공시를 연결하면 빠지지 않았습니다.','I asked Claude for Samsung’s dividends over the last three years. With web search, the latest year was missing. With the filings connected, it was there.')}</p>
<div class="two yrs">
<figure><figcaption><b>${L('웹 검색','Web search')}</b><span>${L('주당 배당금, 원','KRW per share')}</span></figcaption>${columns({data:[1444,1444,1446,1668],miss:[3],hot:-1,marks:{0:'1,444',1:'1,444',2:'1,446',3:L('누락','missing')},ticks:{0:'2022',1:'2023',2:'2024',3:'2025'},say:L('웹 검색의 답. 2022년부터 2024년까지, 2025년 누락','Answer from web search. 2022 to 2024, without 2025')})}</figure>
<figure><figcaption><b>Open Proxy</b><span>${L('주당 배당금, 원','KRW per share')}</span></figcaption>${columns({data:[1444,1444,1446,1668],none:[0],marks:{1:'1,444',2:'1,446',3:'1,668'},ticks:{0:'2022',1:'2023',2:'2024',3:'2025'},say:L('Open Proxy의 답. 2023년부터 2025년까지','Answer with Open Proxy. 2023 to 2025')})}</figure>
</div>
<p class="cap">${L('2026년 6월 15일에 물었고, 6월 29일에 발간한 보고서 「기업분석, AI가 <span class="nw">도와드릴게요」에</span> 실었습니다.','Asked on 15 June 2026. Published in my ESG and AI report of 29 June 2026.')}</p>
${src(out(DART+'20260310002820',L('삼성전자 2025 사업보고서','Samsung annual report 2025')))}
</section>
<section id="traction">
<h2>${L('이용','Usage')}</h2>
<p class="ld">${L('2026년 6월 29일부터 9월 5일까지 10주 동안의 기록입니다. 키 수와 요청에는 자동 호출이 들어 있습니다.','Ten weeks, from 29 June to 5 September 2026. Keys and requests include automated calls.')}</p>
<div class="two">
<figure><figcaption><b>${L('인증 키','Access keys')}</b><span class="lg"><i></i>${L('누적','to date')}<i class="on"></i>${L('영업일 하루 평균','active per business day')}</span></figcaption>${columns({data:keys,over:active,inner:{9:'167'},hot:-1,marks:{0:'242',9:'380'},ticks:{0:L('1주차','Week 1'),4:L('5주차','5'),9:L('10주차','10')},say:L('주별 누적 인증 키 242개에서 380개, 영업일 하루 평균 활성 키 122개에서 167개','Access keys to date rose from 242 to 380 in ten weeks, active keys per business day from 122 to 167')})}</figure>
<div><dl class="fx half">
<div><dt>380</dt><dd>${L('누적 인증 키','access keys to date')}</dd></div>
<div><dt>75%</dt><dd>${L('다음 주 재사용','came back the next week')}</dd></div>
<div><dt>${L('약 9.9만','c. 99,000')}</dt><dd>${L('분석 요청','analysis requests')}</dd></div>
<div><dt>8.6</dt><dd>${L('키당 쓰는 도구 수','tools used per key')}</dd></div>
</dl>
<p class="lb"><b>${L('대화형 이용자가 많이 찾은 항목','What chat users ask for most')}</b></p>
${row({name:L('재무지표','Financial metrics'),value:30,max:34,text:'30%',hot:true})}
${row({name:L('밸류에이션','Valuation'),value:11,max:34,text:'11%'})}</div>
</div>
<a class="tg on go" href="${GIT}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>${L('연결 방법과 도구 목록','How to connect, and the list of tools')}<span class="sr"> ${tab}</span></span></a>
</section>`};
};
