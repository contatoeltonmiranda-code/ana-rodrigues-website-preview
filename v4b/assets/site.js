(function(){
  var hdr=document.querySelector('.hdr');
  function onScroll(){if(hdr)hdr.classList.toggle('is-scrolled',window.scrollY>8)}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // submenu "Como posso ajudar?" (teclado/toque)
  document.querySelectorAll('.nav__drop').forEach(function(d){
    var b=d.querySelector('.nav__caret');
    b.addEventListener('click',function(){var o=d.classList.toggle('is-open');b.setAttribute('aria-expanded',o)});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'){d.classList.remove('is-open');b.setAttribute('aria-expanded','false');b.focus()}});
    document.addEventListener('click',function(e){if(!d.contains(e.target)){d.classList.remove('is-open');b.setAttribute('aria-expanded','false')}});
  });

  // menu mobile
  var m=document.getElementById('mnav'),open=document.querySelector('.burger'),close=m&&m.querySelector('.mnav__close');
  function setM(o){m.classList.toggle('is-open',o);open.setAttribute('aria-expanded',o);document.body.style.overflow=o?'hidden':'';m.inert=!o;if(o){close.focus()}else{open.focus()}}
  if(m){m.inert=true;open.addEventListener('click',function(){setM(true)});close.addEventListener('click',function(){setM(false)});
    m.addEventListener('keydown',function(e){if(e.key==='Escape')setM(false)});}

  // testemunhos: filtro + setas + ampliar
  var t=document.querySelector('.tst');
  if(t){
    var track=t.querySelector('.track'),cards=[].slice.call(t.querySelectorAll('.tcard'));
    t.querySelectorAll('.chips button').forEach(function(btn){
      btn.addEventListener('click',function(){
        t.querySelectorAll('.chips button').forEach(function(x){x.setAttribute('aria-pressed','false')});
        btn.setAttribute('aria-pressed','true');var c=btn.dataset.f;
        cards.forEach(function(k){k.hidden=!(c==='all'||k.dataset.c===c)});track.scrollTo({left:0});
      });
    });
    t.querySelectorAll('.tst__nav button').forEach(function(b){
      b.addEventListener('click',function(){var w=(cards.find(function(k){return !k.hidden})||cards[0]).offsetWidth+20;track.scrollBy({left:(b.dataset.d==='1'?1:-1)*w,behavior:'smooth'})});
    });
    var dlg=document.getElementById('zoom'),zi=document.createElement('img');dlg.appendChild(zi);
    cards.forEach(function(k){k.addEventListener('click',function(){var i=k.querySelector('img');zi.src=i.src;zi.alt=i.alt;dlg.showModal()})});
    dlg.querySelector('button').addEventListener('click',function(){dlg.close()});
    dlg.addEventListener('click',function(e){if(e.target===dlg)dlg.close()});
  }
})();

// reveal no scroll (.rv) - IntersectionObserver + varredura rAF (PowerLogos/Sandro): nada fica preso invisivel
(function(){
  var alvos=[].slice.call(document.querySelectorAll('.rv'));
  function mostra(el){el.classList.add('is-in')}
  var reduz=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduz||!('IntersectionObserver' in window)){alvos.forEach(mostra);return}
  var io=new IntersectionObserver(function(ents){ents.forEach(function(en){if(en.isIntersecting){mostra(en.target);io.unobserve(en.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0.08});
  alvos.forEach(function(el){io.observe(el)});
  var pend=false;
  function varre(){pend=false;var lim=innerHeight*0.94,resta=0;
    alvos.forEach(function(el){if(el.classList.contains('is-in'))return;if(el.getBoundingClientRect().top<lim){mostra(el);io.unobserve(el)}else resta++});
    if(!resta){removeEventListener('scroll',agenda);removeEventListener('resize',agenda)}}
  function agenda(){if(!pend){pend=true;requestAnimationFrame(varre)}}
  addEventListener('scroll',agenda,{passive:true});addEventListener('resize',agenda);agenda();
})();

// v3 - "Ler mais" do comparador: abre/fecha no proprio sitio (o texto completo ja esta no HTML)
(function(){
  document.querySelectorAll('.more').forEach(function(b){
    b.addEventListener('click',function(){
      var c=b.parentElement,aberto=c.classList.toggle('is-clip')===false;
      b.setAttribute('aria-expanded',aberto);b.textContent=aberto?'Ler menos':'Ler mais';
    });
  });
})();

// v3 - parallax leve das galerias (data-par = fator; usa a propriedade translate, nao conflitua com o reveal)
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-par]'));
  if(!els.length||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var pend=false;
  function upd(){pend=false;var h=innerHeight;
    els.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<-200||r.top>h+200)return;
      var off=(r.top+r.height/2)-h/2;el.style.setProperty('--py',(off*parseFloat(el.dataset.par)).toFixed(1)+'px')});}
  function ag(){if(!pend){pend=true;requestAnimationFrame(upd)}}
  addEventListener('scroll',ag,{passive:true});addEventListener('resize',ag);ag();
})();
