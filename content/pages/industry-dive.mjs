// Industry Dive 페이지. 글은 L('한국어','English')로 나란히 적는다
import {row} from '../lib/charts.mjs';

export default ({L,tab,img})=>{
  const out=(u,t)=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${t}<span class="sr"> ${tab}</span></a>`,src=(...x)=>`<p class="src">${x.join('')}</p>`;
  const goods=[['car',L('전기차','EV'),L('현대 아이오닉 5','Hyundai Ioniq 5')],['starship',L('로켓','Rocket'),L('스페이스X 스타십','SpaceX Starship')],['spark',L('DGX 스파크','DGX Spark'),L('엔비디아 DGX 스파크','NVIDIA DGX Spark')],['mac',L('맥 스튜디오','Mac Studio'),L('애플 맥 스튜디오','Apple Mac Studio')],['lng',L('LNG 운반선','LNG carrier'),L('LNG 운반선의 화물창','cargo tank of an LNG carrier')],['phone',L('스마트폰','Phone'),L('삼성 갤럭시 S26','Samsung Galaxy S26')]];
  return {
  word:'t-id',h1:'Industry <br>Dive',
  text:L('제품을 부품 단위로 나누고, 부품에 적힌 이름에서 상장사까지 따라갑니다.','I break a product down into its parts, and follow the names on the parts to listed companies.'),
  about:L('제품을 부품 단위로 분해한 도면에서 부품을 만드는 상장사까지 근거를 따라가는 산업 분석 도구입니다.','An industry research tool that follows the evidence from an exploded drawing of a product to the listed companies behind its parts.'),
  main:`<section>
<div class="hd"><h2>${L('탐색','Explore')}</h2><fieldset class="sw six"><legend class="sr">${L('제품 고르기','Choose a product')}</legend>${goods.map(([id,name],i)=>`<label><input type="radio" name="screen" id="screen-${id}"${i?'':' checked'}><span>${name}</span></label>`).join('')}</fieldset></div>
<p class="ld">${L('공개된 사양과 분해 자료를 보고 부품을 실제 위치에 그립니다. AI가 그린 도면을 다른 AI가 사진과 대조합니다.','Parts are drawn where they really sit, from public specifications and teardowns. One AI draws, and another checks the drawing against photographs.')}</p>
<div class="vw">
${goods.map(([id,,full])=>`<div class="v v-${id}">${img(id+'.webp',L(`${full} 분해 화면`,`Exploded view of the ${full}`),'w')}${img(id+'-m.webp',L(`${full} 분해 화면, 휴대폰`,`Exploded view of the ${full} on a phone`),'m')}</div>`).join('\n')}
</div>
</section>
<section id="evidence">
<h2>${L('추적','Trace')}</h2>
<p class="ld">${L('접는 휴대폰의 배터리는 누가 만들까요? 갤럭시 Z 폴드8에는 힌지 양쪽에 배터리가 하나씩 있고, 라벨에 제조사 이름이 적혀 있습니다.','Who makes the batteries in a folding phone? The Galaxy Z Fold8 has one on each side of the hinge, and the labels name the maker.')}</p>
<div class="two tr">
<div class="ob"><div class="ox">${img('outside.webp',L('갤럭시 Z 폴드8의 외관','Outside of the Galaxy Z Fold8'),'ou')}${img('inside.webp',L('갤럭시 Z 폴드8의 내부. 힌지 양쪽에 배터리가 하나씩 있다','Inside of the Galaxy Z Fold8, with a battery on each side of the hinge'),'in')}</div>
<fieldset class="sw"><legend class="sr">${L('외관과 내부','Outside and inside')}</legend><label><input type="radio" name="fold" id="fold-in" checked><span>${L('내부','Inside')}</span></label><label><input type="radio" name="fold" id="fold-out"><span>${L('외관','Outside')}</span></label></fieldset></div>
<ol class="cha">
<li><a href="https://valkyrie.cdn.ifixit.com/media/2026/08/12123740/Samsung_ZFold8_TD_53.jpg" target="_blank" rel="noopener noreferrer"><span><b>${L('분해 사진','Teardown photo')}</b>iFixit</span><q>${L('두 배터리의 라벨 모두 <mark>Dongguan NVT</mark>','Both labels say <mark>Dongguan NVT</mark>')}</q><span class="sr"> ${tab}</span></a></li>
<li><a href="https://www.tdk.com/system/files/ir_library_report_pdf_T130_en.pdf#page=53" target="_blank" rel="noopener noreferrer"><span><b>${L('TDK 유가증권보고서','TDK annual securities report')}</b>${L('53쪽','p. 53')}</span><q>${L('자회사 목록에 있는 <mark>Dongguan NVT</mark>','<mark>Dongguan NVT</mark> in the list of subsidiaries')}</q><span class="sr"> ${tab}</span></a></li>
<li><div class="tg on"><span>TDK</span><span>${L('도쿄증권거래소 6762','Tokyo Stock Exchange 6762')}</span></div></li>
</ol>
</div>
${src(out('https://www.ifixit.com/News/118647/galaxy-z-fold8-teardown-samsungs-best-foldable-still-has-a-hinge-problem',L('iFixit 분해 기록','iFixit teardown')))}
</section>
<section>
<h2>${L('대조','Cross-check')}</h2>
<p class="ld">${L('수리용 배터리에는 다른 회사가 적혀 있었습니다. 그래서 출고 부품과 교체용 부품을 나눠 기록합니다.','Packs sold for repairs carry the names of other companies, so I record factory parts and replacement parts separately.')}</p>
<table class="big"><caption class="sr">${L('폴드8 배터리의 제조사 표시','Makers named on the Fold8 batteries')}</caption><thead><tr><th scope="col"><span class="sr">${L('표본','Sample')}</span></th><th scope="col">${L('주 배터리','Main pack')}</th><th scope="col">${L('보조 배터리','Second pack')}</th></tr></thead><tbody>
<tr><th scope="row">${L('분해한 기기','Teardown')}</th><td>Dongguan NVT</td><td>Dongguan NVT</td></tr>
<tr><th scope="row">${L('유럽 수리용','EU spare part')}</th><td>${L('삼성SDI 베트남','Samsung SDI Vietnam')}</td><td>${L('주하이 코스엠엑스 진완','Zhuhai CosMX Jinwan')}</td></tr></tbody></table>
${src(out('https://www.parts4gsm.com/en/samsung-galaxy-z-fold8-f971b-battery-main-eb-bf971.html',L('수리용 주 배터리','EU main pack')),out('https://www.parts4gsm.com/en/samsung-galaxy-z-fold8-f971b-battery-sub-eb-bf972d.html',L('수리용 보조 배터리','EU second pack')))}
</section>
<section id="coverage">
<h2>${L('근거','Evidence')}</h2>
<p class="ld">${L('부품과 회사를 이은 기록마다 근거의 종류를 적습니다. 보도만 있는 관계와 실물에서 확인한 관계를 같게 보지 않습니다.','Each link between a part and a company carries its type of evidence. A press report does not count as much as a name read on the part.')}</p>
<div class="two">
<div>${[[L('업계 보도','Industry reports'),22],[L('사양·실물·발표','Specs, labels, releases'),16,1],[L('수리 부품','Spare parts'),4],[L('설계·개발','Design, development'),2]].map(([a,v,h])=>row({name:a.replace(/·/g,'<span class="dot">·</span>'),value:v,max:24,text:String(v),hot:h})).join('\n')}</div>
<dl class="fx col"><div><dt>44</dt><dd>${L('폴드8과 플립8의 부품과 회사를 이은 기록','links from parts to companies, Fold8 and Flip8')}</dd></div><div><dt>23</dt><dd>${L('기록에 나온 회사','companies in the records')}</dd></div><div><dt>21</dt><dd>${L('그중 상장사','of them listed')}</dd></div></dl>
</div>
</section>`};
};
