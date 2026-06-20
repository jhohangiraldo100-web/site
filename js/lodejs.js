let slideActual = 0;

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function mostrarSlide(n) {

    slides.forEach(slide => slide.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    slides[n].classList.add("active");
    dots[n].classList.add("active");
}

function irASlide(n) {
    slideActual = n;
    mostrarSlide(slideActual);
}

setInterval(() => {
    slideActual++;

    if(slideActual >= slides.length){
        slideActual = 0;
    }

    mostrarSlide(slideActual);

}, 5000);