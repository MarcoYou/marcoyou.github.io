// 밝은 화면과 어두운 화면을 바꾼다. 단추 자리에서 원이 번지듯 뒤집힌다
(()=>{
  const h=document.documentElement,b=document.querySelector("[data-theme-button]"),m=document.querySelector('meta[name="theme-color"]');
  const set=dark=>{h.dataset.theme=dark?"dark":"light";b.title=b.dataset[h.dataset.theme];b.setAttribute("aria-label",b.title);if(m)m.content=getComputedStyle(document.querySelector(".cv")).backgroundColor};
  set(h.dataset.theme==="dark");
  b.addEventListener("click",()=>{
    const dark=h.dataset.theme!=="dark",r=b.getBoundingClientRect();
    try{localStorage.setItem("marco-portfolio-theme",dark?"dark":"light")}catch{}
    if(!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches)return set(dark);
    h.style.setProperty("--cx",r.left+r.width/2+"px");h.style.setProperty("--cy",r.top+r.height/2+"px");h.classList.add("flip");
    document.startViewTransition(()=>set(dark)).finished.finally(()=>h.classList.remove("flip"));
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
// 첫 화면의 그림: 마우스를 올리면 그림마다 제 움직임을 한 번 한다. 손가락으로 보는 화면에서는 칸이 눈앞에 들어올 때 한 번 움직인다
(()=>{
  const all=[...document.querySelectorAll(".mo")];if(!all.length||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const go=async s=>{if(s.classList.contains("plays"))return;s.classList.add("plays");await Promise.allSettled(s.getAnimations({subtree:true}).filter(a=>a.animationName!=="focus").map(a=>a.finished));s.classList.remove("plays")};
  if(matchMedia("(hover:hover)").matches)for(const s of all){const a=s.closest("a");a.addEventListener("pointerenter",()=>go(s));a.addEventListener("focus",()=>go(s))}
  // 손가락 화면: 눈앞에 들어온 그림을 하나씩 차례로 움직인다. 화면 밖으로 나갔다 돌아오면 다시 움직인다
  else{const ready=new Set(all);let at=performance.now()+900;const see=new IntersectionObserver(list=>{for(const x of list){const s=x.target;if(!x.isIntersecting)ready.add(s);else if(x.intersectionRatio>=.9&&ready.delete(s)){const now=performance.now(),t=Math.max(at,now);at=t+450;setTimeout(go,t-now,s)}}},{threshold:[0,.9],rootMargin:"-12% 0px -12% 0px"});for(const s of all)see.observe(s)}
})();
// 영상은 화면에 들어오면 돌고 나가면 멈춘다. 누르면 멈추거나 다시 돈다
(()=>{
  const all=[...document.querySelectorAll(".mv")];if(!all.length)return;const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
  const see=new IntersectionObserver(list=>{for(const x of list){const v=x.target.firstElementChild;if(x.isIntersecting&&!still&&!v.dataset.held)v.play().catch(()=>{});else if(!x.isIntersecting)v.pause()}},{threshold:.35});
  for(const b of all){see.observe(b);b.addEventListener("click",()=>{const v=b.firstElementChild;if(v.paused){delete v.dataset.held;v.play().catch(()=>{})}else{v.dataset.held=1;v.pause()}})}
})();
// 주소 끝에 ?clip=hbm 처럼 적으면 그 영상을 고른 채로 연다
(()=>{
  const id=new URLSearchParams(location.search).get("clip"),pick=/^[a-z]+$/.test(id||"")&&document.getElementById("film-"+id);if(!pick)return;
  pick.checked=true;const f=document.querySelector(".f-"+id),box=f.parentElement;box.scrollLeft=f.offsetLeft-box.offsetLeft-20;
})();
