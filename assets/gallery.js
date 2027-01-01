// 없는 주소로 왔는데 /en/ 으로 시작하면 404 페이지를 영어로 바꿔 보인다
{const en=document.querySelector("template[data-lang=en]");if(en&&location.pathname.startsWith("/en/")){document.documentElement.lang="en";document.querySelector(".bk").replaceChildren(en.content)}}
// 밝은 화면과 어두운 화면을 바꾼다. 단추 자리에서 원이 번지듯 뒤집힌다
(()=>{
  const h=document.documentElement,b=document.querySelector("[data-theme-button]"),m=document.querySelector('meta[name="theme-color"]');
  const set=dark=>{h.dataset.theme=dark?"dark":"light";b.title=b.dataset[h.dataset.theme];b.setAttribute("aria-label",b.title);if(m)m.content=getComputedStyle(document.querySelector(".cv")).backgroundColor};
  set(h.dataset.theme==="dark");
  // 다른 탭에서 바꾸거나 뒤로 가기로 돌아와도 마지막에 고른 화면을 따른다
  const sync=()=>{let k;try{k=localStorage.getItem("marco-portfolio-theme")==="dark"}catch{return}if(k!==(h.dataset.theme==="dark"))set(k)};
  addEventListener("storage",sync);addEventListener("pageshow",e=>e.persisted&&sync());
  b.addEventListener("click",()=>{
    const dark=h.dataset.theme!=="dark",r=b.getBoundingClientRect();
    try{localStorage.setItem("marco-portfolio-theme",dark?"dark":"light")}catch{}
    if(!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches)return set(dark);
    h.style.setProperty("--cx",r.left+r.width/2+"px");h.style.setProperty("--cy",r.top+r.height/2+"px");h.classList.add("flip");
    const move=document.startViewTransition(()=>set(dark));move.ready.catch(()=>{});move.finished.finally(()=>h.classList.remove("flip"));
  });
})();
// 일곱 번째 프로젝트부터: 여섯 칸씩 좌우로 넘긴다. 손으로 밀어도 번호가 따라온다
(()=>{
  const box=document.querySelector(".gs"),bar=document.querySelector(".pg");if(!box||!bar)return;
  const [back,on]=bar.querySelectorAll("button"),n=box.children.length,at=()=>Math.round(box.scrollLeft/(box.scrollWidth-box.clientWidth||1)*(n-1));
  const show=()=>{const i=at();bar.querySelector("span").textContent=`${i+1} / ${n}`;back.setAttribute("aria-disabled",i===0);on.setAttribute("aria-disabled",i===n-1)};
  bar.addEventListener("click",e=>{const b=e.target.closest("button");if(!b||b.getAttribute("aria-disabled")==="true")return;const i=Math.max(0,Math.min(n-1,at()+ +b.dataset.go));box.scrollTo({left:(box.scrollWidth-box.clientWidth)*i/(n-1),behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"})});
  box.addEventListener("scroll",()=>requestAnimationFrame(show),{passive:true});addEventListener("resize",show);show();
})();
// 실제 화면을 받기 전에는 휴대폰의 빈 그림자만 겹쳐지지 않도록 한다.
for(const img of document.querySelectorAll(".v img")){
  const loaded=()=>img.classList.add("loaded");
  if(img.complete&&img.naturalWidth)loaded();
  else img.addEventListener("load",loaded,{once:true});
}
// 첫 화면의 그림은 일부러 머물 때만 색이 뒤집히며 한 번 움직인다.
// 마우스는 칸 위에서 멈추거나 느려질 때, 손가락은 잠시 누르고 있거나 가볍게 누를 때 반응한다. 지나가는 마우스와 스크롤에는 반응하지 않는다.
(()=>{
  const cards=[...document.querySelectorAll("a.i")];
  if(!cards.length)return;
  const motion=matchMedia("(prefers-reduced-motion:reduce)");
  const REST=120,NEAR=24,LATEST=400; // 마우스: 24px 안에서 0.12초 머물거나, 칸에 들어온 지 0.4초가 되면
  const HOLD=150;                    // 손가락: 0.15초 누르고 있으면
  const FIRST=130;                   // 가볍게 누르면 첫 장면을 이만큼 보이고 연다
  let navigation,press,waiting;
  function cancel(){
    clearTimeout(navigation);
    clearTimeout(waiting);
    press=null;
  }
  addEventListener("pointerdown",cancel,true);
  addEventListener("keydown",cancel);
  addEventListener("popstate",cancel);
  addEventListener("pagehide",cancel);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)cancel()});
  for(const a of cards){
    const art=a.querySelector(".mo");
    let playing,serial=0,from,since;
    const play=()=>{
      if(!art||motion.matches)return;
      if(playing)return playing;
      art.classList.add("plays");
      const frames=art.getAnimations({subtree:true}).filter(x=>x.animationName);
      const done=Promise.allSettled(frames.map(x=>x.finished));
      playing=done;
      done.then(()=>{if(playing===done){playing=null;art.classList.remove("plays")}});
      return done;
    };
    const start=()=>{
      serial++;
      from=null;
      a.classList.add("on");
      return play();
    };
    const reset=()=>{
      serial++;
      from=null;
      playing=null;
      a.classList.remove("on");
      art?.classList.remove("plays");
    };
    // 캐시에서 돌아오면 예전 좌표로 pointerenter가 다시 온다. 움직인 뒤 한 번만 재생한다.
    a.addEventListener("pointermove",e=>{
      if(e.pointerType!=="mouse"||a.classList.contains("on"))return;
      const now=performance.now();
      if(!from)since=now;
      else if(Math.hypot(e.clientX-from.x,e.clientY-from.y)<NEAR)return;
      from={x:e.clientX,y:e.clientY};
      clearTimeout(waiting);
      waiting=setTimeout(start,Math.max(0,Math.min(REST,since+LATEST-now)));
    });
    a.addEventListener("pointerleave",e=>{
      if(e.pointerType!=="mouse")return;
      clearTimeout(waiting);
      from=null;
      a.classList.remove("on");
    });
    a.addEventListener("focus",()=>{if(a.matches(":focus-visible"))play()});
    const touch=async mine=>{
      mine.shown=performance.now();
      const done=start(),n=serial;
      await Promise.all([done,new Promise(r=>setTimeout(r,300))]);
      if(serial===n)a.classList.remove("on");
    };
    a.addEventListener("pointerdown",e=>{
      if(e.pointerType==="mouse"||e.button!==0)return;
      const mine=press={a,start:performance.now()};
      waiting=setTimeout(touch,HOLD,mine);
    });
    // 스크롤이 시작되면 멈춘다
    a.addEventListener("pointercancel",()=>{cancel();reset()});
    addEventListener("pagehide",reset);
    a.addEventListener("click",e=>{
      if(press?.a!==a){
        // 두 번의 터치가 함께 처리돼 앞선 클릭이 늦게 도착해도 마지막 카드를 연다.
        if(press&&e.pointerType==="touch"&&performance.now()-press.start<FIRST)e.preventDefault();
        return;
      }
      const mine=press;
      clearTimeout(waiting);
      if(!mine.shown)touch(mine);
      const remaining=FIRST-(performance.now()-mine.shown);
      cancel();
      if(remaining<=0||motion.matches||e.defaultPrevented||e.detail===0||
        e.button!==0||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||
        a.target||a.hasAttribute("download")||a.origin!==location.origin)return;
      // 가볍게 누른 경우에만 첫 장면이 그려질 만큼 기다린다.
      e.preventDefault();
      const url=a.href,source=location.href;
      navigation=setTimeout(()=>{
        if(a.isConnected&&a.href===url&&source===location.href&&!document.hidden)location.assign(url);
      },remaining);
    });
  }
})();
// 영상은 화면에 들어오면 돌고 나가면 멈춘다. 누르면 멈추거나 다시 돈다
(()=>{
  const all=[...document.querySelectorAll(".mv")];if(!all.length)return;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const see=new IntersectionObserver(list=>{for(const x of list){const v=x.target.firstElementChild;if(x.isIntersecting&&!still&&!v.dataset.held)v.play().catch(()=>{});else if(!x.isIntersecting)v.pause()}},{threshold:.35});
  // 멈춰 있으면 재생 표시를 띄우고, 읽어 주는 이름도 누르면 일어날 일로 바꾼다
  for(const b of all){const v=b.firstElementChild,name=()=>{b.classList.toggle("off",v.paused);b.setAttribute("aria-label",`${b.dataset.name}, ${v.paused?b.dataset.play:b.dataset.stop}`)};v.addEventListener("play",name);v.addEventListener("pause",name);see.observe(b);b.addEventListener("click",()=>{const v=b.firstElementChild;if(v.paused){delete v.dataset.held;v.play().catch(()=>{})}else{v.dataset.held=1;v.pause()}})}
})();
// 수출과 매출 차트: 펼쳐진 채로 나타나 접혀 합쳐지는 움직임은 gallery.css 에 있다. 아직 눈앞에 없으면 처음 자리에서 기다렸다가, 들어올 때 움직인다
for(const c of document.querySelectorAll(".cs")){
  let seen=false;const all=()=>c.getAnimations({subtree:true}),hold=()=>{if(!seen)for(const a of all()){a.pause();a.currentTime=0}};
  hold();c.addEventListener("animationstart",hold);
  new IntersectionObserver((l,o)=>{if(!l.some(x=>x.isIntersecting))return;seen=true;o.disconnect();for(const a of all())a.play()},{threshold:.6}).observe(c.querySelector(".pl"))}
// 프로젝트 안에서 고른 항목을 주소와 언어 전환 링크에 함께 반영한다.
(()=>{
  const one=s=>document.querySelector(s),link=one(".end a[hreflang]");
  if(!link||document.documentElement.dataset.view==="lost")return;
  const page=location.pathname.split("/projects/")[1]?.split("/")[0];
  const url=new URL(location.href),q=url.searchParams;
  const byId=id=>document.getElementById(id);
  const update=(id="")=>{
    if(id)url.hash=id;
    if(url.href!==location.href)try{history.replaceState(history.state,"",url)}catch{}
    const other=new URL(link.href);
    other.search=url.search;other.searchParams.delete("lang");other.hash=url.hash;link.href=other.href;
  };
  const fields={film:["clip","process"],fold:["fold","evidence"],screen:["screen",page==="industry-dive"?"explore":"screens"],sheet:["sheet","specimens"],case:["case","convert"],hold:["hold","study"]};
  const radios=name=>[...document.getElementsByName(name)].filter(i=>i.type==="radio");
  const value=r=>r.id.slice(r.name.length+1);
  const selected=name=>radios(name).find(x=>x.checked);
  const active=(name,v)=>radios(name).find(x=>value(x)===v);
  const pick=input=>{
    const [key,section]=fields[input.name];
    q.set(key,value(input));
    if(input.name==="fold")q.delete("cut");
    if(page==="industry-dive"&&input.name==="screen"){q.delete("product");q.delete("part")}
    update(section);
  };

  // 지난 포트폴리오와 WhatsMadeOf의 북마크
  const widget=one(".dn");
  let theme;
  function restoreRoute(reset=false){
    url.href=location.href;
    const frag=url.hash.slice(1);
    let target=byId(frag)?frag:"";
    if(page==="open-proxy"){
      const demo=q.get("case");
      if(!target||target==="analysis"){
        if(demo==="zinc"||/^(?:tab|panel)-zinc$/.test(frag))target="review";
        else if(demo==="samsung"||/^(?:tab|panel)-samsung$/.test(frag))target="financials";
      }
      if(!target&&(["growth","retention","requests"].includes(q.get("traction"))||frag.startsWith("tr-")))target="traction";
    }
    if(page==="world-export"){
      if(frag==="factor")target="study";
      const row=[...document.querySelectorAll("[data-product]")].find(x=>x.dataset.product===q.get("product"));
      one(".mp [aria-current]")?.removeAttribute("aria-current");
      if(row)row.setAttribute("aria-current","true");
      const numbers=q.get("chart")==="numbers";
      byId("micron").classList.toggle("numbers",numbers);
      one("#micron table").hidden=!numbers;
      if(!target)target=["plot","numbers"].includes(q.get("chart"))?"micron":row?"map":"";
    }
    if(page==="industry-dive"){
      const aliases={
        "automotive-hyundai-ioniq5":"car","automotive-tesla-model-s":"car","automotive-tesla-model-y":"car",ev:"car",
        "space-starship":"starship","ai-dgx-spark":"spark","ai-mac-studio":"mac",studio:"mac",
        "lng-samsung-174k":"lng","lng-carrier":"lng","lng-membrane":"lng","electronics-phone":"phone"
      };
      const slug=(frag.match(/^(?:sage\/|product\/)?([\w-]+)(?:\/|\?|$)/i)?.[1]||"").toLowerCase();
      for(const key of [slug,q.get("product")]){
        const model=Object.hasOwn(aliases,key)?aliases[key]:key;
        if(active("screen",model)){
          q.set("screen",model);
          target||="explore";break;
        }
      }
      const cut=q.get("cut");
      if(!q.has("fold")&&/^\d{1,3}$/.test(cut)&&+cut<=100)q.set("fold",+cut<50?"out":"in");
    }
    if(page==="industry-in-a-minute"&&["film-guide","film-route-title"].includes(frag))target="process";

    for(const [name,[key,id]] of Object.entries(fields)){
      const input=active(name,q.get(key));
      if(input){input.checked=true;target||=id}
      else if(reset){const original=radios(name).find(el=>el.defaultChecked);if(original)original.checked=true}
    }
    theme=q.get("widget");
    if(widget&&["dark","light"].includes(theme))target||="screen";
    update(target);
    return target&&target!==frag?byId(target):null;
  }
  const jump=restoreRoute();
  for(const name of Object.keys(fields))for(const el of radios(name))el.addEventListener("change",()=>pick(el));
  addEventListener("hashchange",()=>{
    const anchor=restoreRoute(true);
    strips.forEach(x=>x.restore());
    anchor?.scrollIntoView({block:"start"});
  });

  // 작은 화면은 같은 순서로 카드를 가로로 넘긴다. 마지막 카드는 오른쪽 끝에 닿는다.
  const strips=[],mobile=matchMedia("(max-width:639px)");
  function bind(selector,name){
    const strip=one(selector);
    if(!strip)return;
    const cards=[...strip.children],items=radios(name);
    const index=()=>name==="widget"?Number(theme==="dark"):items.indexOf(selected(name));
    const left=i=>Math.max(0,Math.min(strip.scrollWidth-strip.clientWidth,
      cards[i].getBoundingClientRect().left-cards[0].getBoundingClientRect().left));
    let width,compact;
    const layoutChanged=()=>strip.clientWidth!==width||mobile.matches!==compact;
    function restore(){
      width=strip.clientWidth;compact=mobile.matches;
      const i=index();
      if(mobile.matches&&i>=0&&strip.scrollWidth>width)strip.scrollLeft=left(i);
    }
    function sync(){
      if(layoutChanged())return restore();
      if(!mobile.matches||strip.scrollWidth<=width)return;
      const dist=cards.map((c,i)=>Math.abs(strip.scrollLeft-left(i)));
      const i=dist.indexOf(Math.min(...dist));
      if(i===index())return;
      if(name==="widget"){theme=i?"dark":"light";q.set("widget",theme);update("screen")}
      else if(items[i]){items[i].checked=true;pick(items[i])}
    }
    let timer;
    strip.addEventListener("scroll",()=>{clearTimeout(timer);timer=setTimeout(sync,90)},{passive:true});
    strip.addEventListener("scrollend",sync);
    strips.push({restore,sync,resize:()=>{if(layoutChanged())restore()}});restore();
  }
  bind(".vw","screen");bind(".fs","film");bind(".dn","widget");
  addEventListener("resize",()=>strips.forEach(x=>x.resize()),{passive:true});

  // 선택지가 없는 목록은 현재 방문 기록에 따로 저장한다.
  const store="marco-portfolio-keep",others=[...document.querySelectorAll(".dc,.cl,.gs")];
  const height=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const storeStrips=()=>{
    const positions=others.map(x=>x.scrollLeft/Math.max(1,x.scrollWidth-x.clientWidth));
    if(others.length)try{history.replaceState({...history.state,positions},"")}catch{}
    return positions;
  };
  const restoreStrips=positions=>others.forEach((x,i)=>x.scrollLeft=(positions?.[i]||0)*(x.scrollWidth-x.clientWidth));
  let saveTimer;
  for(const el of others)el.addEventListener("scroll",()=>{
    clearTimeout(saveTimer);saveTimer=setTimeout(storeStrips,100);
  },{passive:true});
  if(others.length)addEventListener("pagehide",storeStrips);
  link.addEventListener("click",e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return;
    strips.forEach(s=>s.sync());
    const left=storeStrips();
    try{sessionStorage.setItem(store,JSON.stringify({to:link.href,at:scrollY/height(),left}))}catch{}
  });
  let prev;
  try{prev=JSON.parse(sessionStorage.getItem(store));sessionStorage.removeItem(store)}catch{}
  const back=performance.getEntriesByType("navigation")[0]?.type==="back_forward";
  if(back&&history.state?.positions)restoreStrips(history.state.positions);
  if(!back&&prev?.to===location.href&&Number.isFinite(prev.at)){
    restoreStrips(prev.left);
    if(!url.hash)scrollTo(0,prev.at*height());
  }else if(!back)jump?.scrollIntoView({block:"start"});
})();
// 견본의 어두운 장은 페이지가 다 열린 뒤에 미리 받아 둔다
addEventListener("load",()=>(window.requestIdleCallback||setTimeout)(()=>{for(const i of document.querySelectorAll(".p .dark img"))i.loading="eager"}));
