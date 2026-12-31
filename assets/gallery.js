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
