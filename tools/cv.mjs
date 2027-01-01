// 국문과 영문 이력서 PDF를 만든다. 글을 고치면 다시 돌린다
// 경력은 content/cv.json, 프로젝트와 학력, 역량, 보고서, 활동은 content/site.json 에서 온다
//   node tools/cv.mjs          PDF를 쓴다 (글이나 모양이 바뀐 때만)
//   node tools/cv.mjs --check  PDF가 목록보다 오래됐으면 알려 준다
//   node tools/cv.mjs --see 폴더  쪽마다 그림으로도 남긴다
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url)),site=JSON.parse(read(root+'content/site.json','utf8')),cv=JSON.parse(read(root+'content/cv.json','utf8')),id=x=>typeof x==='object'?x.ko:x;
for(const j of site.work){j.cv=cv.work[id(j.title)];j.perf=cv.perf[id(j.title)]}site.study.forEach((j,i)=>{j.cv=cv.study[i]||j.text});
const see=process.argv.includes('--see')&&process.argv[process.argv.indexOf('--see')+1];
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const font=f=>`url(data:font/woff2;base64,${read(root+'assets/'+f).toString('base64')})`;
const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const W={
  ko:{first:1,doc:'이력서',title:'유건호 · Geonho (Marco) You · 이력서',who:'유건호, 퀀트·ESG 애널리스트',work:'경력',own:'개인 프로젝트',research:'발간 연구',papers:'논문, 저서',reports:'보고서',all:n=>`전체 ${n}편은 marcoyou.github.io/about`,acts:'발표, 토론, 방송',study:'학력',more:'자격과 역량',paper:'자격과 수상'},
  en:{first:1,doc:'Curriculum vitae',title:'Geonho (Marco) You · CV',who:'Quant & ESG Analyst, Mirae Asset Securities',work:'Experience',own:'Personal projects',research:'Publications',papers:'Papers and book chapter',reports:'Research reports',all:n=>`All ${n} at marcoyou.github.io/en/about`,acts:'Talks, panels and broadcasts',study:'Education',more:'Credentials and skills',paper:'Credentials'},
};

const css=`
@font-face{font-family:Marco;src:${font('instrument.woff2')} format("woff2");font-weight:400 800}
@font-face{font-family:Marco;src:${font('gallery-ko.woff2')} format("woff2");font-weight:400 800;unicode-range:U+B7,U+1100-11FF,U+3000-303F,U+3130-318F,U+AC00-D7A3}
@page{size:210mm 297mm;margin:0}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font:500 8.7pt/1.52 Marco,sans-serif;letter-spacing:-.018em;color:#211e1c;background:#fff;word-break:keep-all;overflow-wrap:break-word}
a{color:inherit;text-decoration:none}ul,dl{list-style:none}
.p{width:210mm;height:297mm;overflow:hidden;display:flex;flex-direction:column;break-after:page}.p:last-child{break-after:auto}
.top{background:#dad4c9;padding:8mm 17mm 7.4mm}
.bar{display:flex;gap:6mm;font-size:8.4pt}.bar b{font-weight:700}.bar span{margin-left:auto}
/* 사이트 표지처럼 이름이 선 상자의 모서리를 끊고 들어가고, 이름 뒤에 연필로 그린 Marco 가 놓인다 */
.nm{--n:13.6mm;position:relative;isolation:isolate;margin-top:11.2mm}.sk{position:absolute;z-index:-1;left:calc(-.25*var(--n));top:calc(-.72*var(--n));width:calc(4.106*var(--n));height:auto}
h1{font-size:var(--n);line-height:.89;font-weight:700;letter-spacing:-.052em;margin-left:-.02em}
.nm::before,.nm::after{content:"";position:absolute;right:0;bottom:0;border:0 solid}
.nm::before{left:calc(.388*var(--n));top:calc(1.05*var(--n));border-width:0 0 .26mm .26mm}
.nm::after{left:calc(5.6*var(--n));top:calc(.47*var(--n));border-width:.26mm .26mm 0 0}
.nm div{margin:4mm 8mm 0 calc(.72*var(--n));padding-bottom:4.1mm}.nm b{display:block;font-weight:800;font-size:10.8pt;letter-spacing:-.03em}.nm p{font-size:9pt;line-height:1.58;margin-top:.8mm;text-wrap:pretty}
.in{padding:6.5mm 17mm 0;flex:1;display:flex;flex-direction:column;justify-content:space-between}.in.two{padding:4.6mm 17mm 11mm}.in.two .jb>li{padding:1.4mm 0 1.6mm}.in.one{padding-bottom:10mm}
.run{display:flex;padding:8.4mm 17mm 0;font-size:8.4pt}.run b{font-weight:700}.run span{margin-left:auto}
h2{font-size:14pt;font-weight:800;letter-spacing:-.045em;line-height:1.1;display:flex;align-items:baseline;justify-content:space-between}h2 small{font-size:8pt;font-weight:500;letter-spacing:-.01em;color:#6b645a}
h3{font-size:8.6pt;font-weight:700;letter-spacing:-.02em;color:#6b645a;margin-top:2.6mm}
.jb{border-top:.26mm solid;margin-top:2.2mm}.jb>li{display:grid;grid-template-columns:27mm minmax(0,1fr);padding:2.1mm 0 2.3mm;border-bottom:.18mm solid #d9d2c6}.jb>li:last-child{border-bottom:0;padding-bottom:0}
.dt{color:#6b645a;font-size:8.1pt;line-height:1.5;padding-top:.35mm}.dt :is(b,span){display:block}.dt b{color:#211e1c;font-weight:700}
.hd{font-size:9.6pt;line-height:1.45}.hd b{font-weight:800;font-size:10.4pt;letter-spacing:-.035em;margin-right:2mm}.hd i{font-style:normal;font-weight:600}
dl{display:grid;grid-template-columns:25mm minmax(0,1fr);gap:1.05mm 0;margin-top:1.1mm}dt{font-weight:700}dd{text-wrap:pretty}dd small{font-size:7.7pt;color:#6b645a;letter-spacing:-.01em;display:block;line-height:1.5}:lang(en) dl{grid-template-columns:29mm minmax(0,1fr)}
/* 첫 쪽은 남는 자리를 회사 사이에 나눈다. 영문은 글이 길어 글자를 조금 줄인다 */
.in.one .jb>li{padding:2mm 0 2.2mm}.in.one dl{gap:.9mm 0}:lang(en) .in.one .jb>li{padding:2.7mm 0 2.9mm}
:lang(en) body{font-size:8.25pt;line-height:1.47}:lang(en) .jb>li,:lang(en) .kv{grid-template-columns:30mm minmax(0,1fr)}:lang(en) .dt{font-size:7.9pt}:lang(en) .li b{font-size:8.5pt}:lang(en) .hd{font-size:9.1pt}:lang(en) .hd b{font-size:9.9pt}
.pf{width:100%;border-collapse:collapse;margin:1.5mm 0 .6mm;border-block:.18mm solid #beb5a7;font-size:8.3pt}.pf th,.pf td{text-align:left;padding:.75mm 3mm .75mm 0;font-weight:500;white-space:nowrap}.pf th{color:#6b645a;font-size:7.8pt}.pf td:first-child,.pf td:nth-child(2){font-weight:700}.pf tr+tr td{border-top:.18mm solid #d9d2c6}.pf+small{display:block;font-size:7.6pt;color:#6b645a;letter-spacing:-.01em;margin-bottom:.4mm}:lang(en) .pf{font-size:7.9pt}:lang(en) .pf th{font-size:7.4pt}
.bu{margin-top:.5mm}dd .bu{margin-top:0}.bu li{position:relative;padding-left:3mm;text-wrap:pretty}.bu li::before{content:"";position:absolute;left:0;top:.72em;width:1.5mm;border-top:.22mm solid #6b645a}
.li{border-top:.26mm solid;margin-top:2.2mm}h3+.li{margin-top:1.2mm;border-top-width:.18mm;border-color:#beb5a7}.li.c2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:8mm}
.li li{padding:1.15mm 0 1.25mm;border-bottom:.18mm solid #d9d2c6;line-height:1.46}.li.c2>li:nth-last-child(-n+2):nth-child(odd),.li.c2>li:last-child,.li>li:last-child{border-bottom:0}
.li b{font-weight:700;font-size:8.9pt;letter-spacing:-.025em}.li .t{display:flex;justify-content:space-between;gap:4mm}.da{font-weight:500;font-size:8pt;color:#6b645a;white-space:nowrap;letter-spacing:-.01em;font-variant-numeric:normal}.li p{color:#4e4841;text-wrap:pretty}
.kv{border-top:.26mm solid;margin-top:2.2mm;padding-top:1.6mm;display:grid;grid-template-columns:27mm minmax(0,1fr);gap:.7mm 0}.kv b{font-weight:700}
.nw{white-space:nowrap}.dot{margin-inline:-.09em}`;

const make=lang=>{
  const w=W[lang],t=x=>x==null?'':typeof x==='object'?x[lang]:x;
  const say=x=>esc(t(x)).replace(/·/g,'<span class="dot">·</span>').replace(/[\d.,]+%[가-힣]+/g,'<span class="nw">$&</span>');
  const when=d=>lang==='ko'?d.replace('now','현재'):d.replace(/(\d{4})\.(\d\d)/g,(_,y,m)=>`${MON[m-1]} ${y}`).replace('now','present');
  const base=`https://marcoyou.github.io${lang==='ko'?'':'/en'}`,go=(u,x)=>u?`<a href="${esc(/^https?:/.test(u)?u:'https://marcoyou.github.io'+u)}">${x}</a>`:x;
  const head=j=>`<p class="dt">${j.degree?`<b>${t(j.degree)}</b><span>${when(j.date)}</span>`:`<span>${when(j.date)}</span>${j.place?`<span>${t(j.place)}</span>`:''}`}</p>`; // 학력은 장소 대신 학위를 앞에 적는다
  const perf=f=>`<table class="pf"><tr>${t(f.head).map(x=>`<th>${say(x)}</th>`).join('')}</tr>${f.rows.map(r=>`<tr>${t(r).map(x=>`<td>${say(x)}</td>`).join('')}</tr>`).join('')}</table><small>${say(f.foot)}</small>`;
  const job=j=>`<li>${head(j)}<div><p class="hd"><b>${say(j.title)}</b><i>${say(j.role)}</i></p>${Array.isArray(j.cv)?(rows=>j.perf?rows(j.cv.slice(0,j.perf.after))+perf(j.perf)+rows(j.cv.slice(j.perf.after)):rows(j.cv))(L=>`<dl>${L.map(x=>`<dt>${say(x.key)}</dt><dd>${points(x.text)}</dd>`).join('')}</dl>`):points(j.cv)}</div></li>`;
  const points=x=>`<ul class="bu">${[t(x)].flat().map(y=>`<li>${say(y)}</li>`).join('')}</ul>`;
  const row=(title,date,note,url)=>`<li><div class="t"><b>${go(t(url),say(title))}</b>${date?`<span class="da">${when(date)}</span>`:''}</div>${note?`<p>${say(note)}</p>`:''}</li>`;
  const pick=(L,names)=>names.map(n=>L.find(r=>(r.title.ko||r.title)===n)||(()=>{throw new Error('목록에 없음: '+n)})()).sort((a,b)=>a.date<b.date?1:-1),acts=pick(site.acts,cv.acts),reports=pick(site.reports,cv.reports),papers=pick(site.papers,cv.papers);
  const own=[...site.projects.map(p=>({title:p.name,url:`${base}/projects/${p.id}/`,note:p.own}))],skills=site.skills.filter(x=>!x.date).map(x=>[x.title,x.note]);
  skills.splice(-1,0,[w.paper,cv.award]);
  const parts=[
`<div><h2>${w.work}</h2><ul class="jb">${site.work.map(job).join('')}</ul></div>`,
`<div><h2>${w.study}</h2><ul class="jb">${site.study.map(s=>`<li>${head(s)}<div><p class="hd"><b>${say(s.title)}</b><i>${say(s.role)}</i></p>${points(s.cv)}</div></li>`).join('')}</ul></div>`,
`<div><h2>${w.own}</h2><ul class="li c2">${own.map(p=>row(p.title,'',p.note,p.url)).join('')}</ul></div>`,
`<div><h2>${w.research}<small>${w.all(site.reports.length+site.papers.length)}</small></h2><h3>${w.papers}</h3><ul class="li">${papers.map(p=>row(p.title,p.date,p.note,p.url)).join('')}</ul><h3>${w.reports}</h3><ul class="li c2">${reports.map(r=>row(r.title,r.date,'',r.url)).join('')}</ul></div>`,
`<div><h2>${w.acts}</h2><ul class="li c2">${acts.map(a=>row(cv.short[t(a.title)]||a.title,a.date,a.role,a.links?.[0]?.[1])).join('')}</ul></div>`,
`<div><h2>${w.more}</h2><div class="kv">${skills.map(([a,b])=>`<b>${say(a)}</b><p>${say(b)}</p>`).join('')}</div></div>`];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(w.title)}</title><style>${css}</style></head><body>
<section class="p"><header class="top"><p class="bar"><b>${w.doc}</b><a href="${base}/">marcoyou.github.io</a><a href="https://www.linkedin.com/in/gyou">linkedin.com/in/gyou</a><a href="https://github.com/MarcoYou">github.com/MarcoYou</a><span>${when(cv.date)}</span></p>
<div class="nm"><img class="sk" src="data:image/webp;base64,${read(root+'assets/gallery/marco.webp').toString('base64')}" alt="Marco"><h1>Geonho You</h1><div><b>${say(w.who)}</b><p>${say(cv.text)}</p></div></div></header>
<div class="in one">${parts.slice(0,w.first).join('')}</div></section>
<section class="p"><p class="run"><b>Geonho You</b><span>2 / 2</span></p><div class="in two">${parts.slice(w.first).join('')}</div></section></body></html>`;
};

const html={ko:make('ko'),en:make('en')},sum=createHash('sha1').update(html.ko+html.en).digest('hex'),log=root+'content/cv.sum',was=existsSync(log)?read(log,'utf8').trim():'';
if(process.argv.includes('--check')){console.log(was===sum?'이력서가 목록과 같음':'이력서가 목록보다 오래됨 → node tools/cv.mjs');if(was!==sum)process.exitCode=1}
else if(was===sum&&!see)console.log('바뀐 것이 없음');
else{
  let chromium;try{({chromium}=createRequire(import.meta.url)('playwright'))}catch{({chromium}=createRequire('/')('playwright'))}
  const b=await chromium.launch(),bad=[];
  for(const lang of ['ko','en']){
    const p=await b.newPage({viewport:{width:794,height:1123},deviceScaleFactor:2});await p.setContent(html[lang],{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.emulateMedia({media:'print'});
    await p.evaluate(async()=>{const i=document.querySelector('.sk'),c=document.createElement('canvas'),k=i.getBoundingClientRect().width/96*300/i.naturalWidth;if(k>=1)return;c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(i,0,0,c.width,c.height);i.src=c.toDataURL();await i.decode()});
    // 쪽 밖으로 넘치거나, 빈 글자가 있거나, 낱말이 갈라지면 쓰지 않는다
    const r=await p.evaluate(()=>{const out=[],mm=96/25.4;for(const[i,s]of[...document.querySelectorAll('.p')].entries()){const a=s.getBoundingClientRect(),k=[...s.querySelectorAll('.in>div')],end=k.at(-1).getBoundingClientRect().bottom,gap=(a.bottom-end)/mm;out.push(`${i+1}쪽 아래 여백 ${gap.toFixed(1)}mm`+(k.length>1?`, 묶음 사이 ${((k[1].getBoundingClientRect().top-k[0].getBoundingClientRect().bottom)/mm).toFixed(1)}mm`:''));if(gap<9)out.push('!쪽이 넘침')}
      const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const t=w.currentNode;for(const m of t.data.matchAll(/\S+/g)){const g=document.createRange();g.setStart(t,m.index);g.setEnd(t,m.index+m[0].length);const q=[...g.getClientRects()].filter(x=>x.width>.5);if(new Set(q.map(x=>Math.round(x.top))).size>1&&!/[-–/]/.test(m[0]))out.push('!낱말 끊김 '+m[0]);if(q.some(x=>x.right>794-17*mm+1))out.push('!여백을 넘음 '+m[0])}}for(const e of document.querySelectorAll('table,ul,dl'))if(e.getBoundingClientRect().right>794-17*mm+1)out.push('!여백을 넘는 표 '+e.textContent.slice(0,20));return out});
    console.log(lang,r.join(' | '));if(r.some(x=>x[0]==='!'))bad.push(lang);
    if(see)for(const[i,s]of(await p.$$('.p')).entries())await s.screenshot({path:`${see}/cv-${lang}-${i+1}.png`});
    if(!bad.length)await p.pdf({path:`${root}assets/marco-you-${lang}.pdf`,preferCSSPageSize:true,printBackground:true,tagged:true});await p.close();
  }
  await b.close();if(bad.length)process.exitCode=1;else writeFileSync(log,sum+'\n');
}
