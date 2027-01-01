// 첫 화면, About, 새 양식의 프로젝트 페이지를 실제 브라우저로 열어 확인한다: node tools/test.mjs
// 고치는 동안에는 그 페이지만 본다: node tools/test.mjs market-calendar
// 둘로 나눠 동시에 돌릴 수 있다: --pages 는 모든 페이지의 배치와 글자만, --parts 는 누르고 바꾸는 것만
// 가로 넘침, 낱말 끊김, 글자 겹침과 잘림, 없는 링크, 보안 규칙 오류, 색 대비, 자판 이동, 어두운 화면 저장, 영어 페이지에 남은 한글, 글꼴, 인쇄, 이력서
import {createServer} from 'node:http';import {readFileSync,existsSync,statSync,readdirSync} from 'node:fs';import {join,extname} from 'node:path';import {createRequire} from 'node:module';import {execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));let chromium;try{({chromium}=createRequire(import.meta.url)('playwright'))}catch{({chromium}=createRequire('/')('playwright'))}
const type={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.pdf':'application/pdf','.mp4':'video/mp4'};
const file=u=>{let f=join(root,decodeURIComponent(new URL(u,'http://x').pathname));if(existsSync(f)&&statSync(f).isDirectory())f=join(f,'index.html');return existsSync(f)?f:null};
const many=execFileSync(process.execPath,[join(root,'tools/build.mjs'),'--many','9'],{encoding:'utf8'}); // 프로젝트가 아홉 개일 때의 첫 화면
const server=createServer((q,r)=>{if(q.url==='/many'){r.writeHead(200,{'content-type':type['.html']});return r.end(many)}const f=file(q.url);if(!f){r.writeHead(404,{'content-type':type['.html']});return r.end(readFileSync(join(root,'404.html')))}r.writeHead(200,{'content-type':type[extname(f)]||'application/octet-stream'});r.end(readFileSync(f))}).listen(0);
const U=`http://127.0.0.1:${server.address().port}`,fresh=readdirSync(join(root,'content/pages')).map(f=>f.replace('.mjs','')),pages=['/','/about/','/404.html','/en/','/en/about/',...fresh.flatMap(k=>[`/projects/${k}/`,`/en/projects/${k}/`])].filter(x=>process.argv[2]!=='--parts'&&(!process.argv[2]||process.argv[2]==='--pages'||x.includes(process.argv[2]))),sizes=[[320,640],[360,740],[390,844],[430,932],[600,900],[768,1024],[820,1180],[1024,768],[1180,820],[1280,620],[1366,650],[1536,730],[1280,800],[1440,900],[1920,1080]];
// 막대의 가운데, 위, 아래, 너비를 분기마다 모은다: [수출, 매출]
const folded=f=>['.fu','.fd'].map(k=>{const by=new Map;for(const r of f.querySelectorAll(k+' rect')){const q=r.getBoundingClientRect(),x=Math.round(q.left+q.width/2),o=by.get(x)||[1e9,-1e9];by.set(x,[Math.min(o[0],q.top),Math.max(o[1],q.bottom),q.width])}return[...by].sort((a,b)=>a[0]-b[0])});
const bad=[];let n=0;const fail=(...a)=>bad.push(a.join(' ')),ok=(c,...a)=>{n++;if(!c)fail(...a)};
const b=await chromium.launch();
const jobs=[];for(const path of pages)for(const theme of ['light','dark'])jobs.push([path,theme]);
await Promise.all(jobs.map(async([path,theme])=>{
  const c=await b.newContext();const p=await c.newPage();if(theme==='dark')await p.addInitScript(()=>localStorage.setItem('marco-portfolio-theme','dark'));
  p.on('console',m=>['error','warning'].includes(m.type())&&fail(path,theme,m.text().slice(0,160)));p.on('pageerror',e=>fail(path,theme,e.message));p.on('response',r=>r.status()>399&&fail(path,r.status(),r.url()));
  await p.emulateMedia({reducedMotion:'reduce'});await p.goto(U+path,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.evaluate(open=>{for(const i of document.images)i.loading='eager';if(open)for(const d of document.querySelectorAll('details'))d.open=true},theme==='dark');await p.waitForLoadState('networkidle'); // 접어 둔 칸은 밝은 화면에서 닫힌 채로, 어두운 화면에서 편 채로 본다
  for(const[w,h]of sizes){
    await p.setViewportSize({width:w,height:h});await p.waitForTimeout(60);await p.waitForFunction(()=>[...document.images].every(i=>getComputedStyle(i).display==='none'||i.complete),null,{timeout:4000}).catch(()=>{}); // 이 너비에서만 쓰는 그림을 기다린다
    
    const r=await p.evaluate(()=>{
      const out=[],W=innerWidth,vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&e.checkVisibility()&&!e.closest('.sr,.skip')};
      if(document.documentElement.scrollWidth>W)out.push('가로 넘침 '+document.documentElement.scrollWidth);
      const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),boxes=[];
      while(tw.nextNode()){const t=tw.currentNode,e=t.parentElement;if(!t.data.trim()||!vis(e))continue;
        for(const m of t.data.matchAll(/\S+/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const q=[...g.getClientRects()].filter(x=>x.width>.5);if(!q.length)continue;
          if(new Set(q.map(x=>Math.round(x.top))).size>1&&(!/[-–/]/.test(m[0])||/^[(“]?([\d.,]+|\p{L})[-–]/u.test(m[0])))out.push('낱말 끊김 '+m[0]); // 붙임표 뒤에서는 끊어도 되지만 3.9-fold, t-statistic 은 안 된다
          const x=q[0];let k=e;while(k&&!/auto|scroll/.test(getComputedStyle(k).overflowX))k=k.parentElement; // 옆으로 미는 줄 안의 글은 창 밖에 있어도 된다
          if(!k&&(x.left<-1||q.at(-1).right>W+1))out.push('화면 밖 '+m[0]);boxes.push([x.left,x.top,x.right,x.bottom,m[0],e])}}
      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const[a,b,c,d,s,e]=boxes[i],[A,B,C,D,S,E]=boxes[j];if(e.contains(E)||E.contains(e)||e===E)continue;const x=Math.min(c,C)-Math.max(a,A),y=Math.min(d,D)-Math.max(b,B);if(x>2&&y>4)out.push('겹침 '+s+' / '+S)}
      // 제목 상자 안의 글이 칸을 벗어나지 않고, 상자의 윗선이 제목 글자에 닿지 않는다
      if(!document.querySelector('.nm.face')){const n=document.querySelector('.nm'),h=n.querySelector('h1'),g=document.createRange();g.selectNodeContents(h);const q=[...g.getClientRects()].filter(x=>x.width>1).at(-1),line=n.getBoundingClientRect().left+parseFloat(getComputedStyle(n,'::after').left),d=line-q.right,size=parseFloat(getComputedStyle(h).fontSize);if(d<size*.03||d>size*.6)out.push('윗선 자리 '+Math.round(d)+'px');if(line>n.getBoundingClientRect().right-12)out.push('윗선이 보이지 않음')}
      // About: 제목이 사진에 걸치고, 사진 위의 밝은 글자가 읽히게 그 자리의 사진이 어둡다
      else{const n=document.querySelector('.nm.face'),i=n.querySelector('.me'),h=n.querySelector('h1'),a=i.getBoundingClientRect(),g=document.createRange();g.selectNodeContents(h);const q=g.getBoundingClientRect(),size=parseFloat(getComputedStyle(h).fontSize),l=Math.max(q.left,a.left),base=q.top+q.height/2+size*.36,top=base-size*.72;
        if(q.left>a.left-size*.8||q.right<a.left+size*.45)out.push('제목이 사진에 걸치지 않음');if(a.right>n.getBoundingClientRect().right+1||a.left<0)out.push('사진이 칸 밖에 있음');if(base>a.bottom+1||top<a.top)out.push('제목이 사진의 위나 아래로 벗어남');
        const c=document.createElement('canvas'),k=i.naturalWidth/a.width;c.width=Math.round((q.right-l)*k);c.height=Math.round((base-top)*k);const x=c.getContext('2d');x.drawImage(i,(l-a.left)*k,(top-a.top)*k,c.width,c.height,0,0,c.width,c.height);const d=x.getImageData(0,0,c.width,c.height).data,f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};let low=0,all=0;for(let j=0;j<d.length;j+=16){const y=.2126*f(d[j])+.7152*f(d[j+1])+.0722*f(d[j+2]);all++;if(.94/(y+.05)<3)low++}if(low/all>.06)out.push('제목 밑의 사진이 밝음 '+Math.round(low/all*100)+'%')}
      // 컴퓨터에서는 표지가 한 화면이다: 소개 상자가 아래 줄에 붙지 않는다
      if(W>=900){const d=document.querySelector('.cv .foot').getBoundingClientRect().top-document.querySelector('.nm').getBoundingClientRect().bottom;if(d<14)out.push('소개 상자와 아래 줄 사이 '+Math.round(d)+'px')}
      for(const k of document.querySelectorAll('.nm')){const r=k.getBoundingClientRect();for(const x of k.querySelectorAll('p,b,h3')){const q=x.getBoundingClientRect();if(q.bottom>r.bottom+1||q.right>r.right+1)out.push('칸 밖 '+x.textContent.slice(0,20))}}
      for(const i of document.images)if(getComputedStyle(i).display!=='none'&&(!i.complete||!i.naturalWidth))out.push('그림 없음 '+i.src);
      // 휴대폰에서 누르는 자리는 24픽셀 이상
      if(W<640)for(const a of document.querySelectorAll('a,button')){if(!vis(a))continue;const q=a.getBoundingClientRect();if(q.height<24||q.width<17)out.push('누르는 자리 작음 '+a.textContent.trim().slice(0,20)+' '+Math.round(q.width)+'x'+Math.round(q.height))}
      return [...new Set(out)];
    });n+=6;r.forEach(x=>fail(path,theme,w+'x'+h,x));
    const fit=await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight,innerHeight]);if((path.length<5||path==='/404.html')&&w>=1180&&h>=700)ok(fit[1]<=fit[2]+1,path,w+'x'+h,'한 화면에 들어오지 않음',fit[1]);
  }
  // 색 대비: 글자와 바로 뒤 바탕
  /* 평소에 투명하게 숨긴 글자는 나타났을 때의 색으로 잰다 */const low=await p.evaluate(()=>{const L=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]},rgb=s=>s.match(/[\d.]+/g).map(Number);const out=[];for(const e of document.querySelectorAll('p,b,h1,h2,h3,span,a,div,em')){if(![...e.childNodes].some(x=>x.nodeType===3&&x.data.trim())||e.closest('.sr,.skip'))continue;let f=rgb(getComputedStyle(e).color),o=1,x=e,bg;while(x){const s=getComputedStyle(x);o*=+s.opacity;const c=rgb(s.backgroundColor);if((c[3]??1)>0){bg=c;break}x=x.parentElement}o=o||1;f=f.slice(0,3).map((v,i)=>v*o+bg[i]*(1-o));const a=L(f),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<4.5)out.push(e.textContent.trim().slice(0,18)+' '+k.toFixed(2))}return[...new Set(out)]});n++;low.forEach(x=>fail(path,theme,'대비 낮음',x));
  // 영어 페이지에는 한글이 남지 않는다: 글, 그림 설명, 이름표, 링크를 보낼 때 뜨는 글
  if(path.startsWith('/en/')&&theme==='light'){const ko=await p.evaluate(()=>{const has=x=>/[\u3130-\u318f\uac00-\ud7a3]/.test(x||''),out=[];for(const e of document.querySelectorAll('*')){if(e.closest('[lang=ko],[type="application/ld+json"]'))continue;for(const t of e.childNodes)if(t.nodeType===3&&has(t.data))out.push(t.data.trim());for(const a of e.attributes)if(has(a.value))out.push(a.name+'='+a.value)}return out});n++;ko.forEach(x=>fail(path,'남은 한글',x.slice(0,60)))}
  // 링크
  if(theme==='light')for(const h of await p.$$eval('a[href^="/"]',a=>a.map(x=>x.getAttribute('href'))))ok(file(h),path,'없는 링크',h);
  if(theme==='light'){const u=await p.$eval('meta[property="og:image"]',e=>e.content);ok(file(new URL(u).pathname),path,'링크를 보낼 때 뜨는 그림이 없음',u);const en=new URL(u).pathname.replace(/(-en)?\.jpg$/,'-en.jpg');ok((path.startsWith('/en/')&&!!file(en))===/-en\.jpg$/.test(u),path,'링크를 보낼 때 뜨는 그림의 언어가 다름',u)}
  // 자판 이동과 화면 전환
  await p.setViewportSize({width:1280,height:800});await p.evaluate(()=>{scrollTo(0,0);document.activeElement?.blur()});const seen=[];for(let i=0;i<14;i++){await p.keyboard.press('Tab');if(await p.evaluate(()=>document.activeElement===document.body))break;seen.push(await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e.type==='radio'?e.nextElementSibling:e);return e.className==='skip'?'건너뛰기':(e.getAttribute('aria-label')||e.textContent).trim().slice(0,12)+(s.outlineStyle==='none'?' 테두리없음':'')}))}ok(seen[0]==='건너뛰기'&&!seen.some(x=>x.includes('테두리없음')),path,'자판 이동',seen.join(' > '));
  const was=await p.evaluate(()=>document.documentElement.dataset.theme);ok(was===theme,path,'저장한 화면이 아님',was);await p.click('[data-theme-button]');await p.waitForTimeout(60);const now=await p.evaluate(()=>[document.documentElement.dataset.theme,localStorage.getItem('marco-portfolio-theme'),document.querySelector('[data-theme-button]').title]);ok(now[0]!==was&&now[1]===now[0]&&now[2],path,'전환 안 됨',now.join());
  await c.close();
}));
const done=async()=>{await b.close();server.close();console.log(bad.length?bad.slice(0,60).join('\n')+'\n':'',`${n}개 가운데 문제 ${bad.length}개`);process.exit(bad.length?1:0)};
if(process.argv[2]==='--pages')await done();
// 프로젝트가 여섯을 넘으면 좌우로 넘긴다: 단추, 끝에서 멈춤, 손으로 밀기, 자판
for(const[w,h]of[[390,844],[820,1180],[1024,768],[1440,900]]){
  const c=await b.newContext({viewport:{width:w,height:h},reducedMotion:'reduce'}),p=await c.newPage();p.on('pageerror',e=>fail('넘기기',e.message));await p.goto(U+'/many',{waitUntil:'networkidle'});
  const at=()=>p.evaluate(()=>{const g=document.querySelector('.gs'),r=g.getBoundingClientRect();return[document.querySelector('.pg span').textContent,[...document.querySelectorAll('.gs a.i')].filter(e=>{const q=e.getBoundingClientRect();return q.left>=r.left-1&&q.right<=r.right+1}).map(e=>e.querySelector('.tg span').textContent).join(),[...document.querySelectorAll('.pg button')].map(x=>x.getAttribute('aria-disabled')).join(),document.documentElement.scrollWidth<=innerWidth]});
  const go=async k=>{await p.click(`.pg [data-go="${k}"]`,{force:true});await p.waitForTimeout(250);return at()},same=(a,b,what)=>ok(JSON.stringify(a)===JSON.stringify(b),'넘기기',w,what,JSON.stringify(a));
  const one=['1 / 2','01,02,03,04,05,06','true,false',true],two=['2 / 2','07,08,09','false,true',true];
  same(await at(),one,'처음');same(await go(1),two,'다음');same(await go(1),two,'끝에서 다음');same(await go(-1),one,'이전');
  await p.evaluate(()=>{const g=document.querySelector('.gs');g.scrollLeft=g.scrollWidth});await p.waitForTimeout(250);same(await at(),two,'손으로 밀기');
  await p.evaluate(()=>document.querySelector('.gs .i').focus());await p.waitForTimeout(250);same(await at(),one,'자판으로 앞쪽 프로젝트에 가기');
  if(w>=1180)ok(await p.evaluate(()=>document.documentElement.scrollHeight<=innerHeight+1),'넘기기',w,'한 화면에 들어오지 않음');const tall=await p.$$eval('.gs .s',a=>[...new Set(a.map(e=>Math.round(e.getBoundingClientRect().height)))]);ok(tall.at(-1)-tall[0]<3,'넘기기',w,'면마다 그림 높이가 다름',tall.join());await c.close();
}
// 견본의 테마, 화면 고르기, 영상
for(const lang of ['','/en'])for(const w of [390,1440]){
  const c=await b.newContext({viewport:{width:w,height:900}}),p=await c.newPage();p.on('pageerror',e=>fail('디자인 시스템',e.message));await p.goto(U+lang+'/projects/design-systems/',{waitUntil:'networkidle'});
  const dark=()=>p.$$eval('.p .dark',a=>a.map(e=>getComputedStyle(e).visibility==='visible'&&getComputedStyle(e).clipPath==='inset(0px)').map(Number).join('')),pick=async id=>{await p.evaluate(i=>document.getElementById(i).click(),id);await p.waitForTimeout(900)};
  await p.waitForTimeout(900);ok(await dark()==='000110',lang,w,'혼합',await dark());await pick('sheet-night');ok(await dark()==='111111',lang,w,'다크',await dark());await pick('sheet-day');ok(await dark()==='000000',lang,w,'라이트',await dark());
  const top=()=>p.$$eval('.v',a=>a.filter(e=>getComputedStyle(e).visibility==='visible').map(e=>e.classList[1]).join());
  if(w>900){ok(await top()==='v-sage',lang,'첫 화면',await top());await pick('screen-onyx');ok(await top()==='v-onyx',lang,'고른 화면',await top())}else ok((await top()).split(',').length===6,lang,'휴대폰에서 여섯 화면',await top());
  await p.locator('.mv').first().scrollIntoViewIfNeeded();await p.waitForTimeout(900);const plays=()=>p.$eval('.mv video',v=>!v.paused);ok(await plays(),lang,w,'영상이 돌지 않음');await p.locator('.mv').first().click();ok(!await plays(),lang,w,'눌러도 멈추지 않음');await c.close();
}
// 차트: 막대의 길이가 적힌 값과 같은 비율이고, 보유 기간을 바꾸면 값과 막대가 함께 바뀐다
for(const lang of ['','/en']){
  const c=await b.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}),p=await c.newPage();p.on('pageerror',e=>fail('차트',e.message));await p.goto(U+lang+'/projects/world-export/',{waitUntil:'networkidle'});
  const bars=()=>p.$$eval('section',a=>a.map(s=>{const by=new Map;for(const r of s.querySelectorAll('.rw')){const v=[...r.querySelectorAll('b,b i')].filter(e=>getComputedStyle(e).display!=='none').at(-1).textContent.match(/\d[\d.]*/)[0],k=r.parentElement;by.set(k,[...(by.get(k)||[]),[+v,r.querySelector('rect').getBoundingClientRect().width]])}return[...by.values()]}).flat());
  const right=async what=>{for(const g of await bars()){const k=g.map(([v,w])=>w/v),m=Math.max(...k);ok(k.every(x=>Math.abs(x/m-1)<.02),lang,'막대 비율',what,JSON.stringify(g))}};
  for(const[m,v]of[[3,'19.9%'],[6,'18.9%'],[12,'17.2%']]){await p.evaluate(i=>document.getElementById(i).click(),'hold-'+m);await p.waitForTimeout(60);const now=await p.$eval('.grow+b',e=>[...e.children].filter(x=>getComputedStyle(x).display!=='none').map(x=>x.textContent).join());ok(now===v,lang,'보유 기간',m,now);await right(m)}
  // 맞댄 막대: 고른 기업만 보이고, 위아래 막대의 길이(쌓은 것은 합)와 아래 문장의 증감이 막대에 적힌 값과 맞다
  for(const id of ['zinc','ramen','power','hynix']){await p.evaluate(i=>document.getElementById('case-'+i).click(),id);await p.waitForTimeout(60);const top=await p.$$eval('.fc',a=>a.filter(e=>getComputedStyle(e).visibility==='visible').map(e=>e.classList[1]).join());ok(top==='c-'+id,lang,'고른 기업',id,top);
    const[two,say]=await p.$eval('.c-'+id,f=>[['.fu','.fd'].map(k=>{const s=f.querySelector(k),by=new Map;for(const r of s.querySelectorAll('rect')){const q=r.getBoundingClientRect(),x=Math.round(q.left);by.set(x,(by.get(x)||0)+q.height)}const h=[...by].sort((a,b)=>a[0]-b[0]).map(x=>x[1]),t=[...s.querySelectorAll('text')].map(e=>+e.textContent.replace(/,/g,''));return[h.length,h.at(-1)/h.at(-5),t[1]/t[0]]}),f.querySelector('.say').textContent]);
    const told=[...say.matchAll(/([×+−]?)([\d.]+)(배|%)?/g)].filter(m=>m[1]||m[2].includes('.')).map(m=>m[1]==='×'||m[3]==='배'?+m[2]:1+(m[1]==='−'||say.includes('감소')?-1:1)*m[2]/100);
    two.forEach(([k,x,y],i)=>{ok(k===19,lang,id,'분기 수',k);ok(Math.abs(x/y-1)<.02,lang,'맞댄 막대',id,x,y);ok(Math.abs(told[i]/y-1)<.012,lang,'문장과 막대의 값',id,told[i],y)})}
  // 합쳐진 차트: 매출 막대가 수출 막대 위에 같은 자리, 같은 밑줄로 포개지고 저마다 고점이 같은 높이다. 막대 곁의 값은 위의 두 줄로 옮겨 가 있다
  for(const id of ['hynix','zinc','ramen','power']){await p.evaluate(i=>document.getElementById('case-'+i).click(),id);await p.waitForTimeout(60);const[a,z]=await p.$eval('.c-'+id,folded),hi=q=>Math.min(...q.map(x=>x[1][0]));
    ok(a.length===19&&a.every((x,i)=>Math.abs(x[0]-z[i][0])<=1&&Math.abs(x[1][1]-z[i][1][1])<1&&z[i][1][2]<x[1][2]*.6),lang,'합친 막대의 자리',id);ok(Math.abs(hi(a)-hi(z))<1,lang,'합친 막대의 고점',id,hi(a),hi(z));
    const[num,said,drawn]=await p.$eval('.c-'+id,f=>[[...f.querySelectorAll('.fu text,.fd text,.bt')].some(e=>e.checkVisibility({visibilityProperty:true,opacityProperty:true})),[...f.querySelectorAll('.fv')].filter(e=>e.checkVisibility({visibilityProperty:true,opacityProperty:true})).map(e=>[...e.querySelectorAll('s,b')].map(x=>x.textContent).join()).join('|'),['.fu','.fd'].map(k=>[...f.querySelectorAll(k+' text')].map(x=>x.textContent).join()).join('|')]);ok(!num&&said===drawn,lang,'합친 차트의 글자',id,num,said,drawn)}
  ok(await p.$$eval('.wl',a=>a.filter(e=>getComputedStyle(e).display!=='none').length)===1,lang,'보고서 벽이 하나가 아님');await c.close();
}
// 영상 고르기: 고른 편만 보이고 돌아간다. 주소 끝의 ?clip= 도 그 편을 연다. 분기 매출 막대는 적힌 값과 같은 비율이다
for(const lang of ['','/en'])for(const w of [390,1280]){
  const c=await b.newContext({viewport:{width:w,height:900}}),p=await c.newPage();p.on('pageerror',e=>fail('영상',e.message));await p.goto(U+lang+'/projects/industry-in-a-minute/?clip=hbm',{waitUntil:'networkidle'});await p.waitForTimeout(700);
  const seen=()=>p.$$eval('.f',a=>a.filter(e=>{const r=e.getBoundingClientRect();return r.width>1&&r.left>=0&&r.right<=innerWidth}).map(e=>e.classList[1]).join()),plays=()=>p.$$eval('.f video',a=>a.filter(v=>!v.paused).map(v=>v.closest('.f').classList[1]).join());
  ok(await seen()==='f-hbm',lang,w,'주소로 연 영상',await seen());
  if(w>900)for(const id of ['etch','robot']){await p.evaluate(i=>document.getElementById('film-'+i).click(),id);await p.locator('.fm').scrollIntoViewIfNeeded();await p.waitForTimeout(900);ok(await seen()==='f-'+id&&await plays()==='f-'+id,lang,'고른 영상',id,await seen(),await plays())}
  for(const[x,y]of await p.$$eval('.ch',a=>a.map(s=>{const h=i=>s.querySelectorAll('rect')[i].getBoundingClientRect().height,t=[...s.querySelectorAll('.vl')].map(e=>+e.textContent.replace(/,/g,''));return[h(6)/h(2),t[1]/t[0]]})))ok(Math.abs(x/y-1)<.02,lang,'분기 매출 막대',x,y);await c.close();
}
// 제품 고르기와 겉과 속
for(const lang of ['','/en']){
  const c=await b.newContext({viewport:{width:1280,height:900}}),p=await c.newPage();p.on('pageerror',e=>fail('제품',e.message));await p.goto(U+lang+'/projects/industry-dive/',{waitUntil:'networkidle'});const top=()=>p.$$eval('.v',a=>a.filter(e=>getComputedStyle(e).visibility==='visible').map(e=>e.classList[1]).join());
  for(const id of ['car','starship','spark','mac','lng','phone']){await p.evaluate(i=>document.getElementById('screen-'+i).click(),id);await p.waitForTimeout(720);ok(await top()==='v-'+id,lang,'고른 제품',id,await top())}
  const clip=()=>p.$$eval('.ox img',a=>a.map(e=>getComputedStyle(e).clipPath).map(x=>x==='inset(-20%)').join());ok(await clip()==='false,true',lang,'속이 먼저',await clip());await p.evaluate(()=>document.getElementById('fold-out').click());await p.waitForTimeout(900);ok(await clip()==='true,false',lang,'겉으로 바꿈',await clip());await c.close();
}
// 책장 넘김: 새 양식의 이웃한 두 페이지 사이에서 앞뒤 방향이 맞고, 여러 번 눌러도 빠지지 않는다
{const order=[...readFileSync(file('/'),'utf8').matchAll(/class="i" href="\/projects\/([^/]+)\//g)].map(m=>m[1]),i=order.findIndex((k,j)=>fresh.includes(k)&&fresh.includes(order[j+1]));
if(i>=0){const c=await b.newContext({viewport:{width:1280,height:800}}),p=await c.newPage();p.on('pageerror',e=>fail('책장 넘김',e.message));await p.addInitScript(()=>addEventListener('pagereveal',e=>{const v=e.viewTransition;setTimeout(()=>window.turned=v?[...v.types].join():'없음')}));await p.goto(`${U}/projects/${order[i]}/`,{waitUntil:'networkidle'});
for(let k=0;k<6;k++){await p.click(k%2?'.nx a:first-child':'.nx a:last-child');await p.waitForURL(`**/${order[k%2?i:i+1]}/`);await p.waitForTimeout(700);const t=await p.evaluate(()=>window.turned);ok(t===(k%2?'prev':'next'),'책장 넘김',k,t)}await c.close()}}
// 버튼 크기: 보이는 높이는 휴대폰 36, 그보다 넓은 화면 32를 넘지 않고, 손가락 화면에서 누르는 자리는 위아래로 40을 넘는다
await Promise.all([[390,36,true],[820,32,true],[1440,32,false]].map(async([w,max,touch])=>{const c=await b.newContext({viewport:{width:w,height:900},hasTouch:touch,isMobile:touch,reducedMotion:'reduce'}),p=await c.newPage();for(const u of['/','/about/',...fresh.map(k=>`/en/projects/${k}/`)]){await p.goto(U+u,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);
  for(const[name,h,hit]of await p.evaluate(()=>[...document.querySelectorAll('.sw,a.tg')].filter(e=>e.checkVisibility()).map(e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect(),x=r.left+r.width*.12,own=y=>{const t=document.elementFromPoint(x,y);return !!t&&(t===e||e.contains(t))};let n=0;for(let y=r.top-12;y<r.bottom+12;y++)n+=own(y);return[e.textContent.trim().slice(0,14),r.height,n]}))){ok(h<=max+.5,u,w,'버튼이 큼',name,h);if(touch)ok(hit>=40,u,w,'누르는 자리가 좁음',name,hit)}}await c.close()}));
// 수출과 매출 차트는 펼쳐진 채로 나타나 저절로 합쳐진다. 눈앞에 없으면 기다리고, 기업을 바꾸면 다시 한 번 합쳐진다
await Promise.all([['휴대폰',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}],['컴퓨터',{viewport:{width:1440,height:900}}]].map(async([how,o])=>{const c=await b.newContext(o),p=await c.newPage();p.on('pageerror',e=>fail('차트 합치기',how,e.message));await p.goto(U+'/projects/world-export/',{waitUntil:'networkidle'});
  const now=id=>p.$eval('.c-'+id,folded).then(([a,z])=>{const top=q=>Math.min(...q.map(x=>x[1][0])),low=q=>Math.max(...q.map(x=>x[1][1]));return top(z)>low(a)?'펼침':Math.abs(top(a)-top(z))<1.5&&Math.abs(low(a)-low(z))<1.5?'합침':'움직임'});
  if(how==='휴대폰'){await p.waitForTimeout(3500);ok(await p.$eval('.cs',e=>e.getAnimations({subtree:true}).every(a=>a.playState==='paused'&&a.currentTime===0)),'차트 합치기',how,'보기 전에 움직임');await p.evaluate(()=>document.querySelector('.pl').scrollIntoView({block:'center'}))}else await p.reload({waitUntil:'load'});
  await p.waitForTimeout(900);ok(await now('hynix')==='펼침','차트 합치기',how,'처음에 펼쳐져 있지 않음',await now('hynix'));await p.waitForTimeout(2900);ok(await now('hynix')==='합침','차트 합치기',how,'합쳐지지 않음',await now('hynix'));
  for(const id of ['zinc','ramen','power','hynix']){await p.evaluate(i=>document.getElementById('case-'+i).click(),id);await p.waitForTimeout(800);ok(await now(id)==='펼침','차트 합치기',how,id,'고른 뒤 펼쳐져 있지 않음',await now(id));await p.waitForTimeout(2800);ok(await now(id)==='합침','차트 합치기',how,id,'고른 뒤 합쳐지지 않음',await now(id))}await c.close()}));
// 첫 화면의 그림: 마우스를 올리거나 손가락을 대면 색이 뒤집히면서 한 번 움직이고, 끝나면 처음 자리로 돌아온다. 저절로는 움직이지 않고, 움직임을 줄인 사람에게는 색만 뒤집힌다
await Promise.all([['마우스',{}],['손가락',{viewport:{width:390,height:844},hasTouch:true,isMobile:true}],['움직임 줄임',{reducedMotion:'reduce'}]].map(async([how,o])=>{
  const c=await b.newContext({viewport:{width:1440,height:900},...o}),p=await c.newPage();p.on('pageerror',e=>fail('그림 움직임',how,e.message));await p.addInitScript(()=>{window.seen=new Set;addEventListener('animationstart',e=>{const s=e.target.closest?.('.mo');if(s&&e.animationName!=='focus')seen.add(s.classList[2])})});await p.goto(U+'/',{waitUntil:'networkidle'});await p.waitForTimeout(1200);
  const at=()=>p.$$eval('.mo .ly *:not(.pane,.pane *,.sea,.sea *,.wake,.wake *)',a=>a.map(e=>{const r=e.getBoundingClientRect(),q=e.closest('.mo').getBoundingClientRect();return r.width?[r.left-q.left,r.top-q.top,r.width].map(Math.round).join():''}).join('|')),was=await at(),n=await p.locator('.mo').count(),seen=()=>p.evaluate(()=>[...window.seen].length),on=t=>t.evaluate(e=>e.classList.contains('on'));
  if(how==='손가락'){for(let i=0;i<n;i++){await p.locator('.i').nth(i).evaluate(e=>e.scrollIntoView({block:'center'}));await p.waitForTimeout(250)}ok(await seen()===0,'그림 움직임',how,'대지 않았는데 움직임')}
  for(let i=0;i<n;i++){const t=p.locator('.i').nth(i);if(how==='손가락')await t.evaluate(e=>{e.scrollIntoView({block:'center'});e.dispatchEvent(new PointerEvent('pointerdown',{pointerType:'touch',bubbles:true}))});else await t.hover();ok(await on(t),'그림 움직임',how,i+1,'색이 뒤집히지 않음');await p.waitForTimeout(160)}
  await p.waitForFunction(()=>!document.querySelector('.plays'),null,{timeout:9000}).catch(()=>fail('그림 움직임',how,'끝나지 않음'));const k=await seen();ok(n===6&&k===(how==='움직임 줄임'?0:6),'그림 움직임',how,`${n}칸 가운데 ${k}칸`);
  if(how!=='손가락')await p.mouse.move(2,2);await p.waitForTimeout(700);ok(await p.locator('.i.on').count()===0,'그림 움직임',how,'색이 돌아오지 않음');ok(await at()===was,'그림 움직임',how,'처음 자리로 돌아오지 않음');await c.close()}));
// 공시 그림의 AI: gallery.css 에 적은 자리가 tools/orb.mjs 의 셈과 같다
{const {places}=await import('./orb.mjs'),css=readFileSync(join(root,'assets/gallery.css'),'utf8');for(const[k,v]of Object.entries(places()))ok(v.split(';').every(x=>css.includes(x)),'AI의 자리',k,v)}
// 번호와 앞뒤 이동이 첫 화면의 순서와 같다
for(const l of ['','/en']){const home=readFileSync(file(l+'/'),'utf8'),ids=[...home.matchAll(/class="i" href="([^"]+)"[\s\S]*?<span>(\d\d)<\/span>/g)].map(m=>[m[1],m[2]]);ids.forEach(([h,k],i)=>{const s=readFileSync(file(h),'utf8'),v=/<div class="foot">[\s\S]*?<\/header>/.exec(s)[0].replace(/<\/?(b|div)[^>]*>/g,'');ok(v.replace(/\s+/g,' ').includes(`${k} / ${String(ids.length).padStart(2,'0')}`)&&(!ids[i-1]||v.includes(ids[i-1][0]))&&(!ids[i+1]||v.includes(ids[i+1][0])),h,'번호나 앞뒤 이동이 다름')})}
// 언어를 바꿔도 고른 것이 그대로다
{const c=await b.newContext({viewport:{width:1280,height:900}}),p=await c.newPage();await p.goto(U+'/projects/world-export/',{waitUntil:'networkidle'});await p.evaluate(()=>{for(const i of ['case-ramen','hold-6'])document.getElementById(i).click()});await p.click('.end a[hreflang]');await p.waitForURL('**/en/projects/world-export/');await p.waitForTimeout(300);
const kept=await p.evaluate(()=>[document.getElementById('case-ramen').checked,document.getElementById('hold-6').checked,document.documentElement.lang].join());ok(kept==='true,true,en','언어를 바꾸면 고른 것이 사라짐',kept);await c.close()}
// 없는 주소: 영어 주소에서는 영어로 나온다
for(const[u,l,t]of[['/nothing/','ko','페이지를 찾을 수 없습니다'],['/en/nothing/','en','Page not found']]){const c=await b.newContext({viewport:{width:1280,height:800},reducedMotion:'reduce'}),p=await c.newPage();p.on('pageerror',e=>fail(u,e.message));await p.goto(U+u,{waitUntil:'networkidle'});
  const now=await p.evaluate(()=>[document.documentElement.lang,document.querySelector('.tx b').textContent,document.querySelector('.g a').getAttribute('href').startsWith('/en/'),document.querySelectorAll('header').length].join('|'));ok(now===[l,t,l==='en',1].join('|'),'없는 주소',u,now);
  const was=await p.evaluate(()=>document.documentElement.dataset.theme);await p.click('[data-theme-button]');await p.waitForTimeout(80);ok(await p.evaluate(()=>document.documentElement.dataset.theme)!==was,'없는 주소',u,'화면 전환 안 됨');await c.close()}
// 글꼴: 내려받은 것만 쓴다. α 는 두 글꼴에 없어 기기의 것을 쓴다
await Promise.all(['','/en'].map(async l=>{const c=await b.newContext({viewport:{width:1280,height:900}});for(const u of['/','/about/',...fresh.map(k=>`/projects/${k}/`)]){const p=await c.newPage();await p.goto(U+l+u,{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);const d=await c.newCDPSession(p);await d.send('DOM.enable');await d.send('CSS.enable');const{root:r}=await d.send('DOM.getDocument',{depth:-1});
  const walk=async e=>{const t=(e.children||[]).filter(x=>x.nodeType===3).map(x=>x.nodeValue).join('').trim();if(t&&!/^(SCRIPT|STYLE|TITLE)$/i.test(e.nodeName)){const{fonts}=await d.send('CSS.getPlatformFontsForNode',{nodeId:e.nodeId});for(const f of fonts)ok(f.isCustomFont||f.glyphCount<=(t.match(/α/g)||[]).length,l+u,'기기의 글꼴',f.familyName,t.slice(0,40))}for(const x of e.children||[])await walk(x)};await walk(r);await p.close()}await c.close()}));
// 인쇄: 종이 너비를 넘지 않고, 누르는 것은 빠지고, 수출 사례 넷이 모두 나온다
{const c=await b.newContext({viewport:{width:680,height:1000}}),p=await c.newPage();await p.emulateMedia({media:'print'});for(const l of['','/en'])for(const u of['/','/about/',...fresh.map(k=>`/projects/${k}/`)]){await p.goto(U+l+u,{waitUntil:'load'});if(u.includes('world-export')){const q=await p.$$eval('.fc',a=>a.map(f=>f.querySelector('.pl').getBoundingClientRect().height));ok(q.length===4&&q.every(h=>h>100&&h<220),l,'인쇄','차트 높이',q.join())}await p.evaluate(()=>document.fonts.ready);const[w,sw,f]=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('.sw,.cv nav')].filter(e=>e.checkVisibility()).length,[...document.querySelectorAll('.fc')].filter(e=>getComputedStyle(e).visibility==='visible').length]);ok(w<=0&&!sw,l+u,'인쇄',w,sw);const pale=await p.evaluate(()=>{const L=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]};return[...document.querySelectorAll('body *')].filter(e=>[...e.childNodes].some(x=>x.nodeType===3&&x.data.trim())&&e.checkVisibility()&&getComputedStyle(e).visibility==='visible'&&!e.closest('.sr,.skip,button,svg')&&1.05/(L(getComputedStyle(e).color.match(/[\d.]+/g).slice(0,3).map(Number))+.05)<4.4).map(e=>e.textContent.trim().slice(0,24))});n++;if(pale.length)fail(l+u,'인쇄하면 흐린 글자',pale.slice(0,6).join(' | '));ok(f===(u.includes('world-export')?4:0),l+u,'인쇄에서 사례 수',f)}await c.close()}
// 사이트 지도에 모든 페이지가 있고, 이력서가 목록과 같다
{const m=readFileSync(join(root,'sitemap.xml'),'utf8');for(const l of['','/en'])for(const u of['/','/about/',...fresh.map(k=>`/projects/${k}/`)])ok(m.includes(`<loc>https://marcoyou.github.io${l+u}</loc>`),'사이트 지도에 없음',l+u);
let cv='';try{cv=execFileSync(process.execPath,[join(root,'tools/cv.mjs'),'--check'],{encoding:'utf8'})}catch(e){cv=(e.stdout||'')+(e.stderr||'')}ok(/이력서가 목록과 같음/.test(cv),cv.trim().slice(0,200))}
await done();
