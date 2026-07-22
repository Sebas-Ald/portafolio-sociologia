/* =====================================================================
   AUTOEVALUACIONES.JS
   Controla el acordeón académico de la sección "Autoevaluaciones".
   No depende de menu.js ni de script.js; solo escucha el evento público
   "search:filtered" que emite search.js (de forma aditiva) para ocultar
   un grupo completo cuando ninguno de sus documentos coincide con la
   búsqueda.

   Contiene:
   1. Apertura / cierre animado de cada panel (medición real de altura)
   2. Un solo grupo abierto a la vez (comportamiento "acordeón clásico")
   3. Entrada inicial escalonada de los módulos (Intersection Observer)
   4. Ocultar grupos sin resultados al buscar
===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var groups = Array.prototype.slice.call(document.querySelectorAll('.autoeval-group'));
  if (!groups.length) return; // Esta página no contiene el acordeón

  /* ------------------------------------------------------------- */
  /* 1 y 2. APERTURA / CIERRE ANIMADO (UN SOLO GRUPO A LA VEZ)        */
  /* ------------------------------------------------------------- */
  function openGroup(group) {
    var header = group.querySelector('.autoeval-group__header');
    var panel  = group.querySelector('.autoeval-group__panel');
    var icon   = group.querySelector('.autoeval-group__icon i');

    group.classList.add('is-open');
    header.setAttribute('aria-expanded', 'true');
    if (icon) { icon.classList.remove('fa-folder'); icon.classList.add('fa-folder-open'); }

    // Mide la altura real del contenido para animar suavemente hasta ahí
    panel.style.maxHeight = panel.scrollHeight + 'px';

    // Una vez terminada la transición, se libera a "none" para que el
    // contenido pueda ajustarse si la ventana cambia de tamaño.
    panel.addEventListener('transitionend', function handler(e) {
      if (e.propertyName === 'max-height' && group.classList.contains('is-open')) {
        panel.style.maxHeight = 'none';
      }
      panel.removeEventListener('transitionend', handler);
    });
  }

  function closeGroup(group) {
    var header = group.querySelector('.autoeval-group__header');
    var panel  = group.querySelector('.autoeval-group__panel');
    var icon   = group.querySelector('.autoeval-group__icon i');

    // Si estaba en "none", primero se fija la altura actual en píxeles
    // para poder animar la transición de cierre correctamente.
    panel.style.maxHeight = panel.scrollHeight + 'px';
    // Fuerza reflow para que el navegador registre el valor anterior
    // antes de aplicar el nuevo (necesario para que la transición ocurra).
    // eslint-disable-next-line no-unused-expressions
    panel.offsetHeight;

    requestAnimationFrame(function () {
      panel.style.maxHeight = '0px';
    });

    group.classList.remove('is-open');
    header.setAttribute('aria-expanded', 'false');
    if (icon) { icon.classList.remove('fa-folder-open'); icon.classList.add('fa-folder'); }
  }

  function toggleGroup(group) {
    var isOpen = group.classList.contains('is-open');

    // Comportamiento tipo acordeón académico: cierra los demás módulos
    // para mantener el panel limpio y ordenado.
    groups.forEach(function (g) {
      if (g !== group && g.classList.contains('is-open')) closeGroup(g);
    });

    isOpen ? closeGroup(group) : openGroup(group);
  }

  groups.forEach(function (group) {
    var header = group.querySelector('.autoeval-group__header');
    header.addEventListener('click', function () { toggleGroup(group); });
    header.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleGroup(group);
      }
    });
  });

  /* ------------------------------------------------------------- */
  /* 3. ENTRADA INICIAL ESCALONADA DE LOS MÓDULOS                     */
  /* ------------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var enterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var index = groups.indexOf(el);
        el.style.transitionDelay = (index * 90) + 'ms';
        el.classList.add('is-visible');
        enterObserver.unobserve(el);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    groups.forEach(function (group) {
      group.classList.add('autoeval-enter');
      enterObserver.observe(group);
    });
  } else {
    groups.forEach(function (group) { group.classList.add('is-visible'); });
  }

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

      // Si el grupo tiene coincidencias durante una búsqueda activa,
      // se expande automáticamente para mostrarlas de inmediato.
      var searchInput = document.getElementById('searchInput');
      var isSearching = searchInput && searchInput.value.trim() !== '';
      if (isSearching && anyVisible && !group.classList.contains('is-open')) {
        openGroup(group);
        group.classList.add('is-open');
      }
    });
  }

  document.addEventListener('search:filtered', updateGroupVisibility);
  setTimeout(updateGroupVisibility, 60);
});