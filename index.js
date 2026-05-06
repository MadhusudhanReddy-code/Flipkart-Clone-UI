let slides = document.querySelectorAll(".slide");
let index = 0;
let interval;

/* SHOW SLIDE */
function showSlide(i) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[i].classList.add("active");
}

/* NEXT SLIDE */
function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

/* PREVIOUS SLIDE */
function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

/* AUTO SLIDER */
function startSlider() {
    interval = setInterval(nextSlide, 3000);
}

/* STOP SLIDER */
function stopSlider() {
    clearInterval(interval);
}

/* PAUSE ON HOVER */
let hero = document.querySelector(".hero-section");

if (hero) {
    hero.addEventListener("mouseenter", stopSlider);
    hero.addEventListener("mouseleave", startSlider);
}

/* INIT */
showSlide(index);
startSlider();