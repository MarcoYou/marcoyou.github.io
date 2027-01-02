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
// 첫 화면의 그림은 일부러 머물 때만 색이 뒤집히며 한 번 움직인다. 저절로 움직이지 않고, 지나가는 마우스와 스크롤에는 반응하지 않는다.
// 마우스는 칸 위에서 멈추거나 느려질 때 움직이고, 누르면 바로 연다.
// 손가락은 대고 있는 동안 제 빠르기로 움직인다. 떼면 움직임의 요점(gallery.css 의 --show)까지 보여 준 뒤 연다.
// 가볍게 누르면 그 요점까지 빨리 감고, 그사이에 한 번 더 누르면 바로 연다. 손가락이 미끄러지면 열지 않는다.
(()=>{
  const cards=[...document.querySelectorAll("a.i")];
  if(!cards.length)return;
  const motion=matchMedia("(prefers-reduced-motion:reduce)");
  const REST=120,NEAR=24,LATEST=400; // 마우스: 24px 안에서 0.12초 머물거나, 칸에 들어온 지 0.4초가 되면
  const HOLD=150;                    // 손가락: 0.15초 대고 있으면. 스크롤은 그 전에 시작된다
  const TAP=800;                     // 가볍게 눌러도 움직임을 이만큼은 보여 준다. 이미 그만큼 대고 있었으면 떼는 대로 연다
  const SLIP=14;                     // 손가락이 이보다 멀리서 떨어지면 누른 것이 아니다
  let waiting,press,opening,again;   // 움직이기를 기다리는 중, 지금 댄 손가락, 곧 열 칸, 방금 열려던 칸
  function stop(){
    clearTimeout(waiting);
    clearTimeout(opening?.timer);
    const was=opening||press;
    press=opening=null;
    return was;
  }
  addEventListener("pointerdown",e=>{
    const was=stop();
    again=was?.a;
    if(was&&!was.a.contains(e.target))was.reset();
  },true);
  for(const type of ["keydown","popstate","pagehide"])addEventListener(type,()=>stop()?.reset());
  document.addEventListener("visibilitychange",()=>{if(document.hidden)stop()?.reset()});
  for(const a of cards){
    const art=a.querySelector(".mo");
    const moves=()=>art.getAnimations({subtree:true}).filter(x=>x.animationName);
    let playing,began,from,since;
    const play=()=>{
      if(!art||motion.matches||playing)return;
      art.classList.add("plays");
      began=performance.now();
      const done=playing=Promise.allSettled(moves().map(x=>x.finished));
      done.then(()=>{if(playing===done){playing=null;art.classList.remove("plays")}});
    };
    const start=()=>{
      from=null;
      a.classList.add("on");
      play();
    };
    const reset=()=>{
      from=playing=null;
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
    a.addEventListener("pointerdown",e=>{
      if(e.pointerType==="mouse"||e.button!==0||!e.isPrimary)return;
      press={a,reset,id:e.pointerId,x:e.clientX,y:e.clientY,again:again===a};
      if(!playing)waiting=setTimeout(start,document.querySelector("canvas.sk")?2*HOLD:HOLD); // 이름 뒤의 스케치를 쓰는 동안은 손가락 움직임이 늦게 전달되므로 더 기다린다
    });
    // 스크롤이 시작되면 처음 모습으로 돌아간다
    a.addEventListener("pointercancel",()=>{if(press?.a===a)stop();reset()});
    a.addEventListener("pointerup",e=>{
      const mine=press;
      if(mine?.a!==a||mine.id!==e.pointerId)return;
      stop();
      if(Math.hypot(e.clientX-mine.x,e.clientY-mine.y)>SLIP)return reset();
      if(!a.classList.contains("on"))start();
      const shown=performance.now()-began,left=playing&&!mine.again?1000*getComputedStyle(art).getPropertyValue("--show")-shown:0;
      const wait=Math.max(0,Math.min(TAP-shown,left));
      if(wait&&left>wait)for(const x of moves())x.updatePlaybackRate(Math.min(3,left/wait));
      opening={a,reset,timer:setTimeout(()=>{if(a.isConnected&&!document.hidden)location.assign(a.href)},wait)};
    });
    // 손가락을 뗄 때 이미 열기로 했으므로 뒤따라오는 클릭은 쓰지 않는다. 마우스와 키보드의 클릭은 그대로 연다
    a.addEventListener("click",e=>{if(opening?.a===a)e.preventDefault()});
    // 길게 눌러도 메뉴가 움직임을 가리지 않게 한다
    a.addEventListener("contextmenu",e=>{if(press?.a===a)e.preventDefault()});
  }
})();
// 공정 라인: 영상을 한 편 넘기면 칩도 다음 공정으로 간다. 손으로 민 만큼 --p 가 바뀌고, 칩의 모양은 gallery.css 가 그 값으로 정한다
function processLine(line,chosen){
  const strip=line.querySelector(".fs"),cards=[...strip.children],items=cards.map(c=>c.querySelector("input"));
  const [before,after]=line.querySelectorAll(".lp button");
  const films=cards.map(c=>c.querySelector("video")),names=cards.map(c=>c.querySelector(".sn b").textContent);
  const still=matchMedia("(prefers-reduced-motion:reduce)");
  const step=()=>cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().left||1;
  const chip=line.querySelector(".chip");
  let now=-1,visible=false,width,pace=1,timer;
  // 지금 편과 다음 편만 받아 둔다. 움직임을 줄인 화면에서는 누를 때 받는다
  const ready=()=>{if(visible&&!still.matches)for(const v of [films[now],films[now+1]])if(v)v.preload="auto"};
  function play(){
    films.forEach((v,i)=>{
      if(i!==now){v.pause();if(v.currentTime)v.currentTime=0} // 지나간 영상은 처음으로 되감아 둔다
      else if(!visible)v.pause();
      else if(!still.matches&&!v.dataset.held)v.play().catch(()=>{});
    });
  }
  function turn(i){
    if(i===now)return;
    now=i;
    cards.forEach((c,k)=>c.classList.toggle("on",k===i));
    for(const [b,k] of [[before,i-1],[after,i+1]]){
      b.setAttribute("aria-disabled",!names[k]);
      if(names[k])b.querySelector("span").textContent=names[k];
    }
    delete films[i].dataset.held;
  }
  // 미는 동안에는 스크롤을 건드리지 않고 그림만 옮긴다(off). 스크롤은 1픽셀씩만 움직여 천천히 멎을 때 떨리기 때문이다.
  // 영상을 바꿔 트는 일도 다 멎은 뒤에 한다
  let base=0,off=0,moved=[],drag=null,frame=0,goal=0; // 스크롤의 자리, 그림을 옮긴 거리, 옮긴 편, 손가락, 미끄러지는 중인 그림, 향하고 있는 편
  const place=()=>moved.length?base+off:strip.scrollLeft;
  function show(){
    let at=Math.max(0,Math.min(cards.length-1,place()/pace));
    if(Math.abs(at-Math.round(at))<.01)at=Math.round(at); // 멈춘 자리의 반올림 차이
    chip.style.setProperty("--p",at.toFixed(3));
    turn(Math.round(at));
  }
  // 휠과 터치패드로 아무리 세게 밀어도 한 편만 넘어간다: 멈출 수 있는 자리를 지금 편과 그 앞뒤로만 둔다
  const allow=i=>cards.forEach((c,k)=>c.classList.toggle("far",Math.abs(k-i)>1));
  const halt=()=>{cancelAnimationFrame(frame);frame=0};
  // 옮기기 시작할 때 보일 편만 골라 둔다. to 는 가장 멀리 갈 편
  const lift=to=>{
    if(moved.length)return;
    strip.classList.add("held");base=strip.scrollLeft;off=0;
    const a=Math.min(to,base/pace)-2,z=Math.max(to,base/pace)+2;
    moved=cards.filter((c,k)=>k>=a&&k<=z);for(const c of moved)c.style.willChange="transform";
  };
  const shift=x=>{off=x-base;for(const c of moved)c.style.transform=`translate3d(${-off}px,0,0)`;show()};
  // 옮긴 그림을 그 자리의 스크롤로 바꾼다. 눈에는 그대로 보인다
  const lay=x=>{
    for(const c of moved)c.style.transform=c.style.willChange="";
    moved=[];off=0;strip.scrollTo({left:x,behavior:"instant"});
  };
  // 그 편까지 미끄러져 가서 선다. 손가락이 밀던 속도(speed, 1밀리초에 몇 픽셀)를 이어받아 점점 느려지고, 지나치지 않는다
  const PULL=.0105;
  const go=(i,smooth=true,speed=0)=>{
    halt();clearTimeout(timer);allow(goal=i);
    const end=i*pace,far=place()-end;
    if(!smooth||still.matches||Math.abs(far)<1){lay(end);strip.classList.remove("held");show();return sync()}
    lift(i);
    const push=speed*far<0?Math.sign(speed)*Math.min(Math.abs(speed),PULL*Math.abs(far)):0,bend=push+PULL*far;let start;
    const slide=t=>{
      start??=t;const k=t-start,rest=(far+bend*k)*Math.exp(-PULL*k);
      if(k<1200&&Math.abs(rest)>.3){shift(end+rest);frame=requestAnimationFrame(slide)}
      else{frame=0;lay(end);strip.classList.remove("held");show();sync()}
    };
    frame=requestAnimationFrame(slide);
  };
  const sync=()=>{
    if(now<0||drag||frame||moved.length)return;
    allow(goal=now);ready();play();
    if(!items[now].checked){items[now].checked=true;chosen(items[now])}
  };
  // 손가락: 그림이 손을 그대로 따라오고, 놓으면 민 쪽으로 딱 한 편 넘어간다. 위아래로 밀면 쪽이 움직인다.
  // 옆으로 민다고 판단한 순간 브라우저의 스크롤을 막는다. 막지 않으면 사파리가 도중에 신호를 끊는다
  const LAST=cards.length-1,near=x=>Math.max(0,Math.min(LAST,x));
  strip.addEventListener("touchstart",e=>{
    if(e.touches.length>1){if(drag){drag=null;if(moved.length)go(goal)}return}
    const t=e.touches[0];
    // 미끄러지던 것을 손가락으로 세우면 거기서부터 다시 민다
    if(frame){halt();lay(base+off)}
    clearTimeout(timer);drag={x:t.clientX,y:t.clientY,left:strip.scrollLeft,side:0,track:[[e.timeStamp,t.clientX]]};
  },{passive:true});
  strip.addEventListener("touchmove",e=>{
    if(!drag||e.touches.length>1||drag.side<0)return;
    const t=e.touches[0],x=t.clientX-drag.x,y=t.clientY-drag.y;
    if(!drag.side){
      if(Math.abs(x)<4&&Math.abs(y)<4)return;
      if(Math.abs(x)<Math.abs(y)||!e.cancelable){drag.side=-1;return}
      drag.side=1;drag.x=t.clientX;lift(near(goal-Math.sign(x))); // 여기서부터 따라가야 처음에 튀지 않는다
    }
    if(e.cancelable)e.preventDefault();
    drag.track.push([e.timeStamp,t.clientX]);while(drag.track.length>2&&e.timeStamp-drag.track[0][0]>90)drag.track.shift();
    drag.to=Math.max(near(goal-1)*pace,Math.min(near(goal+1)*pace,drag.left-(t.clientX-drag.x)));
    // 한 화면에 한 번만 그린다
    drag.paint??=requestAnimationFrame(()=>{if(!drag)return;drag.paint=null;shift(drag.to)});
  },{passive:false});
  const drop=e=>{
    if(!drag||e.touches.length)return;
    const d=drag,t=e.changedTouches[0],x=t.clientX-d.x,[at,from]=d.track[0];
    cancelAnimationFrame(d.paint);if(d.to!==undefined)shift(d.to);drag=null;
    if(d.side<1)return strip.classList.contains("held")||Math.abs(strip.scrollLeft-goal*pace)>1?go(goal):sync();
    const speed=e.timeStamp-at>160?0:(t.clientX-from)/Math.max(16,e.timeStamp-at);
    go(Math.abs(x)>=24||Math.abs(x)>=8&&speed*x>.3*Math.abs(x)?near(goal-Math.sign(x)):goal,true,-speed);
  };
  strip.addEventListener("touchend",drop,{passive:true});strip.addEventListener("touchcancel",drop,{passive:true});
  const restore=()=>{width=strip.clientWidth;pace=step();go(Math.max(0,items.findIndex(x=>x.checked)),false);show()};
  strip.addEventListener("scroll",()=>{if(moved.length)return;requestAnimationFrame(show);clearTimeout(timer);timer=setTimeout(sync,120)},{passive:true});
  items.forEach((x,i)=>x.addEventListener("change",()=>go(i)));
  cards.forEach((c,i)=>c.querySelector(".mv").addEventListener("click",()=>{if(i!==now)go(i)}));
  for(const b of [before,after])b.addEventListener("click",()=>{if(b.getAttribute("aria-disabled")!=="true")go(now+ +b.dataset.go)});
  new IntersectionObserver(l=>{visible=l.at(-1).isIntersecting;ready();play()},{threshold:.25}).observe(strip);
  restore();
  // 창의 높이만 바뀌어도 영상의 크기가 달라지므로, 보던 공정을 다시 가운데에 놓는다
  return {restore,sync,resize:()=>{if(strip.clientWidth!==width||Math.abs(step()-pace)>.5)restore()}};
}

// 영상은 화면에 들어오면 돌고 나가면 멈춘다. 누르면 멈추거나 다시 돈다
(()=>{
  const all=[...document.querySelectorAll(".mv")];if(!all.length)return;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const see=new IntersectionObserver(list=>{for(const x of list){const v=x.target.firstElementChild;if(x.isIntersecting&&!still&&!v.dataset.held)v.play().catch(()=>{});else if(!x.isIntersecting){v.pause();if(!x.boundingClientRect.width&&v.currentTime)v.currentTime=0}}},{threshold:.35}); // 다른 것을 골라 사라진 영상은, 다시 고르면 처음부터 돈다
  // 멈춰 있으면 재생 표시를 띄우고, 읽어 주는 이름도 누르면 일어날 일로 바꾼다
  for(const b of all){const v=b.firstElementChild,name=()=>{b.classList.toggle("off",v.paused);b.setAttribute("aria-label",`${b.dataset.name}, ${v.paused?b.dataset.play:b.dataset.stop}`)};v.addEventListener("play",name);v.addEventListener("pause",name);if(!b.closest(".ln"))see.observe(b);b.addEventListener("click",()=>{const v=b.firstElementChild;if(b.closest(".f:not(.on)"))return;if(v.paused){delete v.dataset.held;v.play().catch(()=>{})}else{v.dataset.held=1;v.pause()}})}
})();
// 수출과 매출 차트: 펼쳐진 채로 나타나 접혀 합쳐지는 움직임은 gallery.css 에 있다. 아직 눈앞에 없으면 처음 자리에서 기다렸다가, 들어올 때 움직인다
for(const c of document.querySelectorAll(".cs")){
  let seen=false;const all=()=>c.getAnimations({subtree:true}),hold=()=>{if(!seen)for(const a of all()){a.pause();a.currentTime=0}};
  hold();c.addEventListener("animationstart",hold);
  new IntersectionObserver((l,o)=>{if(!l.some(x=>x.isIntersecting))return;seen=true;o.disconnect();for(const a of all())a.play()},{threshold:.6}).observe(c.querySelector(".pl"))}
// 산업별 품목과 기업: 누르면 위에 펼쳐져 있던 그림이 접히므로, 그만큼 화면을 함께 옮겨 누른 줄이 손가락 밑에 그대로 있게 한다
for(const box of document.querySelectorAll(".nds")){
  const root=document.documentElement,still=matchMedia("(prefers-reduced-motion:reduce)");let open=box.querySelector("input:checked"),frame;
  box.addEventListener("change",e=>{
    const row=e.target.closest("label"),above=open.compareDocumentPosition(e.target)&4,shut=above&&still.matches?open.closest(".nd").querySelector(".nop>div").scrollHeight:0;
    const top=row.getBoundingClientRect().top+shut,end=performance.now()+700;open=e.target;cancelAnimationFrame(frame);root.style.overflowAnchor="none";
    const hold=now=>{const d=row.getBoundingClientRect().top-top;if(Math.abs(d)>.5)scrollBy({top:d,behavior:"instant"});if(now<end)frame=requestAnimationFrame(hold);else root.style.overflowAnchor=""};
    hold(0)})}
// 채팅: 첫 질문은 눈앞에 오면 저절로 흐른다. 다음 질문은 입력칸에 한 글자씩 적히고, 누르면 말풍선이 되어 올라가 답이 이어진다.
// 그림을 다 받을 때까지는 도구가 조회하는 모습으로 기다린다. 나타나는 움직임은 gallery.css 에 있다
for(const box of document.querySelectorAll(".cw")){
  const turns=[...box.querySelectorAll(".tn")],pen=box.querySelector(".cm"),[typed,rest]=pen.querySelectorAll("b,i"),send=pen.querySelector("button"),end=box.querySelector(".ce");
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches,wait=ms=>new Promise(r=>setTimeout(r,still?0:ms)),words=t=>t.querySelector(".q").textContent;
  // 이 너비와 밝기에서 보이는 그림만 미리 받는다
  const load=t=>Promise.all([...t.querySelectorAll(".wg img")].filter(i=>getComputedStyle(i).display!=="none").map(i=>{i.loading="eager";return i.decode().catch(()=>{})}));
  let at=0,watch,pass=0;
  const type=text=>{const mine=++pass,start=performance.now(),pace=Math.min(30,1100/text.length),step=now=>{if(mine!==pass)return;const n=Math.max(0,Math.min(text.length,Math.ceil((now-start)/pace)));typed.textContent=text.slice(0,n);rest.textContent=text.slice(n);if(n<text.length)requestAnimationFrame(step)};requestAnimationFrame(step)};
  const offer=()=>{const t=turns[at];pen.hidden=!t;end.hidden=!!t;if(!t)return;const text=words(t);send.setAttribute("aria-label",`${pen.dataset.send}: ${text}`);typed.textContent=still?text:"";rest.textContent=still?"":text;pen.classList.remove("off");load(t);
    if(!still){watch=new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();type(text)}},{threshold:.9});watch.observe(pen)}};
  const ask=async keys=>{const t=turns[at];if(!t||at&&pen.classList.contains("off"))return;at++;pass++;watch?.disconnect();pen.classList.add("off");t.classList.add("in");
    if(at>1){if(keys)t.focus({preventScroll:true});t.scrollIntoView({block:"start",behavior:still?"auto":"smooth"})}
    await Promise.all([wait(1350),Promise.race([load(t),wait(6000)])]);t.classList.add("ok");await wait(1500);offer()};
  pen.classList.add("off");pen.addEventListener("click",e=>ask(!e.detail));
  if(still)ask();else new IntersectionObserver((l,o)=>{if(l.some(x=>x.isIntersecting)){o.disconnect();ask()}},{rootMargin:"0px 0px -14% 0px"}).observe(turns[0].querySelector(".wk"));
}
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
  const fields={film:["clip","process"],fold:["fold","evidence"],screen:["screen",page==="industry-dive"?"explore":"screens"],sheet:["sheet","specimens"],case:["case","convert"],hold:["hold","study"],pair:["pair","versus"],field:["field","industries"],node:["node","mapping"]};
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

    if(page==="industry-in-a-minute"){
      const moved={hbm:"bond",robot:"gpu"}[q.get("clip")];
      if(moved)q.set("clip",moved);
    }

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
  bind(".vw","screen");bind(".dn","widget");

  const line=one(".ln");
  if(line)strips.push(processLine(line,pick));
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
