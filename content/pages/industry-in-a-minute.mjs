// Industry in a Minute 페이지. 글은 L('한국어','English')로 나란히 적는다
import {columns} from '../lib/charts.mjs';
const DART='https://dart.fss.or.kr/dsaf001/main.do?rcpNo=';
// 분기 매출, 억원 (2025년 1분기부터 2026년 3분기까지, 각 사 정기보고서)
const wonik=[1242,2422,2684,2750,1649,2165,3378],leeno=[784,1125,968,848,998,1432,827];

export default ({L,tab,img,video})=>{
  const out=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> ${tab}</span></a>`,src=(...x)=>`<p class="src">${x.join('')}</p>`;
  // 공정 순서: 단계, 제품, 회사, 한 줄 설명
  const films=[
    ['ald',L('증착','Deposit'),L('원자층 증착 장비','Atomic layer deposition'),L('원익IPS','Wonik IPS'),L('반응 물질을 번갈아 보내 좁은 구멍 안쪽까지 얇고 고른 막을 입힙니다.','Gases take turns, so a thin, uniform film forms even inside a narrow hole.')],
    ['etch',L('식각','Etch'),L('건식 식각 장비','Dry etching'),L('도쿄일렉트론','Tokyo Electron'),L('보호막이 없는 곳만 수직으로 깎아 미세한 회로를 만듭니다.','Only unprotected areas are etched, straight down, to form fine circuits.')],
    ['hbm',L('적층','Stack'),'HBM',L('SK하이닉스','SK hynix'),L('D램을 쌓고 수직으로 이어 데이터가 오가는 길을 늘립니다.','DRAM chips are stacked and linked vertically to open many more data paths.')],
    ['spring',L('검사','Test'),L('테스트 소켓','Test socket'),L('리노공업','LEENO Industrial'),L('스프링 핀이 높이 차이를 흡수해 검사 장비와 칩을 잇습니다.','Spring pins absorb differences in height and connect the tester to the chip.')],
    ['robot',L('구동','Move'),L('로봇 액추에이터','Robot actuator'),'ROBOTIS',L('제어 칩이 모터와 감속기를 움직여 로봇 관절에 힘을 보냅니다.','A control chip drives the motor and gears that move a robot joint.')]];
  const scenes=[
    L('구멍 안쪽에 전기가 새지 않는 얇은 막이 필요합니다.','A deep hole needs a thin lining that keeps charge from leaking.'),
    L('<b>그런데</b> 재료를 한꺼번에 넣으면 입구부터 막힙니다.','<b>But</b> if the material goes in all at once, the opening clogs first.'),
    L('<b>그래서</b> 원료 가스만 먼저 넣습니다. 한 층이 붙으면 저절로 멈춥니다.','<b>So</b> the source gas goes in alone. It stops by itself after one layer.'),
    L('반응 가스를 넣으면 막 한 층이 완성되고, 이 과정을 반복합니다.','The second gas turns that layer into film, and the cycle repeats.')];
  const quarter=(name,data,say)=>`<figure><figcaption><b>${name}</b><span>${L('억 원','KRW bn')}</span></figcaption>${columns({data,marks:{2:L(data[2].toLocaleString('en'),(data[2]/10).toFixed(1)),6:L(data[6].toLocaleString('en'),(data[6]/10).toFixed(1))},ticks:{0:L('25년 1분기','1Q25'),2:L('25년 3분기','3Q25'),6:L('26년 3분기','3Q26')},say})}</figure>`;
  return {
  word:'t-im',h1:'Industry <br>in a <br>Minute',
  text:L('장비가 왜 필요하고 어떻게 작동하는지 한 문장에 한 장면씩 그립니다.','Why a tool is needed and how it works, one sentence per scene.'),
  about:L('반도체 장비와 부품이 왜 필요하고 어떻게 작동하는지 한 문장에 한 장면씩 그린 짧은 영상입니다. 한국어와 영어로 만듭니다.','Short films on why a chipmaking tool is needed and how it works, one sentence per scene. Made in Korean and in English.'),
  main:`<section>
<h2>${L('공정','Process')}</h2>
<p class="ld">${L('막을 입히고, 깎고, 쌓고, 검사합니다. 마지막은 그 칩이 움직이는 로봇입니다. 반도체가 만들어지는 순서로 다섯 편을 골라 18초씩 담았습니다.','Deposit, etch, stack, test, and then the robot that the chip drives. Five films in the order in which a chip is made, each as an <span class="nw">18-second</span> extract.')}</p>
<div class="fm">
<div class="fs">
${films.map(([id,step,what,who,note])=>`<figure class="f f-${id}">${video(id,what,'scene-'+id)}<figcaption><b>${what}</b><span>${who}</span></figcaption><p>${note}</p></figure>`).join('\n')}
</div>
<div class="fr">
<fieldset class="fl"><legend class="sr">${L('영상 고르기','Choose a film')}</legend>
${films.map(([id,step,what,who,note],i)=>`<label><input type="radio" name="film" id="film-${id}"${i?'':' checked'}><span><b>${step}</b><em>${what}</em><i>${who}</i><small>${note}</small></span></label>`).join('\n')}
</fieldset>
<dl class="fx col"><div><dt>10+</dt><dd>${L('2026년에 만든 영상','films made in 2026')}</dd></div><div><dt>3</dt><dd>${L('반도체, 로봇, 전력','chips, robots, power')}</dd></div><div><dt>2</dt><dd>${L('한국어와 영어','Korean and English')}</dd></div></dl>
</div>
</div>
</section>
<section>
<h2>${L('장면','Scenes')}</h2>
<p class="ld">${L('문제를 먼저 보여 주고 ‘그런데’와 ‘그래서’로 이어 해결 원리를 설명합니다. 원자층 증착 편의 네 장면입니다.','Each film shows the problem first. Then ‘but’ and ‘so’ lead to how the tool solves it. Four scenes from the film on atomic layer deposition.')}</p>
<ol class="sb">
${scenes.map((t,i)=>`<li>${img(`ald-${i+1}.webp`,'')}<p>${t}</p></li>`).join('\n')}
</ol>
</section>
<section>
<h2>${L('실적','Results')}</h2>
<p class="ld">${L('원리를 알면 매출이 언제 움직일지 물을 수 있습니다. 같은 반도체 기업이라도 고객이 사는 시점이 다릅니다.','Once you know how a part works, you can ask when its sales will move. Two chip suppliers can sell at quite different times.')}</p>
<div class="two">
<div class="pn2"><h3>${L('공장을 늘릴 때','When a fab expands')}</h3><p>${L('증착 장비는 새 생산 라인에 들어갑니다. 고객사가 장비를 들이는 시점을 봅니다.','Deposition tools go into new lines. I look at when customers install them.')}</p>
${quarter(L('원익IPS 분기 매출','Wonik IPS, quarterly revenue'),wonik,L('원익IPS 분기 매출. 2025년 3분기 2,684억 원, 2026년 3분기 3,378억 원','Wonik IPS quarterly revenue. KRW 268.4 billion in 3Q25, 337.8 billion in 3Q26'))}
<div class="tg"><span>${L('전년 대비','Year on year')}</span><span>+25.8%</span></div></div>
<div class="pn2 k"><h3>${L('검사가 늘어날 때','When testing picks up')}</h3><p>${L('소켓의 핀은 칩을 검사할 때마다 눌립니다. 검사 물량과 핀 교체 주기를 봅니다.','Socket pins compress at every test. I look at test volume and how often pins are replaced.')}</p>
${quarter(L('리노공업 분기 매출','LEENO, quarterly revenue'),leeno,L('리노공업 분기 매출. 2025년 3분기 968억 원, 2026년 3분기 827억 원','LEENO Industrial quarterly revenue. KRW 96.8 billion in 3Q25, 82.7 billion in 3Q26'))}
<div class="tg"><span>${L('전년 대비','Year on year')}</span><span>−14.6%</span></div></div>
</div>
${src(out(DART+'20261116000900',L('원익IPS 분기보고서','Wonik IPS quarterly report')),out(DART+'20261113000396',L('리노공업 분기보고서','LEENO quarterly report')))}
</section>
<section>
<h2>${L('제작','Making')}</h2>
<ol class="st four">
<li><b>${L('조사','Research')}</b><p>${L('공시와 장비 자료에서 작동 원리를 확인하고 근거를 기록합니다.','I check how the tool works in filings and the maker’s documents, and record the sources.')}</p></li>
<li><b>${L('대본','Script')}</b><p>${L('한 문장에 한 장면으로 나눕니다. 새 용어는 뜻을 먼저 보이고 이름을 붙입니다.','One sentence per scene. A new term gets its meaning first, then its name.')}</p></li>
<li><b>${L('영상','Film')}</b><p>${L('AI가 장면을 코드로 그립니다. 문장을 고치면 한국어판과 영어판을 바로 다시 녹화합니다.','AI draws the scenes in code. Change a sentence, and both languages are recorded again.')}</p></li>
<li><b>${L('검수','Check')}</b><p>${L('제작에 참여하지 않은 AI가 사실과 그림의 움직임을 확인합니다.','An AI that took no part in the making checks the facts and the motion.')}</p></li>
</ol>
</section>`};
};
