// 첫 화면과 About을 실제 브라우저로 열어 확인한다: node tools/test.mjs
// 가로 넘침, 낱말 끊김, 글자 겹침과 잘림, 없는 링크, 보안 규칙 오류, 색 대비, 자판 이동, 어두운 화면 저장
import {createServer} from 'node:http';import {readFileSync,existsSync,statSync} from 'node:fs';import {join,extname} from 'node:path';import {createRequire} from 'node:module';import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));let chromium;try{({chromium}=createRequire(import.meta.url)('playwright'))}catch{({chromium}=createRequire('/')('playwright'))}
const type={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.pdf':'application/pdf','.mp4':'video/mp4'};
const file=u=>{let f=join(root,decodeURIComponent(new URL(u,'http://x').pathname));if(existsSync(f)&&statSync(f).isDirectory())f=join(f,'index.html');return existsSync(f)?f:null};
const server=createServer((q,r)=>{const f=file(q.url);if(!f){r.writeHead(404);return r.end()}r.writeHead(200,{'content-type':type[extname(f)]||'application/octet-stream'});r.end(readFileSync(f))}).listen(0);
const U=`http://127.0.0.1:${server.address().port}`,pages=['/','/about/','/en/','/en/about/'],sizes=[[320,640],[360,740],[390,844],[430,932],[600,900],[768,1024],[820,1180],[1024,768],[1180,820],[1280,620],[1280,800],[1440,900],[1920,1080]];
const bad=[];let n=0;const fail=(...a)=>bad.push(a.join(' ')),ok=(c,...a)=>{n++;if(!c)fail(...a)};
const b=await chromium.launch();
const jobs=[];for(const path of pages)for(const theme of ['light','dark'])jobs.push([path,theme]);
await Promise.all(jobs.map(async([path,theme])=>{
  const c=await b.newContext();const p=await c.newPage();if(theme==='dark')await p.addInitScript(()=>localStorage.setItem('marco-portfolio-theme','dark'));
  p.on('console',m=>['error','warning'].includes(m.type())&&fail(path,theme,m.text().slice(0,160)));p.on('pageerror',e=>fail(path,theme,e.message));p.on('response',r=>r.status()>399&&fail(path,r.status(),r.url()));
  await p.emulateMedia({reducedMotion:'reduce'});await p.goto(U+path,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  for(const[w,h]of sizes){
    await p.setViewportSize({width:w,height:h});await p.waitForTimeout(60);
    const r=await p.evaluate(()=>{
      const out=[],W=innerWidth,vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>1&&r.height>1&&s.visibility!=='hidden'&&!e.closest('.sr,.skip')};
      if(document.documentElement.scrollWidth>W)out.push('가로 넘침 '+document.documentElement.scrollWidth);
      const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),boxes=[];
      while(tw.nextNode()){const t=tw.currentNode,e=t.parentElement;if(!t.data.trim()||!vis(e))continue;
        for(const m of t.data.matchAll(/\S+/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const q=[...g.getClientRects()].filter(x=>x.width>.5);if(!q.length)continue;
          if(new Set(q.map(x=>Math.round(x.top))).size>1&&!/[-–/]/.test(m[0]))out.push('낱말 끊김 '+m[0]);
          const x=q[0];if(x.left<-1||q.at(-1).right>W+1)out.push('화면 밖 '+m[0]);boxes.push([x.left,x.top,x.right,x.bottom,m[0],e])}}
      for(let i=0;i<boxes.length;i++)for(let j=i+1;j<boxes.length;j++){const[a,b,c,d,s,e]=boxes[i],[A,B,C,D,S,E]=boxes[j];if(e.contains(E)||E.contains(e)||e===E)continue;const x=Math.min(c,C)-Math.max(a,A),y=Math.min(d,D)-Math.max(b,B);if(x>2&&y>4)out.push('겹침 '+s+' / '+S)}
      // 발간 연구 칸과 선 상자 안의 글이 칸을 벗어나지 않는다
      for(const k of document.querySelectorAll('.pb,.nm')){const r=k.getBoundingClientRect();for(const x of k.querySelectorAll('p,b,h3')){const q=x.getBoundingClientRect();if(q.bottom>r.bottom+1||q.right>r.right+1)out.push('칸 밖 '+x.textContent.slice(0,20))}}
      for(const i of document.images)if(!i.complete||!i.naturalWidth)out.push('그림 없음 '+i.src);
      // 휴대폰에서 누르는 자리는 24픽셀 이상
      if(W<640)for(const a of document.querySelectorAll('a,button')){if(!vis(a))continue;const q=a.getBoundingClientRect();if(q.height<24||q.width<17)out.push('누르는 자리 작음 '+a.textContent.trim().slice(0,20)+' '+Math.round(q.width)+'x'+Math.round(q.height))}
      return [...new Set(out)];
    });n+=6;r.forEach(x=>fail(path,theme,w+'x'+h,x));
    const fit=await p.evaluate(()=>[scrollY,document.documentElement.scrollHeight,innerHeight]);if(!path.includes('about')&&w>=1180&&h>=700)ok(fit[1]<=fit[2]+1,path,w+'x'+h,'한 화면에 들어오지 않음',fit[1]);
  }
  // 색 대비: 글자와 바로 뒤 바탕
  const low=await p.evaluate(()=>{const L=c=>{const f=c.map(v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4});return .2126*f[0]+.7152*f[1]+.0722*f[2]},rgb=s=>s.match(/[\d.]+/g).map(Number);const out=[];for(const e of document.querySelectorAll('p,b,h1,h2,h3,span,a,div,em')){if(![...e.childNodes].some(x=>x.nodeType===3&&x.data.trim())||e.closest('.sr,.skip'))continue;let f=rgb(getComputedStyle(e).color),o=1,x=e,bg;while(x){const s=getComputedStyle(x);o*=+s.opacity;const c=rgb(s.backgroundColor);if((c[3]??1)>0){bg=c;break}x=x.parentElement}f=f.slice(0,3).map((v,i)=>v*o+bg[i]*(1-o));const a=L(f),b=L(bg),k=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(k<4.5)out.push(e.textContent.trim().slice(0,18)+' '+k.toFixed(2))}return[...new Set(out)]});n++;low.forEach(x=>fail(path,theme,'대비 낮음',x));
  // 링크
  if(theme==='light')for(const h of await p.$$eval('a[href^="/"]',a=>a.map(x=>x.getAttribute('href'))))ok(file(h),path,'없는 링크',h);
  // 자판 이동과 화면 전환
  await p.setViewportSize({width:1280,height:800});await p.evaluate(()=>{scrollTo(0,0);document.activeElement?.blur()});const seen=[];for(let i=0;i<8;i++){await p.keyboard.press('Tab');seen.push(await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e);return e.className==='skip'?'건너뛰기':(e.getAttribute('aria-label')||e.textContent).trim().slice(0,12)+(s.outlineStyle==='none'?' 테두리없음':'')}))}ok(seen[0]==='건너뛰기'&&!seen.some(x=>x.includes('테두리없음')),path,'자판 이동',seen.join(' > '));
  const was=await p.evaluate(()=>document.documentElement.dataset.theme);ok(was===theme,path,'저장한 화면이 아님',was);await p.click('[data-theme-button]');await p.waitForTimeout(60);const now=await p.evaluate(()=>[document.documentElement.dataset.theme,localStorage.getItem('marco-portfolio-theme'),document.querySelector('[data-theme-button]').title]);ok(now[0]!==was&&now[1]===now[0]&&now[2],path,'전환 안 됨',now.join());
  await c.close();
}));
// 번호와 앞뒤 이동이 첫 화면의 순서와 같다
for(const l of ['','/en']){const home=readFileSync(file(l+'/'),'utf8'),ids=[...home.matchAll(/class="i" href="([^"]+)"[\s\S]*?<span>(\d\d)<\/span>/g)].map(m=>[m[1],m[2]]);ids.forEach(([h,k],i)=>{const s=readFileSync(file(h),'utf8'),v=/<nav class="index-nav"[\s\S]*?<\/nav>/.exec(s)[0];ok(v.includes(`<span>${k} `)&&v.includes(`</span> ${String(ids.length).padStart(2,'0')}<`)&&(!ids[i-1]||v.includes(ids[i-1][0]))&&(!ids[i+1]||v.includes(ids[i+1][0])),h,'번호나 앞뒤 이동이 다름')})}
await b.close();server.close();console.log(bad.length?bad.slice(0,60).join('\n')+'\n':'',`${n}개 가운데 문제 ${bad.length}개`);process.exit(bad.length?1:0);
