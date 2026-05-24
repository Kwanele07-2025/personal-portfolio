// =============================
// SCROLL ANIMATION
// =============================

const hiddenElements =
document.querySelectorAll(
".hero, .about, .skills, .services, .projects, .contact"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");
        }

    });

});

/* OBSERVE ELEMENTS */

hiddenElements.forEach((el) => {

    el.classList.add("hidden");

    observer.observe(el);

});