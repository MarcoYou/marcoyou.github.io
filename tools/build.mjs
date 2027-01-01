// content/site.json 하나로 첫 화면, About, 프로젝트 번호와 앞뒤 이동을 한국어와 영어로 함께 쓴다.
// 프로젝트 페이지의 글은 content/pages/이름.mjs 에 있다. 검색 엔진이 읽는 sitemap.xml 과 robots.txt, README 의 소개와 표도 쓴다.
//   node tools/build.mjs          페이지를 쓴다
//   node tools/build.mjs --check  목록과 페이지가 어긋나면 알려 준다
//   node tools/build.mjs --many 9 프로젝트가 아홉 개일 때의 첫 화면을 쓰지 않고 보여 준다 (시험용)
import {readFileSync as read,writeFileSync,existsSync,mkdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {STAGE} from './stage.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const site=JSON.parse(read(root+'content/site.json','utf8'));
const check=process.argv.includes('--check'),many=+process.argv[process.argv.indexOf('--many')+1]*process.argv.includes('--many');
const SITE='https://marcoyou.github.io';
const MAX=6; // 첫 화면은 여섯 칸씩. 일곱 번째부터는 좌우로 넘긴다
if(many)site.projects=Array.from({length:many},(_,i)=>site.projects[i%site.projects.length]);
const stale=[];
const put=(path,text)=>{if(many)return;const now=existsSync(root+path)?read(root+path,'utf8'):'';if(now===text)return;if(check)stale.push(path);else{writeFileSync(root+path,text);console.log('썼음',path)}};
const v=f=>`/assets/${f}?v=${createHash('sha1').update(read(root+'assets/'+f)).digest('hex').slice(0,10)}`;
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const no=i=>String(i+1).padStart(2,'0');
// WebP 그림의 가로와 세로
const dim=f=>{const b=read(root+'assets/'+f),k=b.toString('latin1',12,16);return k==='VP8X'?[1+b.readUIntLE(24,3),1+b.readUIntLE(27,3)]:k==='VP8L'?[1+(b.readUInt32LE(21)&0x3fff),1+(b.readUInt32LE(21)>>>14&0x3fff)]:[b.readUInt16LE(26)&0x3fff,b.readUInt16LE(28)&0x3fff]};
const pages={};for(const p of site.projects)if(existsSync(root+`content/pages/${p.id}.mjs`))pages[p.id]=(await import(new URL(`../content/pages/${p.id}.mjs`,import.meta.url))).default;

const W={
  ko:{home:'/',about:'/about/',projects:'개인 프로젝트',own:'개인 프로젝트',before:'이전 프로젝트',after:'다음 프로젝트',home1:'첫 화면',about1:'만든 사람',pdf:['국문 이력서','ko'],pdf2:['영문 이력서','en'],work:'경력',study:'학력',more:'자격과 역량',done:'활동',press:'언론 인용',research:'발간 연구',reports:'보고서',papers:'논문, 저서, 기고',
    who:'유건호',foot:'<b>유건호</b>',firm:['미래에셋증권','투자전략팀'],sel:'주요 작업',back:'이전 여섯 개',on:'다음 여섯 개',skip:'본문으로 이동',nav:'메뉴',tab:'새 탭에서 열기',play:'재생',stop:'멈춤',dark:'어두운 화면으로 전환',light:'밝은 화면으로 전환',other:['EN','English'],
    title:'유건호 · Geonho (Marco) You · 퀀트·ESG 리서치',atitle:'About · 유건호 · Geonho (Marco) You',kinds:{tool:'도구',research:'리서치',film:'영상',design:'디자인'}},
  en:{home:'/en/',about:'/en/about/',projects:'Personal projects',own:'Personal project',before:'Previous project',after:'Next project',home1:'First page',about1:'Who made these',pdf:['English CV','en'],pdf2:['Korean CV','ko'],work:'Experience',study:'Education',more:'Credentials and skills',done:'Talks and events',press:'Quoted in the press',research:'Publications',reports:'Research reports',papers:'Papers, chapter and column',
    who:'Geonho You',foot:'Based in <br><b>Seoul</b>',firm:['Mirae Asset Securities','Investment Strategy'],sel:'Selected work',back:'Previous six',on:'Next six',skip:'Skip to content',nav:'Menu',tab:'opens in a new tab',play:'play',stop:'pause',dark:'Switch to dark mode',light:'Switch to light mode',other:['KO','한국어'],
    title:'Geonho (Marco) You · Quant & ESG Research',atitle:'About · Geonho (Marco) You',kinds:{tool:'Tool',research:'Research',film:'Film',design:'Design'}},
};

const L404={ko:['페이지를 찾을 수 없습니다','주소가 바뀌었거나 없는 페이지입니다. 프로젝트에서 이어 보세요.'],en:['Page not found','The address has changed or never existed. Carry on with the projects.']},lostAll={};let lostPage='';
for(const lang of ['ko','en']){
  const w=W[lang],o=lang==='ko'?'en':'ko',base=lang==='ko'?'':'/en';
  const t=x=>x==null?'':typeof x==='object'?x[lang]:x;
  // 가운뎃점은 글꼴에서 양옆이 붙으므로 틈을 준다
  const say=x=>esc(t(x)).replace(/·/g,'<span class="dot">·</span>').replace(/[\d.,]+%[가-힣]+|(?<![\w-])[A-Za-z]+(?:-[a-z]+)+(?![\w-])/g,'<span class="nw">$&</span>'); // 9%인 의 숫자와 조사, t-statistic 과 price-to-book 같은 말이 줄 끝에서 갈라지지 않게 묶는다
  const out=u=>/^https?:/.test(u)?' target="_blank" rel="noopener noreferrer"':'';
  const tab=u=>/^https?:/.test(u)?`<span class="sr"> ${w.tab}</span>`:'';

  const card=n=>existsSync(root+`assets/share-${n}-${lang}.jpg`)?`share-${n}-${lang}.jpg`:`share-${n}.jpg`; // 링크를 보낼 때 뜨는 그림. 한글이 든 것만 영어판이 따로 있다
  // 스타일을 글자와 스크립트보다 먼저 부른다. 늦으면 책장 넘김 효과가 빠진다
  const person=JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Geonho You',alternateName:['유건호','Marco You'],url:SITE+base+'/',image:SITE+'/assets/about/marco-you.webp',jobTitle:t(site.role),worksFor:{'@type':'Organization',name:t(site.work[0].title)},alumniOf:['Paris School of Economics','École des Ponts ParisTech','Université Paris-Panthéon-Assas'].map(name=>({'@type':'CollegeOrUniversity',name})),sameAs:['https://www.linkedin.com/in/gyou','https://github.com/MarcoYou']}).replace(/</g,'\\u003c');
  const head=(title,text,path,view,share='gallery',alt=title)=>`<!doctype html>
<html lang="${lang}" data-theme="light" data-view="${view}"${view==='project'?` data-order="${site.projects.map(p=>p.id).join(' ')}"`:''}>
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; script-src 'self'; img-src 'self' data:; media-src 'self'; style-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; object-src 'none'">
<meta name="referrer" content="no-referrer"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#dbd5ca">
<title>${esc(title)}</title><meta name="description" content="${esc(text)}">
${view==='lost'?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${SITE}${base}${path}"><link rel="alternate" hreflang="ko" href="${SITE}${path}"><link rel="alternate" hreflang="en" href="${SITE}/en${path}"><link rel="alternate" hreflang="x-default" href="${SITE}/en${path}">`}
<meta property="og:title" content="${esc(title)}"><meta property="og:site_name" content="Geonho You"><meta property="og:type" content="website"><meta property="og:description" content="${esc(text)}"><meta property="og:locale" content="${lang==='ko'?'ko_KR':'en_US'}"><meta property="og:url" content="${SITE}${base}${path}"><meta property="og:image" content="${SITE}/assets/${card(share)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(alt)}"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="${v('gallery.css')}">
<link rel="icon" href="/assets/icon.svg" type="image/svg+xml"><link rel="icon" href="/assets/icon-48.png" type="image/png" sizes="48x48"><link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="preload" as="font" href="/assets/instrument.woff2" type="font/woff2" crossorigin>${lang==='ko'?'<link rel="preload" as="font" href="/assets/gallery-ko.woff2" type="font/woff2" crossorigin>':''}
<script src="${v('theme.js')}"></script>${view==='project'?`<script src="${v('turn.js')}"></script>`:''}<script defer src="${v('gallery.js')}"></script>${view==='home'||view==='about'?`\n<script type="application/ld+json">${person}</script>`:''}
</head>`;

  const cover=(path,h1,kind,role,text,foot,photo='')=>`<header class="cv">
<nav aria-label="${w.nav}">${path==='/'?'':`<a class="home" href="${w.home}">Geonho You</a>`}<a href="${w.about}"${path==='/about/'?' aria-current="page"':''}>About</a><a href="https://www.linkedin.com/in/gyou" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr"> ${w.tab}</span></a><a href="https://github.com/MarcoYou" target="_blank" rel="noopener noreferrer">GitHub<span class="sr"> ${w.tab}</span></a>
<span class="end"><button type="button" data-theme-button data-light="${w.dark}" data-dark="${w.light}" aria-label="${w.dark}"><svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/></svg></button><a href="${o==='ko'?'':'/en'}${path==='/404.html'?'/':path}" lang="${o}" hreflang="${o}" aria-label="${w.other[1]}">${w.other[0]}</a></span></nav>
<div class="nm${kind}">${photo}<h1>${h1}</h1><div class="tx"><b>${role}</b><p>${text}</p></div></div>
<div class="foot">${foot||`<div>${w.foot}</div><div>${w.firm[0]} <br><b>${w.firm[1]}</b></div><div>${w.sel} <br><b>${site.year}</b></div>`}</div>
</header>`;
  const keep=x=>x.replace(/약 (?=\d)/g,'약&nbsp;').replace(/\bc\. (?=\d)/g,'c.&nbsp;');
  const page=(path,view,title,text,cv,main,cls,share,more='')=>`${head(title,text,path,view,share)}
<body><a class="skip" href="#main">${w.skip}</a>
<div class="bk">
${keep(cv)}
<main id="main" class="ct ${cls}" tabindex="-1">
${keep(main)}
</main>
</div>${more}</body></html>
`;

  // 첫 화면: 여섯 칸씩, 일곱 번째 프로젝트부터는 좌우로 넘긴다
  const arrow=d=>`<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d<0?'M19 12H5m5.5-5.5L5 12l5.5 5.5':'M5 12h14m-5.5-5.5L19 12l-5.5 5.5'}"/></svg>`;
  const own=f=>{const x=f.replace('/',`/${lang}/`);return existsSync(root+'assets/'+x)?x:f}; // 글자가 든 그림은 언어마다 따로 둔다
  const art=(p,load)=>{const pic=(f,w,h)=>`<img src="${v(own(`gallery/${f}.webp`))}" width="${w}" height="${h}" alt=""${load}>`;return STAGE[p.id]?`<div class="s mo ${p.tile}"><div class="ly">${STAGE[p.id](pic,p)}</div></div>`:`<div class="s ${p.tile}">${pic(p.id,...p.size)}</div>`};
  const tile=(p,i)=>`<a class="i" href="${base}/projects/${p.id}/">${art(p,i<2?'':' loading="lazy"')}<h3 class="tg"><span>${no(i)}</span><span>${esc(p.name)}</span></h3><p class="ab">${say(p.note)}</p></a>`; // note: 이름 밑의 설명. 무엇인지 한 문장, 무엇을 해 주는지 한 문장
  const cards=site.projects.map(tile),grids=[];if(cards.length>MAX)while(cards.length%MAX)cards.push('<div class="i no" aria-hidden="true"><div class="s"></div><h3 class="tg"><span>&nbsp;</span></h3><div class="de"><p>&nbsp;</p><p class="ab">&nbsp;<br>&nbsp;</p></div></div>'); // 빈 칸도 자리를 차지해야 면마다 그림 크기가 같다
  const first=cards.slice(0,MAX).join('\n');while(cards.length)grids.push(`<div class="g">\n${cards.splice(0,MAX).join('\n')}\n</div>`);
  const sketch=`<img class="sk" src="${v('gallery/marco.webp')}" width="${dim('gallery/marco.webp')[0]}" height="${dim('gallery/marco.webp')[1]}" alt="Marco">`; // 이름 뒤의 연필 스케치. tools/sketch.py 로 그린다
  const home=page('/','home',w.title,t(site.line),cover('/','Geonho <br>You',' real',say(site.role),say(site.line),'',sketch),grids.length<2?`<h2>${w.projects}</h2>\n${grids[0]}`:
`<div class="hd"><h2>${w.projects}</h2><div class="pg"><button type="button" data-go="-1" aria-label="${w.back}">${arrow(-1)}</button><span role="status">1 / ${grids.length}</span><button type="button" data-go="1" aria-label="${w.on}">${arrow(1)}</button></div></div>
<div class="gs">
${grids.join('\n')}
</div>`,'fit');
  if(many&&lang==='ko')console.log(home);
  const lost=[cover('/404.html','404',' one t-lost',L404[lang][0],L404[lang][1]),`<h2>${w.projects}</h2>\n<div class="g">\n${first}\n</div>`];lostAll[lang]=lost; // 영어까지 만든 뒤 아래에서 쓴다
  if(lang==='en'){put('404.html',lostPage.replace('%EN%',()=>`<template data-lang="en">${lost[0]}\n<main id="main" class="ct fit" tabindex="-1">\n${lost[1]}\n</main></template>`))}else lostPage=page('/404.html','lost','404 · Geonho You','페이지를 찾을 수 없습니다. Page not found.',...lost,'fit','gallery','%EN%');
  put(`${base.slice(1)}${base?'/':''}index.html`,home);

  // About: 경력, 개인 프로젝트, 직접 참여한 활동, 발간 연구, 학력(학사와 석사를 나눠 적는다), 자격과 역량. 언론 인용은 접어 둔다. 날짜는 2026.11 로 적어 두고 영어에서는 Nov 2026 으로 바꾼다
  const MON='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),when=d=>lang==='ko'?d.replace('now','현재'):d.replace(/(\d{4})\.(\d\d)/g,(_,y,m)=>`${MON[m-1]} ${y}`).replace('now','present');
  const points=x=>x==null?[]:[t(x)].flat(); // 개조식: 배열이면 요점마다 한 줄
  const job=j=>`<li><p class="dt">${j.degree?`<b>${t(j.degree)}</b>`:''}<span>${when(j.date)}</span>${j.place?`<span>${t(j.place)}</span>`:''}</p><div><h3>${say(j.title)}</h3><p class="ro">${say(j.role)}</p>${points(j.text).map(x=>`<p class="pt">${say(x)}</p>`).join('')}${j.links?`<p class="src">${j.links.map(([n,u])=>`<a href="${esc(t(u))}"${out(t(u))}>${t(n)}${tab(t(u))}</a>`).join('')}</p>`:''}${j.did?`<dl>${j.did.map(x=>`<dt>${say(x.key)}</dt>${points(x.text).map(y=>`<dd class="pt">${say(y)}</dd>`).join('')}${x.basis?`<dd class="ba">${say(x.basis)}</dd>`:''}`).join('')}</dl>`:''}</div></li>`;
  const row=r=>{const u=t(r.url),b=`<b><em>${say(r.title)}</em>${r.date?`<span>${when(r.date)}</span>`:''}</b><p>${say(r.note)}${u?tab(u):''}</p>`;return `<li>${u?`<a href="${esc(u)}"${out(u)}>${b}</a>`:`<div>${b}</div>`}</li>`};
  const tag=(name,n)=>`<h3 class="tg"><span>${name}</span><span>${n}</span></h3>`,list=(name,l)=>`<section class="gr">${tag(name,l.length)}<ul>${l.map(row).join('')}</ul></section>`;
  const topic=p=>`<li><b>${say(p.topic)}</b><p>${p.at.map(([o,d,u])=>`<a href="${esc(u)}"${out(u)}>${esc(lang==='ko'?o:site.outlets[o])} <small>${when(d)}</small>${tab(u)}</a>`).join('')}</p></li>`;
  const cvb=([name,l],on)=>`<a class="tg${on?' on':''}" href="/assets/marco-you-${l}.pdf" target="_blank" hreflang="${l}"><span>PDF</span><span>${name}<span class="sr"> ${w.tab}</span></span></a>`;
  const [pw,ph]=dim('about/marco-you.webp'),photo=`<img class="me" src="${v('about/marco-you.webp')}" width="${pw}" height="${ph}" alt="${w.who}">`;
  const quotes=site.press.reduce((n,p)=>n+p.at.length,0),jump=(id,name,b)=>`<div><a href="#${id}">${name} <br><b>${b}</b></a></div>`;
  const idx=jump('work',w.work,when(`${site.work.at(-1).date.slice(0,4)} – now`))+jump('done',w.done,site.acts.reduce((n,x)=>n+(x.count||1),0))+jump('research',w.research,site.reports.length+site.papers.length); // 아래 줄은 차례를 겸한다
  put(`${base.slice(1)}${base?'/':''}about/index.html`,page('/about/','about',w.atitle,t(site.intro),cover('/about/','About',' one face',`${w.who}, ${say(site.role)}`,say(site.intro),idx,photo),
`<div class="hd"><h2 id="work">${w.work}</h2><div class="cvb">${cvb(w.pdf,true)}${cvb(w.pdf2)}</div></div>
<ul class="jb">
${site.work.map(job).join('\n')}
</ul>
<h2 id="own">${w.projects}</h2>
<section class="gr"><ul>${[...site.projects.map(p=>({title:p.name,url:`${base}/projects/${p.id}/`,note:p.own})),...site.more].map(row).join('')}</ul></section>
<h2 id="done">${w.done}</h2>
<ul class="jb">
${site.acts.map(job).join('\n')}
</ul>
<details class="fo"><summary><span>${w.press}</span><b>${quotes}</b></summary><ul class="tp">
${site.press.map(topic).join('\n')}
</ul></details>
<h2 id="research">${w.research}</h2>
${list(w.reports,site.reports)}
${list(w.papers,site.papers)}
<h2>${w.study}</h2>
<ul class="jb">
${site.study.map(job).join('\n')}
</ul>
<h2>${w.more}</h2>
<ul class="jb sm">
${site.skills.map(x=>`<li><p class="dt">${x.date?when(x.date):say(x.title)}</p><div>${x.date?`<h3>${say(x.title)}</h3>`:''}<p>${say(x.note)}</p></div></li>`).join('\n')}
</ul>`,'plain'));

  // 프로젝트 페이지
  if(!many)site.projects.forEach((p,i)=>{
    const path=`${base.slice(1)}${base?'/':''}projects/${p.id}/index.html`,a=site.projects[i-1],z=site.projects[i+1],all=String(site.projects.length).padStart(2,'0');
    if(pages[p.id]){
      const f=n=>[`${p.id}/${lang}/${n}`,`${p.id}/${n}`,n.replace(/\.(\w+)$/,`-${lang}.$1`)].find(x=>existsSync(root+'assets/'+x))||n,g=pages[p.id]({L:(ko,en)=>lang==='ko'?ko:en,lang,tab:w.tab,file:n=>v(f(n)),
        img:(n,alt,cls)=>{const[x,y]=dim(f(n));return `<img${cls?` class="${cls}"`:''} src="${v(f(n))}" width="${x}" height="${y}" alt="${esc(alt)}" loading="lazy" decoding="async">`},
        video:(n,name,still=n)=>{const[x,y]=dim(f(still+'.webp'));return `<button type="button" class="mv off" aria-label="${esc(name)}, ${w.play}" data-name="${esc(name)}" data-play="${w.play}" data-stop="${w.stop}"><video muted loop playsinline preload="none" width="${x}" height="${y}" poster="${v(f(still+'.webp'))}"><source src="${v(f(n+'.mp4'))}" type="video/mp4"></video></button>`}});
      const step=(x,name,d)=>x?`<a class="${d<0?'l':'r'}" href="${base}/projects/${x.id}/" title="${esc(x.name)}" aria-label="${name}, ${esc(x.name)}">${arrow(d)}</a>`:'';
      const end=(x,name,d)=>{const[u,small,big]=x?[`${base}/projects/${x.id}/`,name,esc(x.name)]:d<0?[w.home,w.home1,w.projects]:[w.about,w.about1,'About'];return `<a class="${d<0?'l':'r'}" href="${u}">${d<0?arrow(d):''}<span><small>${small}</small>${big}</span>${d>0?arrow(d):''}</a>`};
      mkdirSync(root+path.replace(/index\.html$/,''),{recursive:true});
      put(path,page(`/projects/${p.id}/`,'project',`${p.name} · ${lang==='ko'?'유건호 · ':''}Geonho You`,g.about,cover(`/projects/${p.id}/`,g.h1,' '+g.word,say(p.line),g.text,`<div><b>${no(i)}</b> / ${all}</div><div>${w.own} <br><b>${w.kinds[p.kind]}, ${p.since}</b></div><div class="nx">${step(a,w.before,-1)}${step(z,w.after,1)}</div>`),
`${g.main}
<nav class="pn" aria-label="${w.projects}">${end(a,w.before,-1)}${end(z,w.after,1)}</nav>`,'pj',g.share||p.id));
      return;
    }
    console.log('글 파일이 없음',`content/pages/${p.id}.mjs`);process.exitCode=1;
  });
}

// 검색 엔진에 알리는 주소 목록. 쪽마다 다른 언어의 주소를 함께 적는다
{const list=['/','/about/',...site.projects.map(p=>`/projects/${p.id}/`)],at=[['ko',''],['en','/en'],['x-default','/en']];
put('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${list.flatMap(x=>['','/en'].map(l=>`<url><loc>${SITE}${l}${x}</loc>${at.map(([k,b])=>`<xhtml:link rel="alternate" hreflang="${k}" href="${SITE}${b}${x}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);put('robots.txt',`User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)}

// README 의 소개와 프로젝트 표: 설명은 첫 화면과 같고, 예시는 see 의 주소로 간다
if(!many){let r=read(root+'README.md','utf8');
for(const[l,base,head]of[['ko','',['프로젝트','설명','예시']],['en','/en',['Project','What it is','Example']]]){const row=p=>{const u=`${SITE}${base}/projects/${p.id}/`;return `| [${p.name}](${u}) | ${p.note[l]} | [${p.see[l]}](${/^https:/.test(p.see.to)?p.see.to:u+p.see.to}) |`};
  r=r.replace(new RegExp(`(<!-- ${l} -->\\n)[\\s\\S]*?(?=<!-- /${l} -->)`),(_,a)=>`${a}${site.intro[l]}\n\n| ${head.join(' | ')} |\n| --- | --- | --- |\n${site.projects.map(row).join('\n')}\n`)}
put('README.md',r)}

// 한글 글꼴 조각에 없는 글자가 있으면 알린다
const have=new Set(read(root+'content/glyphs.txt','utf8')),need=new Set([...read(root+'content/site.json','utf8'),...read(root+'content/cv.json','utf8'),...Object.keys(pages).map(k=>read(root+`content/pages/${k}.mjs`,'utf8')).join(''),...JSON.stringify(W)].filter(c=>/[\u3000-\u303f\u3130-\u318f\uac00-\ud7a3]/.test(c)));
const lack=many?[]:[...need].filter(c=>!have.has(c));
if(lack.length){console.log('글꼴 조각에 없는 글자:',lack.join(''),'→ python3 tools/font.py <SUIT 원본>');process.exitCode=1}
if(check){console.log(stale.length?'목록과 어긋난 페이지: '+stale.join(', '):'목록과 페이지가 같음');if(stale.length)process.exitCode=1}
