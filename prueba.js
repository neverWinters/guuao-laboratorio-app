'use strict';
(()=>{
 window.addEventListener('flutter-first-frame',()=>{document.body.classList.add('cargado')},{once:true});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 const vv=window.visualViewport;
 if (vv) {
  let cuadro=0;
  const ajustar=()=>{
    cancelAnimationFrame(cuadro);
    cuadro=requestAnimationFrame(()=>{
      const alto=Math.max(0,Math.round(window.innerHeight-vv.height));
      const abierto=Math.abs(vv.scale-1)<0.02 && alto>108;
      const arriba=abierto?Math.max(0,Math.min(alto,Math.round(vv.offsetTop))):0;
      const estilo=document.body.style;
      estilo.setProperty('--subida',arriba+'px');
      estilo.setProperty('--teclado',(abierto?alto-arriba:0)+'px');
    });
  };
  vv.addEventListener('resize',ajustar,{passive:true});
  vv.addEventListener('scroll',ajustar,{passive:true});
  window.addEventListener('resize',ajustar,{passive:true});
  ajustar();
 }
 const u=new URL(location.href);
 const id=u.pathname.includes('/recetario/')?'recetario':u.searchParams.get('p');
 const items=new Map([
 ['recetario',['Recetario','Elige una botella, marca lo que necesitas y revisa el carrito. Solo para mayores de edad.']],
 ['equipo',['Guaiqueríes','Explora el plantel o deja un comentario de prueba. Solo tú podrás verlo.']],
 ['pro-fan',['Club Pro Fan','Activa el plan de prueba con crédito ficticio y explora los beneficios.']],
 ['estadio',['Comida en el estadio','Combina dos locales y elige entre retirar tu pedido o recibirlo en la butaca.']]
 ]);
 const [nombre,pista]=items.get(id)||items.get('equipo');
 document.title=nombre+' · Prueba GUUAO';
 document.getElementById('modulo').textContent=nombre;
 document.getElementById('pista').textContent=pista;
 document.getElementById('reset').addEventListener('click',()=>{location.reload()});
 const bloquear=()=>null;
 Object.defineProperty(window,'open',{value:bloquear,writable:false});
 document.addEventListener('click',e=>{const a=e.target.closest?.('a');if(a&& (a.origin!==location.origin||!a.pathname.startsWith(new URL('../',u).pathname))){e.preventDefault();e.stopImmediatePropagation()}},true);
 const avisar=()=>{if(!document.body.classList.contains('cargado'))document.body.classList.add('fallo')};
 window.addEventListener('error',e=>{if(e.target?.tagName==='SCRIPT')avisar()},true);
 window.setTimeout(avisar,65000);
})();
