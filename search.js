/* =====================================================================
   SEARCH.JS
   Buscador dinámico en tiempo real (Vanilla JS).
   - Filtra cualquier tarjeta marcada con la clase ".searchable-item"
     dentro del contenedor ".searchable-container" de la página actual.
   - Ignora mayúsculas/minúsculas y tildes.
   - Muestra el número de resultados encontrados.
   - Muestra un mensaje cuando no existen coincidencias.
===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var input       = document.getElementById('searchInput');
  var resultsInfo = document.getElementById('searchResultsInfo');
  var emptyState  = document.getElementById('emptyState');

  if (!input) return; // La barra de búsqueda no existe en esta página

  var items = Array.prototype.slice.call(document.querySelectorAll('.searchable-item'));

  /**
   * Normaliza un texto: minúsculas + sin tildes/diacríticos.
   * Ej: "Diarios de Clasé" -> "diarios de clase"
   */
  function normalize(text) {
    return text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, ''); // elimina marcas diacríticas
  }

  function runSearch() {
    var query = normalize(input.value.trim());
    var visibleCount = 0;

    items.forEach(function (item) {
      var haystack = normalize(item.textContent);
      var matches = query === '' || haystack.indexOf(query) !== -1;
      item.style.display = matches ? '' : 'none';
      if (matches) visibleCount++;
    });

    // Actualiza el contador de resultados
    if (resultsInfo) {
      if (query === '') {
        resultsInfo.textContent = '';
        resultsInfo.className = 'search-results-info';
      } else if (visibleCount > 0) {
        resultsInfo.textContent = visibleCount + (visibleCount === 1 ? ' resultado encontrado' : ' resultados encontrados');
        resultsInfo.className = 'search-results-info has-count';
      } else {
        resultsInfo.textContent = 'No se encontraron coincidencias para "' + input.value.trim() + '"';
        resultsInfo.className = 'search-results-info no-results';
      }
    }

    // Muestra u oculta el estado vacío
    if (emptyState) {
      emptyState.classList.toggle('is-visible', query !== '' && visibleCount === 0);
    }
  }

  // Búsqueda en tiempo real (sin recargar la página)
  input.addEventListener('input', runSearch);

  /**
   * Prellenado del buscador mediante hash en la URL.
   * Permite que las páginas de cada grupo (grupo1.html, grupo2.html...)
   * enlacen directamente a un listado ya filtrado, por ejemplo:
   * diarios.html#Grupo%201  ->  precarga "Grupo 1" en el buscador.
   */
 if (window.location.hash) {

  var hash = window.location.hash.replace('#', '');


  if (hash.startsWith("grupo")) {


    setTimeout(function () {


      var group = document.getElementById(hash);


      if (group) {

        // baja hasta el grupo seleccionado

        group.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });


        // abre automáticamente sus PAE

        var content = group.querySelector(".pae-content");

        var button = group.querySelector(".btn-toggle-pae");


        if (content) {

          content.classList.add("active");

        }


        if (button) {

          button.classList.add("active");

          button.innerHTML =
          `
          Ocultar PAE
          <i class="fa-solid fa-chevron-up"></i>
          `;

        }


      }


    }, 400);


  }
}
});
