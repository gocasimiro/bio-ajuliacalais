/* Animações leves do media kit. Sem JS, tudo aparece normalmente. */

/* destaque que anda de marca em marca, em loop: sempre há uma acesa.
   Com o mouse em cima ou o foco do teclado num link, o destaque segue a
   marca e o loop pausa; ao sair, continua dali.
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

  function seguir(alvo) {
    var link = alvo.closest('a');
    var n = nomes.indexOf(link ? link.querySelector('span') : alvo);
    if (n > -1) acender(n);
  }
  function retomar() {
    if (!lista.matches(':hover') && !lista.querySelector('a:focus-visible')) rodar();
  }

  acender(0);
  rodar();
  lista.addEventListener('pointerover', function (e) {
    if (e.pointerType !== 'mouse') return;
    parar();
    seguir(e.target);
  });
  lista.addEventListener('pointerleave', retomar);
  lista.addEventListener('focusin', function (e) {
    if (!e.target.matches(':focus-visible')) return;
    parar();
    seguir(e.target);
  });
  /* o foco só sai de fato depois do evento */
  lista.addEventListener('focusout', function () { setTimeout(retomar, 0); });
})();

/* "Me envia um e-mail": copia o endereço e avisa. Sem abrir nada. */
(function () {
  'use strict';
  var botao = document.querySelector('[data-copiar]');
  if (!botao) return;
  var aviso = document.querySelector('.fim__aviso');
  var sumir = null;

  function medir() {
    if (typeof window.gtag === 'function') window.gtag('event', 'contato_email', { origem: 'publicidade' });
  }
  function avisar(texto) {
    aviso.textContent = texto;
    clearTimeout(sumir);
    sumir = setTimeout(function () { aviso.textContent = ''; }, 4000);
  }
  /* reserva para navegadores sem a API de área de transferência */
  function copiarAntigo(texto) {
    var campo = document.createElement('textarea');
    campo.value = texto;
    campo.setAttribute('readonly', '');
    campo.style.position = 'fixed';
    campo.style.opacity = '0';
    document.body.appendChild(campo);
    campo.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    campo.remove();
    botao.focus({ preventScroll: true });
    return ok;
  }
  function falhou() { avisar('Não deu para copiar. Selecione o endereço abaixo.'); }

  botao.addEventListener('click', function () {
    var email = botao.dataset.copiar;
    function reserva() { if (copiarAntigo(email)) avisar('E-mail copiado!'); else falhou(); }
    medir();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () { avisar('E-mail copiado!'); }, reserva);
    } else {
      reserva();
    }
  });
  /* o link do app de e-mail já é medido por eventos.js; o do Gmail, aqui */
  var gmail = document.querySelector('.fim__abrir a[target="_blank"]');
  if (gmail) gmail.addEventListener('click', medir);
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
