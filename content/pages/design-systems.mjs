// Design Systems 페이지. 글은 L('한국어','English')로 나란히 적는다
const six=[ // 이름, 섞어 볼 때 어두운 화면으로 보일지, 화면 이름
  ['sage','Sage',false,['시장 종합','Market overview']],['cloud','Cloud',false,['운용 포트폴리오','Portfolio']],['pearl','Pearl',false,['실적 분석','Results']],
  ['slate','Slate',true,['시세 분석','Trading desk']],['onyx','Onyx',true,['교역 경로','Trade routes']],['paper','Paper',false,['기업 분석','Company']]];
const clips=[['treemap',['트리맵 확대','A treemap that opens']],['scores',['육각형 스코어링','Scores in hexagons']],['regions',['시도별 지도','Regions in four views']]];

export default ({L,img,file,video,tab})=>({
  word:'t-ds',share:'systems',h1:'Design<br>Systems',
  text:L('화면을 말로 요청하면 AI가 같은 부품과 규칙으로 그립니다. 부드러운 Soft UI 셋, 단정한 Quant UI 셋입니다.','Ask for a screen in plain words, and AI draws it with the same parts and rules. Three in Soft UI, three in Quant UI.'),
  about:L('AI가 같은 부품과 규칙으로 금융 화면을 그리게 하는 디자인 시스템 여섯입니다. 시스템마다 밝은 화면과 어두운 화면이 한 쌍입니다.','Six design systems that let AI draw finance screens with the same parts and rules. Each has a light and a dark theme.'),
  main:`<section>
<div class="hd"><h2>${L('견본','Specimens')}</h2><fieldset class="sw"><legend class="sr">${L('견본의 밝기','Theme of the specimens')}</legend>${[['mix',L('섞어서','Mixed')],['day',L('밝게','Light')],['night',L('어둡게','Dark')]].map(([k,t],i)=>`<label><input type="radio" name="sheet" id="sheet-${k}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</fieldset></div>
<div class="sh">
${six.map(([id,name,night])=>`<div class="p${night?' n':''}">${[['light',L('밝은 화면','light theme')],['dark',L('어두운 화면','dark theme')]].map(([t,say])=>`<a class="${t}" href="${file(`${id}-${t}.webp`)}" target="_blank" rel="noopener">${img(`${id}-${t}-s.webp`,`${name}, ${say}`)}<span class="sr"> ${tab}</span></a>`).join('')}</div>`).join('\n')}
</div>
</section>
<section>
<div class="hd"><h2>${L('화면','Screens')}</h2><fieldset class="sw six"><legend class="sr">${L('화면의 디자인','Design of the screen')}</legend>${six.map(([id,name],i)=>`<label><input type="radio" name="screen" id="screen-${id}"${i?'':' checked'}><span>${name}</span></label>`).join('')}</fieldset></div>
<div class="vw">
${six.map(([id,name,,say])=>`<div class="v v-${id}">${img(`screen-${id}.webp`,`${name}, ${L(...say)}`,'w')}${img(`phone-${id}.webp`,`${name}, ${L(...say)}, ${L('휴대폰 화면','on a phone')}`,'m')}</div>`).join('\n')}
</div>
</section>
<section>
<div class="hd"><h2>${L('움직임','In motion')}</h2></div>
<div class="cl">${clips.map(([id,say])=>video(id,`${L(...say)}, ${L('재생과 멈춤','play or pause')}`)).join('')}</div>
</section>
<section>
<div class="hd"><h2>${L('AI와 만드는 방법','How I build with AI')}</h2></div>
<ol class="st four">
<li><b>${L('지시','Direct')}</b><p>${L('화면 캡처와 말로 방향을 정합니다.','I set the direction with screenshots and plain words.')}</p></li>
<li><b>${L('제작','Build')}</b><p>${L('AI가 크기와 색을 실측해 부품 101개를 만듭니다. 차트만 35가지입니다.','AI measures sizes and colours and builds 101 parts, 35 of them charts.')}</p></li>
<li><b>${L('검수','Check')}</b><p>${L('제작에 참여하지 않은 AI가 글자 대비, 겹침, 휴대폰 화면을 확인합니다.','An AI that took no part in the building checks contrast, overlaps and phone screens.')}</p></li>
<li><b>${L('재사용','Reuse')}</b><p>${L('규칙을 AI가 읽는 지침으로 묶어, 말 한마디로 같은 모양의 새 화면을 그립니다.','The rules are packed as instructions for AI, so one sentence gives a new screen in the same look.')}</p></li>
</ol>
<a class="tg on go" href="https://claude.ai/artifact/WGgF59i5WZ2tnuqsTUYsYt" target="_blank" rel="noopener noreferrer"><span>${L('모음집','Collection')}</span><span>${L('부품을 직접 눌러 보기','Try the parts yourself')}<span class="sr"> ${tab}</span></span></a>
</section>`,
});
