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
// 첫 화면의 칸: 마우스를 올리거나 손가락을 대면 색이 뒤집히면서 그림이 제 움직임을 한 번 한다. 저절로 움직이지는 않는다
(()=>{
  const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const go=async s=>{if(!s||still||s.classList.contains("plays"))return;s.classList.add("plays");await Promise.allSettled(s.getAnimations({subtree:true}).filter(a=>a.animationName!=="focus"&&!(a instanceof CSSTransition)).map(a=>a.finished));s.classList.remove("plays")};
  for(const a of document.querySelectorAll(".i")){const s=a.querySelector(".mo"),on=()=>a.classList.add("on"),off=()=>a.classList.remove("on");
    a.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){on();go(s)}});a.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")off()});a.addEventListener("focus",()=>{if(a.matches(":focus-visible"))go(s)});
    // 손가락: 떼어도 움직임이 끝날 때까지 뒤집힌 채로 있는다
    a.addEventListener("pointerdown",async e=>{if(e.pointerType==="mouse")return;on();await Promise.all([go(s),new Promise(r=>setTimeout(r,900))]);if(!s?.classList.contains("plays"))off()})}
})();
// 영상은 화면에 들어오면 돌고 나가면 멈춘다. 누르면 멈추거나 다시 돈다
(()=>{
  const all=[...document.querySelectorAll(".mv")];if(!all.length)return;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const see=new IntersectionObserver(list=>{for(const x of list){const v=x.target.firstElementChild;if(x.isIntersecting&&!still&&!v.dataset.held)v.play().catch(()=>{});else if(!x.isIntersecting)v.pause()}},{threshold:.35});
  // 멈춰 있으면 재생 표시를 띄우고, 읽어 주는 이름도 누르면 일어날 일로 바꾼다
  for(const b of all){const v=b.firstElementChild,name=()=>{b.classList.toggle("off",v.paused);b.setAttribute("aria-label",`${b.dataset.name}, ${v.paused?b.dataset.play:b.dataset.stop}`)};v.addEventListener("play",name);v.addEventListener("pause",name);see.observe(b);b.addEventListener("click",()=>{const v=b.firstElementChild;if(v.paused){delete v.dataset.held;v.play().catch(()=>{})}else{v.dataset.held=1;v.pause()}})}
})();
// 주소 끝에 ?clip=hbm 처럼 적으면 그 영상을 고른 채로 연다. 다른 영상을 고르면 주소도 따라 바뀌어 그대로 보낼 수 있다
(()=>{
  const all=[...document.querySelectorAll('[name=film]')];if(!all.length)return;
  const id=new URLSearchParams(location.search).get("clip"),pick=all.find(x=>x.id==="film-"+id);
  for(const x of all)x.addEventListener("change",()=>history.replaceState(history.state,"","?clip="+x.id.slice(5)));
  if(!pick)return;pick.checked=true;const f=document.querySelector(".f-"+id),box=f.parentElement;box.scrollLeft=f.offsetLeft-box.offsetLeft-20;
  if(matchMedia("(max-width:899px)").matches)box.scrollIntoView({block:"start"});
})();
// 수출과 매출 차트: 처음 눈앞에 들어오면 한 번 접었다 펴서, 위아래가 같은 모양임을 보여 준다. 무엇이든 고르면 그만둔다
(()=>{
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  for(const c of document.querySelectorAll(".cs")){const box=c.closest("section");let t;
    const see=new IntersectionObserver(l=>{if(!l.some(x=>x.isIntersecting))return;see.disconnect();if(box.querySelector("#fold-shut").checked)return;t=setTimeout(()=>{c.classList.add("peek");t=setTimeout(()=>c.classList.remove("peek"),1700)},600)},{threshold:.8});
    see.observe(c.querySelector(".pl"));box.addEventListener("change",()=>{see.disconnect();clearTimeout(t);c.classList.remove("peek")})}
})();
// 언어를 바꿔도 고른 것과 보던 자리를 지킨다. 이 탭 안에만 잠시 적어 둔다
(()=>{
  const key="marco-portfolio-keep",here=location.pathname.replace(/^\/en(?=\/)/,""),link=document.querySelector(".end a[hreflang]"),max=()=>document.documentElement.scrollHeight-innerHeight;
  link?.addEventListener("click",()=>{try{sessionStorage.setItem(key,JSON.stringify({here,on:[...document.querySelectorAll("input:checked")].map(x=>x.id),at:max()>0?scrollY/max():0}))}catch{}});
  let k;try{k=JSON.parse(sessionStorage.getItem(key));sessionStorage.removeItem(key)}catch{}
  if(!k||k.here!==here)return;for(const id of k.on||[]){const x=document.getElementById(id);if(x&&!x.checked){x.checked=true;x.dispatchEvent(new Event("change",{bubbles:true}))}}
  if(k.at>.01&&!location.hash)scrollTo(0,k.at*max());
})();
// 견본의 어두운 장은 페이지가 다 열린 뒤에 미리 받아 둔다
addEventListener("load",()=>(window.requestIdleCallback||setTimeout)(()=>{for(const i of document.querySelectorAll(".p .dark img"))i.loading="eager"}));
