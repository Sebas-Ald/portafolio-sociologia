/*======================================================
=            CARRUSEL TUTORÍAS ACADÉMICAS
======================================================*/

document.addEventListener("DOMContentLoaded",()=>{

const slider=document.querySelector(".tutorias-slider");
if(!slider)return;

const slides=slider.querySelectorAll(".slide");
const dots=slider.querySelectorAll(".dot");
const nextBtn=slider.querySelector(".next");
const prevBtn=slider.querySelector(".prev");

const lightbox=document.getElementById("lightbox");
const lightboxImage=document.getElementById("lightboxImage");
const closeLightbox=document.querySelector(".lightbox-close");

let current=0;

function showSlide(index){
    slides.forEach(slide=>slide.classList.remove("active"));
    dots.forEach(dot=>dot.classList.remove("active"));
    slides[index].classList.add("active");
    dots[index]?.classList.add("active");
}

function nextSlide(){
    current=(current+1)%slides.length;
    showSlide(current);
}

function prevSlide(){
    current=(current-1+slides.length)%slides.length;
    showSlide(current);
}

nextBtn?.addEventListener("click",nextSlide);
prevBtn?.addEventListener("click",prevSlide);

dots.forEach((dot,index)=>{
    dot.addEventListener("click",()=>{
        current=index;
        showSlide(current);
    });
});

slider.querySelectorAll(".tutoria-img").forEach(img=>{
    img.onclick=function(){
        lightboxImage.setAttribute("src",this.getAttribute("src"));
        lightbox.classList.add("active");
    };
});

closeLightbox?.addEventListener("click",()=>{
    lightbox.classList.remove("active");
});

lightbox?.addEventListener("click",e=>{
    if(e.target===lightbox){
        lightbox.classList.remove("active");
    }
});

showSlide(current);

});