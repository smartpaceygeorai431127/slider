function showSlide(index) {

    const slides = document.querySelector(".slides");

    slides.style.transform = "translateX(-" + (index * 100) + "%)";
}
