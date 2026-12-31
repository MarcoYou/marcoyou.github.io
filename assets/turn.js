// 프로젝트에서 프로젝트로 갈 때 책장이 넘어가듯 다음 면은 오른쪽에서, 이전 면은 왼쪽에서 덮는다
addEventListener("pagereveal",e=>{
  const from=window.navigation?.activation?.from?.url;if(!e.viewTransition||!from)return;
  const all=(document.documentElement.dataset.order||"").split(" "),at=u=>all.indexOf((/projects\/([^/]+)\//.exec(u)||[])[1]),a=at(from),b=at(location.href);
  if(a>=0&&b>=0&&a!==b)e.viewTransition.types?.add(b>a?"next":"prev");
});
