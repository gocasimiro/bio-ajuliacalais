/* Animações leves do media kit. Sem JS, tudo aparece normalmente. */

/* destaque que anda de marca em marca, em loop: sempre há uma acesa.
   Com o mouse em cima, o destaque segue o cursor; ao sair, continua dali.
   Com "reduzir movimento", a cor troca sem transição (ver styles.css). */
(function () {
  'use strict';
  var lista = document.querySelector('.marcas');
  if (!lista) return;
  var nomes = Array.prototype.slice.call(lista.querySelectorAll('span'));
  var i = 0, timer = null;

  function acender(n) {
    nomes[i].classList.remove('aceso');
    i = n % nomes.length;
    nomes[i].classList.add('aceso');
  }
  function rodar() { if (!timer) timer = setInterval(function () { acender(i + 1); }, 1250); }
  function parar() { clearInterval(timer); timer = null; }

  acender(0);
  rodar();
  lista.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    parar();
    var n = nomes.indexOf(e.target);
    if (n > -1) acender(n);
  });
  lista.addEventListener('pointerleave', rodar);
})();

/* entrada suave das seções */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (itens) {
    itens.forEach(function (i) {
      if (i.isIntersecting) { i.target.classList.add('in'); io.unobserve(i.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(function (el) { io.observe(el); });
})();
