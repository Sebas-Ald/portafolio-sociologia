

document.addEventListener('DOMContentLoaded', function () {

  var cards  = Array.prototype.slice.call(document.querySelectorAll('.diary-card'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.diary-group'));

  if (!cards.length) return; // Esta página no contiene diarios (protección extra)

  /* ------------------------------------------------------------- */
  /* 1. APARICIÓN ESCALONADA POR GRUPO                               */
  /* ------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var index = parseInt(el.getAttribute('data-index'), 10) || 0;
        el.style.transitionDelay = (index * 55) + 'ms';
        el.classList.add('is-visible');
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    cards.forEach(function (card) {
      card.classList.add('diary-reveal');
      revealObserver.observe(card);
    });
  } else {
    cards.forEach(function (card) { card.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------- */
  /* 2. INCLINACIÓN 3D SUTIL (TILT) AL MOVER EL CURSOR                */
  /* ------------------------------------------------------------- */
  var MAX_TILT = 4; // grados máximos de inclinación (sutil, no exagerado)

  cards.forEach(function (card) {
    card.style.transformStyle = 'preserve-3d';

    card.addEventListener('mousemove', function (e) {
      var rect = card.getBoundingClientRect();
      var x = (e.clientX - rect.left) / rect.width;   // 0 → 1
      var y = (e.clientY - rect.top) / rect.height;    // 0 → 1

      var rotateY = (x - 0.5) * (MAX_TILT * 2);
      var rotateX = (0.5 - y) * (MAX_TILT * 2);

      card.style.transition = 'transform 60ms linear';
      card.style.transform = 'translateY(-6px) perspective(700px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transition = 'transform 450ms cubic-bezier(0.4, 0, 0.2, 1)';
      card.style.transform = 'translateY(0) perspective(700px) rotateX(0deg) rotateY(0deg)';
    });
  });

  /* ------------------------------------------------------------- */
  /* 3. EFECTO RIPPLE EN EL BOTÓN "VER PDF"                           */
  /* ------------------------------------------------------------- */
  var buttons = document.querySelectorAll('.diary-card__btn:not(.diary-card__btn--disabled)');

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      var ripple = document.createElement('span');

      ripple.className = 'diary-ripple';
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', function () { ripple.remove(); });
    });
  });

  /* ------------------------------------------------------------- */
  /* 4. OCULTAR GRUPOS SIN RESULTADOS AL BUSCAR                       */
  /* ------------------------------------------------------------- */
  function updateGroupVisibility() {
    groups.forEach(function (group) {
      var items = group.querySelectorAll('.searchable-item');
      var anyVisible = Array.prototype.some.call(items, function (item) {
        return item.style.display !== 'none';
      });
      group.classList.toggle('is-empty-group', !anyVisible);
    });
  }

  // Reacciona al evento emitido por search.js en cada filtrado
  document.addEventListener('search:filtered', updateGroupVisibility);

  // Ejecuta una vez al cargar, por si la página llegó con un hash (#Grupo 1)
  // que search.js ya procesó antes de que este script terminara de leerlo.
  setTimeout(updateGroupVisibility, 60);
});