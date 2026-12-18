(function(){
  var sc=document.currentScript,name=sc.getAttribute('data-name')||'Lorzy Event';
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(function(){});
  var standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
  if(standalone)return;
  var K='lz_pwa_'+name.replace(/\W/g,''),T;
  try{if(localStorage.getItem(K))return}catch(e){}
  var TX={
    fr:{a:'Installe '+name+' sur ton téléphone',i:'Appuie sur <b>Partager</b> puis <b>Sur l’écran d’accueil</b>',b:'Installer',x:'Plus tard'},
    en:{a:'Install '+name+' on your phone',i:'Tap <b>Share</b> then <b>Add to Home Screen</b>',b:'Install',x:'Later'},
    it:{a:'Installa '+name+' sul telefono',i:'Tocca <b>Condividi</b> poi <b>Aggiungi a Home</b>',b:'Installa',x:'Più tardi'},
    es:{a:'Instala '+name+' en tu móvil',i:'Toca <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>',b:'Instalar',x:'Más tarde'},
    de:{a:'Installiere '+name+' auf deinem Handy',i:'Tippe auf <b>Teilen</b> dann <b>Zum Home-Bildschirm</b>',b:'Installieren',x:'Später'}
  };
  function L(){var l='fr';try{l=localStorage.getItem('lz_lang')||(navigator.language||'fr').slice(0,2)}catch(e){}return TX[l]||TX.en}
  var ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var dp=null;
  function bar(){
    if(document.getElementById('pwab'))return;
    var t=L(),d=document.createElement('div');d.id='pwab';
    d.style.cssText='position:fixed;left:10px;right:10px;bottom:calc('+(sc.getAttribute('data-lift')||10)+'px + env(safe-area-inset-bottom));z-index:99999;background:#09090a;color:#fff;border-radius:16px;padding:12px 14px;font:14px/1.35 system-ui,-apple-system,sans-serif;box-shadow:0 8px 30px #0006;display:flex;align-items:center;gap:12px';
    d.innerHTML='<img src="'+(sc.getAttribute('data-icon')||'/icon-192.png')+'" width="44" height="44" style="border-radius:10px;flex:none"><div style="flex:1;min-width:0"><div style="font-weight:700">'+t.a+'</div>'+(dp?'':'<div style="opacity:.8;font-size:13px;margin-top:2px">'+t.i+'</div>')+'</div>'+(dp?'<button id="pwai" style="background:#fff;color:#09090a;border:0;border-radius:10px;padding:9px 13px;font-weight:700;font-size:14px">'+t.b+'</button>':'')+'<button id="pwax" aria-label="'+t.x+'" style="background:none;border:0;color:#fff;opacity:.7;font-size:20px;padding:4px">✕</button>';
    document.body.appendChild(d);
    document.getElementById('pwax').onclick=function(){d.remove();try{localStorage.setItem(K,'1')}catch(e){}};
    var bi=document.getElementById('pwai');
    if(bi)bi.onclick=function(){dp.prompt();dp.userChoice.finally(function(){d.remove();dp=null})};
  }
  addEventListener('beforeinstallprompt',function(e){e.preventDefault();dp=e;clearTimeout(T);T=setTimeout(bar,2500)});
  addEventListener('appinstalled',function(){var d=document.getElementById('pwab');if(d)d.remove()});
  if(ios)T=setTimeout(bar,3000);
})();
