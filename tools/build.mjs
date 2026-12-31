// content/site.json 하나로 첫 화면, About, 프로젝트 번호와 앞뒤 이동을 한국어와 영어로 함께 쓴다.
//   node tools/build.mjs          페이지를 쓴다
//   node tools/build.mjs --check  목록과 페이지가 어긋나면 알려 준다
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../',import.meta.url));
const site=JSON.parse(read(root+'content/site.json','utf8'));
const check=process.argv.includes('--check');
const SITE='https://marcoyou.github.io';
const MAX=6; // 첫 화면은 늘 여섯 칸까지. 일곱 번째부터는 전체 목록이 따로 생긴다
const stale=[];
const put=(path,text)=>{const now=existsSync(root+path)?read(root+path,'utf8'):'';if(now===text)return;if(check)stale.push(path);else{writeFileSync(root+path,text);console.log('썼음',path)}};
const v=f=>`/assets/${f}?v=${createHash('sha1').update(read(root+'assets/'+f)).digest('hex').slice(0,10)}`;
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const no=i=>String(i+1).padStart(2,'0');

const W={
  ko:{home:'/',about:'/about/',projects:'프로젝트',all:'전체 프로젝트',research:'발간 연구',cv:'이력서',pdf:['국문 이력서','ko'],pdf2:['English CV','en'],work:'경력',study:'학력',papers:'논문과 저서',talks:'발표와 기고',skills:'자격과 언어',
    who:'유건호',firm:['미래에셋증권','투자전략팀'],sel:'선정 작업',skip:'본문으로 이동',nav:'메뉴',tab:'새 탭에서 열기',dark:'어두운 화면으로 전환',light:'밝은 화면으로 전환',other:['EN','English'],
    title:'유건호 · Marco You · ESG·퀀트 리서치',atitle:'About · 유건호 · Marco You',kinds:{tool:'도구',research:'리서치',film:'영상',design:'디자인'}},
  en:{home:'/en/',about:'/en/about/',projects:'Projects',all:'All projects',research:'Publications',cv:'Résumé',pdf:['English CV','en'],pdf2:['국문 이력서','ko'],work:'Experience',study:'Education',papers:'Papers and books',talks:'Talks and columns',skills:'Credentials',
    who:'Geonho You',firm:['Mirae Asset Securities','Investment Strategy'],sel:'Selected work',skip:'Skip to content',nav:'Menu',tab:'opens in a new tab',dark:'Switch to dark mode',light:'Switch to light mode',other:['KO','한국어'],
    title:'Marco You · ESG & Quant Research',atitle:'About · Geonho You · Marco You',kinds:{tool:'Tool',research:'Research',film:'Film',design:'Design'}},
};

for(const lang of ['ko','en']){
  const w=W[lang],o=lang==='ko'?'en':'ko',base=lang==='ko'?'':'/en';
  const t=x=>x==null?'':typeof x==='object'?x[lang]:x;
  // 가운뎃점은 글꼴에서 양옆이 붙으므로 틈을 준다
  const say=x=>esc(t(x)).replace(/·/g,'<span class="dot">·</span>');
  const out=u=>/^https?:/.test(u)?' target="_blank" rel="noopener noreferrer"':'';
  const tab=u=>/^https?:/.test(u)?`<span class="sr"> ${w.tab}</span>`:'';

  const head=(title,text,path,view)=>`<!doctype html>
<html lang="${lang}" data-theme="light" data-view="${view}">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; script-src 'self'; img-src 'self' data:; style-src 'self'; font-src 'self'; connect-src 'none'; form-action 'none'; object-src 'none'">
<meta name="referrer" content="no-referrer"><meta name="color-scheme" content="light dark"><meta name="theme-color" content="#dbd5ca">
<title>${esc(title)}</title><meta name="description" content="${esc(text)}">
<link rel="canonical" href="${SITE}${base}${path}"><link rel="alternate" hreflang="ko" href="${SITE}${path}"><link rel="alternate" hreflang="en" href="${SITE}/en${path}">
<meta property="og:title" content="${esc(title)}"><meta property="og:site_name" content="Marco You"><meta property="og:type" content="website"><meta property="og:description" content="${esc(text)}"><meta property="og:locale" content="${lang==='ko'?'ko_KR':'en_US'}"><meta property="og:url" content="${SITE}${base}${path}"><meta property="og:image" content="${SITE}/assets/share-gallery.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Marco You"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/my.svg" type="image/svg+xml">
<link rel="preload" as="font" href="/assets/instrument.woff2" type="font/woff2" crossorigin>${lang==='ko'?'<link rel="preload" as="font" href="/assets/gallery-ko.woff2" type="font/woff2" crossorigin>':''}
<script src="${v('theme.js')}"></script><link rel="stylesheet" href="${v('gallery.css')}"><script defer src="${v('gallery.js')}"></script>
</head>`;

  const cover=(path,h1,kind,role,text)=>`<header class="cv">
<nav aria-label="${w.nav}">${path==='/'?'':`<a class="home" href="${w.home}">Marco You</a>`}<a href="${w.about}"${path==='/about/'?' aria-current="page"':''}>About</a><a href="https://www.linkedin.com/in/gyou" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr"> ${w.tab}</span></a><a href="https://github.com/MarcoYou" target="_blank" rel="noopener noreferrer">GitHub<span class="sr"> ${w.tab}</span></a>
<span class="end"><button type="button" data-theme-button data-light="${w.dark}" data-dark="${w.light}" aria-label="${w.dark}"><svg class="moon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.5 1.5M17.1 17.1l1.5 1.5M5.4 18.6l1.5-1.5M17.1 6.9l1.5-1.5"/></svg></button><a href="${o==='ko'?'':'/en'}${path}" lang="${o}" hreflang="${o}" aria-label="${w.other[1]}">${w.other[0]}</a></span></nav>
<div class="nm${kind}"><h1>${h1}</h1><div class="tx"><b>${role}</b><p>${text}</p></div></div>
<footer><div><b>${w.who}</b></div><div>${w.firm[0]}<br><b>${w.firm[1]}</b></div><div>${w.sel}<br><b>${site.year}</b></div></footer>
</header>`;
  const page=(path,view,title,text,cv,main,cls)=>`${head(title,text,path,view)}
<body><a class="skip" href="#main">${w.skip}</a>
<div class="bk">
${cv}
<main id="main" class="ct ${cls}" tabindex="-1">
${main}
</main>
</div></body></html>
`;

  // 첫 화면
  const first=site.projects.slice(0,MAX);
  const card=(p,i)=>`<a class="i" href="${base}/projects/${p.id}/"><div class="s ${p.tile}"><img src="${v(`gallery/${p.id}.webp`)}" width="${p.size[0]}" height="${p.size[1]}" alt=""></div><h3 class="tg"><span>${no(i)}</span><span>${esc(p.name)}</span></h3><p>${say(p.line)}</p></a>`;
  const news=[...site.reports,...site.papers].filter(x=>x.home).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,4);
  const research=first.length<MAX?`\n<section class="pb"><h3>${w.research}</h3><ul>${news.map(r=>`<li><a href="${esc(t(r.url))}"${out(t(r.url))}><b>${say(r.title)}<span>${r.date}</span></b><p>${say(r.short||r.note)}${tab(t(r.url))}</p></a></li>`).join('')}</ul></section>`:'';
  const more=site.projects.length>MAX?`<a class="tg" href="${base}/projects/"><span>${w.all}</span><span>${site.projects.length}</span></a>`:'';
  put(`${base.slice(1)}${base?'/':''}index.html`,page('/','home',w.title,t(site.line),cover('/','Marco<br>You','',say(site.role),say(site.line)),
`<h2>${w.projects}</h2>${more}
<div class="g">
${first.map(card).join('\n')}${research}
</div>`,'fit'));

  // About
  const row=r=>{const u=t(r.url),b=`<b><em>${say(r.title)}</em>${r.date?`<span>${t(r.date)}</span>`:''}</b><p>${say(r.note)}${u?tab(u):''}</p>`;return `<li>${u?`<a href="${esc(u)}"${out(u)}>${b}</a>`:`<div>${b}</div>`}</li>`};
  const block=(name,list)=>`<section><h3 class="tg"><span>${name}</span></h3><ul>${list.map(row).join('')}</ul></section>`;
  const cvb=([name,l],on)=>`<a class="tg${on?' on':''}" href="/assets/marco-you-${l}.pdf" target="_blank" lang="${l}"><span>PDF</span><span>${name}<span class="sr"> ${w.tab}</span></span></a>`;
  put(`${base.slice(1)}${base?'/':''}about/index.html`,page('/about/','about',w.atitle,t(site.intro),cover('/about/','About',' one',`${w.who}, ${say(site.role)}`,say(site.intro)),
`<h2>${w.cv}</h2>
<div class="cvb">${cvb(w.pdf,true)}${cvb(w.pdf2)}</div>
<div class="ab">
${block(w.work,site.work)}
${block(w.study,site.study)}
${block(w.research,site.reports)}
${block(w.papers,site.papers)}
${block(w.talks,site.talks)}
${block(w.skills,site.skills)}
</div>`,'plain'));

  // 프로젝트 페이지의 번호와 앞뒤 이동
  site.projects.forEach((p,i)=>{
    const path=`${base.slice(1)}${base?'/':''}projects/${p.id}/index.html`,s=read(root+path,'utf8'),a=site.projects[i-1],z=site.projects[i+1];
    const link=(x,name,arrow)=>x?`<a href="${base}/projects/${x.id}/" title="${esc(x.name)}" aria-label="${name} · ${esc(x.name)}"><i class="icon arrow-${arrow}" aria-hidden="true"></i></a>`:'';
    const nav=`${link(a,lang==='ko'?'이전 프로젝트':'Previous project','left')}<span>${no(i)} <span class="bar">/</span> ${String(site.projects.length).padStart(2,'0')}</span>${link(z,lang==='ko'?'다음 프로젝트':'Next project','right')}`;
    const re=/(<nav class="index-nav"[^>]*>)[\s\S]*?(<\/nav>)/;
    if(!re.test(s)){console.log('번호 자리를 찾지 못함',path);process.exitCode=1;return}
    put(path,s.replace(re,(_,x,y)=>x+nav+y));
  });
}

// 한글 글꼴 조각에 없는 글자가 있으면 알린다
const have=new Set(read(root+'content/glyphs.txt','utf8')),need=new Set([...read(root+'content/site.json','utf8'),...JSON.stringify(W)].filter(c=>/[\u3000-\u303f\u3130-\u318f\uac00-\ud7a3]/.test(c)));
const lack=[...need].filter(c=>!have.has(c));
if(lack.length){console.log('글꼴 조각에 없는 글자:',lack.join(''),'→ python3 tools/font.py <SUIT 원본>');process.exitCode=1}
if(check){console.log(stale.length?'목록과 어긋난 페이지: '+stale.join(', '):'목록과 페이지가 같음');if(stale.length)process.exitCode=1}
