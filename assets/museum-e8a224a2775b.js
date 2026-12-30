(() => {
 const url=new URL(location.href);
 if(url.searchParams.has('__jjupdate')){
   window.jjFail();
   return;
 }
 url.searchParams.set('__jjupdate',Date.now().toString());
 location.replace(url.href);
})();
