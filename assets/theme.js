(()=>{
  const doc=document.documentElement;
  doc.classList.add("js");
  try{if(localStorage.getItem("marco-portfolio-theme")==="dark")doc.dataset.theme="dark"}catch{}
  // 프로젝트 사이에서만 책장 넘김의 방향을 이어받는다.
  if(doc.dataset.view!=="project")addEventListener("pagereveal",({viewTransition})=>{
    try{sessionStorage.removeItem("marco-portfolio-from")}catch{}
    // 홈이 다시 보이는 순간부터 카드가 터치를 받도록 전환 화면을 걷어 낸다.
    if(doc.dataset.view!=="home"||!viewTransition)return;
    viewTransition.ready.catch(e=>{if(e.name!=="AbortError")throw e});
    viewTransition.skipTransition();
  });
  if(doc.dataset.view!=="home")return;
  const paths={openproxy:"projects/open-proxy/",trade:"projects/world-export/",widgets:"projects/market-calendar/",films:"projects/industry-in-a-minute/",design:"projects/industry-dive/",about:"about/"};
  function route(){
    const url=new URL(location.href),q=url.searchParams,hash=url.hash.slice(1);
    const lang=["ko","en"].includes(q.get("lang"))?q.get("lang"):doc.lang;
    let name=hash.startsWith("C/")?hash.split("/")[1]:hash;
    if(["hbm","ald","robot","etch","spring"].includes(q.get("clip")))name="films";
    if(Object.hasOwn(paths,name))url.hash="";
    else if(/^(?:sage|memory|ai|chip|supply|battery|space|trade|company|products?|explore|industry|film|[a-z0-9-]+\/L\d)(\/|$|\?)/i.test(hash))name="design";
    else if(lang!==doc.lang)name=null;
    else return;
    url.pathname=(lang==="en"?"/en/":"/")+(name?paths[name]:"");
    q.delete("lang");
    location.replace(url);
  }
  route();
  addEventListener("hashchange",route);
})();
