var INVITACION = {
  whatsapp: '5492974723186',
  mensaje: '¡Hola! Quiero confirmar la asistencia de _nombre_ al cumple de Amelia'
};

(function () {
  var W = 402, H = 874;
  var viewport = document.getElementById('viewport');
  var canvas   = document.getElementById('canvas');
  var seal     = document.getElementById('seal');
  var musica   = document.getElementById('musica');

  // Música: tiene que arrancar dentro del toque del sello (los navegadores no permiten sonido automático)
  function playMusic() {
    if (!musica) return;
    musica.volume = 0;                       // entra con un fundido suave
    var p = musica.play();
    if (p && p.catch) p.catch(function () { /* bloqueado o archivo ausente: la invitación sigue funcionando */ });
    var paso = 0;
    var fade = setInterval(function () {
      paso++;
      try { musica.volume = Math.min(1, paso / 20); } catch (e) {}   
      if (paso >= 20) clearInterval(fade);
    }, 100);
  }
  if (musica) {
    musica.addEventListener('error', function () {
      console.warn('No se pudo cargar la canción: guardala como assets/aladdin.mp3');
    });
  }

function fit() {
  var ancho = document.documentElement.clientWidth || window.innerWidth;
  var alto = document.documentElement.clientHeight || window.innerHeight;

  var s = Math.min(ancho / W, alto / H, 1.5);

  canvas.style.setProperty('--s', s);
}

fit();

// Recalcula el tamaño al cambiar la pantalla
window.addEventListener('resize', fit);
window.addEventListener('orientationchange', fit);

// También contempla cambios en el área visible del navegador móvil
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fit);
}

  function open() {
    if (canvas.classList.contains('is-open')) return;
    playMusic();
    canvas.classList.add('is-open');
    viewport.classList.add('is-open');
    seal.setAttribute('aria-expanded', 'true');
    // al terminar la animación se ocultan las hojas (no quedan capturando toques)
    setTimeout(function () { canvas.classList.add('is-done'); }, 1700);
  }
  seal.addEventListener('click', open);

  // Confirmar asistencia: abre WhatsApp con el mensaje ya escrito para quien envió la invitación
  var asistencia = document.querySelector('.btn--asistencia');
  var numero = String(INVITACION.whatsapp || '').replace(/\D/g, '');
  if (asistencia && numero.length >= 10) {
    asistencia.href = 'https://wa.me/' + numero + '?text=' + encodeURIComponent(INVITACION.mensaje);
    asistencia.target = '_blank';
    asistencia.rel = 'noopener noreferrer';
  }

  // Si algún botón todavía no tiene enlace, no navega a ningún lado
  Array.prototype.forEach.call(document.querySelectorAll('.btn[href="#"]'), function (a) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      console.warn('Falta completar INVITACION.whatsapp en script.js');
    });
  });
})();
