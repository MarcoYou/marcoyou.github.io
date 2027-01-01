(()=>{
  const doc=document.documentElement;
  doc.classList.add("js");
  try{if(localStorage.getItem("marco-portfolio-theme")==="dark")doc.dataset.theme="dark"}catch{}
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
