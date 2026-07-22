

document.addEventListener('DOMContentLoaded', function () {

  var sidebar   = document.querySelector('.sidebar');
  var overlay   = document.querySelector('.sidebar-overlay');
  var openBtn   = document.querySelector('.topbar__menu-btn');
  var closeBtn  = document.querySelector('.sidebar__close');

  if (!sidebar) return;

  // Abre el menú lateral
  function openSidebar() {
    sidebar.classList.add('is-open');
    if (overlay) overlay.classList.add('is-visible');
    document.body.style.overflow = 'hidden'; // evita scroll de fondo
  }

  // Cierra el menú lateral
  function closeSidebar() {
    sidebar.classList.remove('is-open');
    if (overlay) overlay.classList.remove('is-visible');
    document.body.style.overflow = '';
  }

  if (openBtn) openBtn.addEventListener('click', openSidebar);
  if (closeBtn) closeBtn.addEventListener('click', closeSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);

  // Cierra el menú al seleccionar un enlace (solo en vista móvil)
  var links = sidebar.querySelectorAll('.sidebar__link');
  links.forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900) closeSidebar();
    });
  });

  // Cierra el menú si la ventana se agranda a escritorio
  window.addEventListener('resize', function () {
    if (window.innerWidth > 900) closeSidebar();
  });
});