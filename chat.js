/* Colombia Telas SAS — chat web de Telma (Meteor). Carga después de la página para no frenarla. */
(function(){
  var hecho=false;
  function subir(){ // la burbuja va encima de «Mi lista» y de la barra del celular
    var h=[].slice.call(document.querySelectorAll('body > *, html > *')).filter(function(e){return e.shadowRoot&&e.shadowRoot.querySelector('button.l')})[0];
    if(!h)return false;
    var s=document.createElement('style');s.textContent='.l{bottom:84px!important}';h.shadowRoot.appendChild(s);return true;
  }
  function cargar(){
    if(hecho)return;hecho=true;
    window.$metChat={token:atob('d2d0X2xpdmVfZTIwNTFhMjc0NWM4MDA4MjQ0YjAyMDFm')};
    var j=document.createElement('script');j.async=true;j.src='https://api.met.meteor.com.co/widget/v1.js';document.head.appendChild(j);
    var n=0,t=setInterval(function(){if(subir()||++n>40)clearInterval(t)},500);
  }
  if(document.readyState==='complete')setTimeout(cargar,2500);else addEventListener('load',function(){setTimeout(cargar,2500)});
})();
