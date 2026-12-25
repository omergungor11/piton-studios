/**
 * <head> icinde, ilk boyamadan once calisir: animasyonlu ogeler en bastan gizli baslar (titreme olmaz).
 * `is-preloading` yalnizca eski anasayfada (Preloader orada); ic sayfalarda baslik animasyonu beklemez.
 * Gozlemci 3 sn icinde baglanmazsa (JS hatasi) sinif kaldirilir, icerik gorunur kalir.
 *
 * Ayri dosyada, cunku 'use client' modulunden alinan metin <head>'de istemci referansi olur: o dosya gec inerse React
 * <head>'i iki kez okuyup yerini kaybeder ve sayfayi bastan cizer (#418, react/react#37551). Buraya 'use client' ekleme.
 */
export const REVEAL_BOOT_SCRIPT =
  "(function(){var d=document.documentElement;if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('reveal-ready');try{if(/^\\/(tr|en|ru)\\/?$/.test(location.pathname)&&window.matchMedia('(min-width: 1001px)').matches&&!sessionStorage.getItem('piton-preloader-seen'))d.classList.add('is-preloading')}catch(e){}setTimeout(function(){d.classList.remove('is-preloading')},2500);setTimeout(function(){if(!window.__revealMounted)d.classList.remove('reveal-ready')},3000)})();";
