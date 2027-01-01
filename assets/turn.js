// 프로젝트에서 프로젝트로 갈 때 책장이 넘어가듯 다음 면은 오른쪽에서, 이전 면은 왼쪽에서 덮는다. 떠나온 주소는 이 탭 안에만 잠시 적어 둔다
{const key="marco-portfolio-from",order=(document.documentElement.dataset.order||"").split(" "),at=u=>order.indexOf((/projects\/([^/]+)\//.exec(u)||[])[1]);
addEventListener("pagehide",()=>{try{sessionStorage.setItem(key,location.pathname)}catch{}});
addEventListener("pagereveal",e=>{let from="";try{from=sessionStorage.getItem(key)||"";sessionStorage.removeItem(key)}catch{}
  const a=at(from),b=at(location.pathname);if(e.viewTransition&&a>=0&&b>=0&&a!==b)e.viewTransition.types?.add(b>a?"next":"prev")})}
