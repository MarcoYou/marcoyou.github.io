// Market Calendar Widgets 페이지. 글은 L('한국어','English')로 나란히 적는다
const GIT='https://github.com/MarcoYou/market-calendar-widget';

export default ({L,tab,img})=>({
  word:'t-mc',h1:'Market<br>Calendar<br>Widgets',
  text:L('휴대폰을 켜면 밤사이 나온 지표와 다가오는 일정이 한눈에 보입니다.','Wake your phone, and last night’s figures and the next events are there.'),
  about:L('다가오는 시장 일정을 지하철 노선도로 보여 주는 휴대폰 위젯입니다. 밤사이 나온 지표가 다음 날 아침까지 맨 위에 남습니다.','A phone widget that shows upcoming market dates as a subway map. A figure released overnight stays on top until the next morning.'),
  main:`<section>
<h2>${L('노선','The map')}</h2>
<p class="ld">${L('시장 일정을 지하철 노선도로 그렸습니다. 역은 다가오는 일정이고, 열차는 오늘입니다.','Market dates drawn as a subway map. Each station is an event, and the train is today.')}</p>
<div class="dn">
<figure>${img('widget-light.webp',L('낮 테마의 위젯. 12월 소비자물가동향 당일과 다음 일정 여덟 개','The widget by day: Korean consumer prices today, and the next eight events'))}<figcaption><b>${L('낮','Day')}</b><span>${L('아침 7시부터','from 7 am')}</span></figcaption></figure>
<figure class="k">${img('widget-dark.webp',L('밤 테마의 위젯','The widget by night'))}<figcaption><b>${L('밤','Night')}</b><span>${L('저녁 7시부터','from 7 pm')}</span></figcaption></figure>
</div>
</section>
<section>
<h2>${L('도착','Arrival')}</h2>
<p class="ld">${L('날이 가까워지면 열차가 역으로 다가갑니다. 숫자를 읽지 않아도 얼마나 남았는지 보입니다.','The train moves closer day by day, so you see how much time is left without reading a number.')}</p>
<ol class="tri">
${[['far',L('3일 전','3 days before'),L('열차가 떨어져 있습니다','The train is some way off')],['near',L('하루 전','1 day before'),L('역 바로 앞까지 옵니다','It is right outside the station')],['day',L('당일','On the day'),L('열차가 역에 들어옵니다','It pulls in')]].map(([n,a,b])=>`<li>${img(n+'.webp','')}<b>${a}</b><span>${b}</span></li>`).join('\n')}
</ol>
<figure class="wv">${img('wave-light.webp',L('여섯 달 동안 금리 회의가 몰린 정도를 그린 물결','A wave that shows how many rate meetings fall in each of six months'),'day')}${img('wave-dark.webp','','eve')}<figcaption>${L('<b>물결은 여섯 달의 금리 회의입니다.</b> 한국은행, 미국 연준, 유럽중앙은행, 일본은행, 영란은행의 회의가 몰린 달일수록 높습니다. 서퍼가 오늘입니다.','<b>The wave shows six months of rate meetings.</b> It peaks in the months when the Bank of Korea, the Fed, the ECB, the Bank of Japan and the Bank of England meet most often. The surfer marks today.')}</figcaption></figure>
</section>
<section id="overnight">
<h2>${L('밤사이','Overnight')}</h2>
<p class="ld">${L('미국 지표는 한국의 밤에 나옵니다. 그래서 새 결과는 날짜가 바뀌어도 12시간 동안 맨 위에 남습니다.','US figures come out at night in Korea. So a new result stays on top for 12 hours, even past midnight.')}</p>
<div class="nt" role="img" aria-label="${L('밤 10시 30분에 나온 결과가 다음 날 아침 10시 30분까지 맨 위에 남는다','A result from 10:30 pm stays on top until 10:30 the next morning')}"><div class="ni k"><span>${L('발표 결과 유지','The result stays on top')}</span><b><i>22:30</i></b></div><div class="da"><b><i>07:00</i></b><b class="z"><i>10:30</i></b></div></div>
<ol class="st hr">
<li><b>${L('발표','Release')}</b><p>${L('발표 전에는 예상치가, 발표 뒤에는 실제 값이 맨 위에 옵니다.','The forecast stands on top before the release, the actual figure after it.')}</p></li>
<li><b>${L('출근길','Commute')}</b><p>${L('더 새로운 발표가 없으면 간밤의 결과가 그대로 보입니다.','Unless something newer came out, last night’s result is still there.')}</p></li>
<li><b>${L('12시간 후','12 hours later')}</b><p>${L('맨 위 자리를 다음 일정에 넘기고 최근 결과로 내려갑니다.','The next event moves to the top, and the result joins the list of recent ones.')}</p></li>
</ol>
</section>
<section>
<h2>${L('설치','Install')}</h2>
<p class="ld">${L('설치도 AI에게 말로 맡깁니다. 저장소 주소와 한 문장이면 Claude가 위젯을 만들어 줍니다. 아이폰과 안드로이드에서 됩니다.','You install it in one sentence. Give Claude the address of the repository, and it builds the widget for you, on iPhone or Android.')}</p>
<div class="two ins">
<ol class="cha">
<li><p class="q">${L('github.com/MarcoYou/market-calendar-widget<br>이 저장소를 받아서 내 아이폰 위젯으로 만들고, 홈 화면에 놓는 순서도 사진으로 보여줘','github.com/MarcoYou/market-calendar-widget<br>Make this a widget on my iPhone, and show me in pictures how to put it on my home screen')}</p></li>
<li><div class="cd"><b>Claude</b><p>${L('저장소에 넣어 둔 설치 안내를 읽고 위젯을 조립해 점검한 뒤, 놓는 순서를 사진으로 보여 줍니다.','Reads the instructions in the repository, builds and checks the widget, then shows the steps in pictures.')}</p></div></li>
<li><a class="tg on" href="${GIT}" target="_blank" rel="noopener noreferrer"><span>GitHub</span><span>${L('위젯 받기','Get the widget')}<span class="sr"> ${tab}</span></span></a></li>
</ol>
<div class="ph">${img('phone.webp',L('홈 화면에 놓인 위젯. 다음 일정은 하루 남은 미국 구인·이직','The widget on a home screen. The next event, US JOLTS, is one day away'))}</div>
</div>
</section>
<section>
<h2>${L('자료','Data')}</h2>
<p class="ld">${L('2027년 일정을 발표 기관과 보도에서 모았습니다. 위젯이 한 시간마다 새 목록을 받으므로 바뀐 날짜가 저절로 반영됩니다.','The dates for 2027 come from the issuing bodies and the press. The widget fetches a new list every hour, so changed dates update by themselves.')}</p>
<table class="big ev"><caption class="sr">${L('일정과 출처','Events and sources')}</caption><thead><tr><th scope="col">${L('지역','Region')}</th><th scope="col">${L('일정','Events')}</th><th scope="col">${L('출처','Sources')}</th></tr></thead><tbody>
${[[L('미국','US'),L('금리 결정, 고용, 물가, GDP','Rates, jobs, inflation, GDP'),L('연방준비제도, 노동통계국, 예산관리국','Fed, BLS, OMB')],
[L('한국','Korea'),L('금리 결정, 수출입, 산업활동, 만기일','Rates, trade, industrial output, option expiry'),L('산업통상부, 국가데이터처, 거래소, 언론 보도','Trade ministry, statistics office, KRX, press')],
[L('유럽, 일본, 영국','Europe, Japan, UK'),L('금리 결정','Rates'),L('유럽중앙은행, 일본은행, 영란은행','ECB, BoJ, BoE')],
[L('중국','China'),L('양회, 중앙경제공작회의','Two Sessions, economic work conference'),L('정부망, 신화통신','gov.cn, Xinhua')],
[L('지수와 행사','Indices, events'),L('지수 변경, G20, OPEC+, CES','Index changes, G20, OPEC+, CES'),L('MSCI, 나스닥, 주최 기관','MSCI, Nasdaq, organisers')]].map(([a,b,c])=>`<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`).join('\n')}
</tbody></table>
<dl class="fx"><div><dt>${L('약 200','c. 200')}</dt><dd>${L('2027년 일정','events in 2027')}</dd></div><div><dt>${L('1시간','1 hour')}</dt><dd>${L('새 목록을 받는 간격','between updates')}</dd></div><div><dt>5</dt><dd>${L('금리를 정하는 중앙은행','central banks')}</dd></div><div><dt>${L('약 40명','c. 40')}</dt><dd>${L('사용자, 제작자 추산','users, my estimate')}</dd></div></dl>
</section>`,
});
