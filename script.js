/* =====================================================================
   SCRIPT.JS
   Comportamientos generales del sitio:
   - Loader inicial (pantalla de carga)
   - Animaciones al hacer scroll (Intersection Observer)
   - Botón "volver arriba"
   - Resaltado del enlace activo en el menú lateral
===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* ========================= */
  /* LOADER INICIAL              */
  /* ========================= */
  var loader = document.querySelector('.loader');
  if (loader) {
    window.addEventListener('load', function () {
      // Pequeño retardo para que la transición se aprecie
      setTimeout(function () {
        loader.classList.add('is-hidden');
      }, 350);
    });
  }

  /* ========================= */
  /* ANIMACIONES AL HACER SCROLL  */
  /* ========================= */
  var revealTargets = document.querySelectorAll('.reveal, .reveal-stagger');

  if ('IntersectionObserver' in window && revealTargets.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(function (el) { observer.observe(el); });
  } else {
    // Sin soporte para IntersectionObserver: mostrar todo directamente
    revealTargets.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ========================= */
  /* BOTÓN VOLVER ARRIBA          */
  /* ========================= */
  var backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', function () {
      backToTop.classList.toggle('is-visible', window.scrollY > 420);
    });

    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================= */
  /* ENLACE ACTIVO EN EL MENÚ     */
  /* ========================= */
  var currentPage = window.location.pathname.split('/').pop() || 'index.html';
  var sidebarLinks = document.querySelectorAll('.sidebar__link');

  sidebarLinks.forEach(function (link) {
    var linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.classList.add('is-active');
    }
  });

});


const searchInput = document.getElementById("searchInput");

if (searchInput) {

    const items = document.querySelectorAll(".searchable-item");

    const emptyState = document.getElementById("emptyState");

    const resultsInfo = document.getElementById("searchResultsInfo");

    searchInput.addEventListener("input", function () {

        const text = normalize(this.value);

        let encontrados = 0;

        items.forEach(item => {

            const contenido = normalize(item.textContent);

            if (contenido.includes(text)) {

                item.style.display = "";

                encontrados++;

            } else {

                item.style.display = "none";

            }

        });

        if (resultsInfo) {

            resultsInfo.innerHTML =

                encontrados + " resultado(s) encontrado(s)";

        }

        if (emptyState) {

            emptyState.style.display =

                encontrados === 0 ? "block" : "none";

        }

    });

}

function normalize(text){

    return text

        .toLowerCase()

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g,"");

}


// ===============================
// ABRIR / CERRAR GRUPOS PAE
// ===============================

document.querySelectorAll(".btn-toggle-pae").forEach(button => {

    button.addEventListener("click", () => {

        const group = button.closest(".pae-group");
        const content = group.querySelector(".pae-content");


        // Abrir o cerrar solamente este grupo
        content.classList.toggle("active");

        button.classList.toggle("active");


        if (content.classList.contains("active")) {

            button.innerHTML = `
                Ocultar PAE
                <i class="fa-solid fa-chevron-up"></i>
            `;

        } else {

            button.innerHTML = `
                Ver PAE
                <i class="fa-solid fa-chevron-down"></i>
            `;

        }

    });

});

// ===============================
// CARRUSEL PAE
// ===============================

document.querySelectorAll(".pae-group").forEach(group => {

    const container = group.querySelector(".pae-content");
    const prev = group.querySelector(".carousel-prev");
    const next = group.querySelector(".carousel-next");

    if (!container || !prev || !next) return;

    next.addEventListener("click", function (e) {
        e.stopPropagation();
        container.scrollBy({
            left: 320,
            behavior: "smooth"
        });
    });

    prev.addEventListener("click", function (e) {
        e.stopPropagation();
        container.scrollBy({
            left: -320,
            behavior: "smooth"
        });
    });

});


/*==================================================
= HERO GALERÍA MOVIMIENTO AUTOMÁTICO
==================================================*/

document.addEventListener("DOMContentLoaded",()=>{

const gallery=document.querySelector(".hero-gallery");

if(!gallery)return;

const main=document.querySelector(".gallery-main");
const images=document.querySelectorAll(".gallery-small");

let time=0;

function animateGallery(){

time+=0.02;

const scale=1+Math.sin(time)*0.015;
const rotate=Math.sin(time)*2;

main.style.transform=`scale(${scale}) rotate(${rotate}deg)`;

images.forEach((img,index)=>{

const movement=Math.sin(time+index*2)*12;
const rotateImg=Math.sin(time+index)*5;

img.style.transform=
`translateY(${movement}px) rotate(${rotateImg}deg)`;

});

gallery.style.transform=
`translateY(${Math.sin(time)*5}px)`;

requestAnimationFrame(animateGallery);

}

animateGallery();

});

/*===== VISTA PREVIA PDF =====*/
const pdfModal=document.getElementById("pdfModal");
const pdfFrame=document.getElementById("pdfFrame");
const pdfClose=document.getElementById("closePdf");
document.querySelectorAll(".preview-pdf").forEach(btn=>{
btn.addEventListener("click",()=>{
pdfFrame.src=btn.dataset.pdf;
pdfModal.classList.add("active");
document.body.style.overflow="hidden";
});
});
function closePdf(){
pdfModal.classList.remove("active");
pdfFrame.src="";
document.body.style.overflow="";
}
pdfClose.addEventListener("click",closePdf);
pdfModal.addEventListener("click",e=>{
if(e.target===pdfModal)closePdf();
});
document.addEventListener("keydown",e=>{
if(e.key==="Escape"&&pdfModal.classList.contains("active"))closePdf();
});