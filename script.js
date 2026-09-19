const menuBtn = document.getElementById("menuBtn");
const navMenu = document.querySelector(".nav-menu");
menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});
const navLinks = document.querySelectorAll(".nav-menu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

    });

});

const typingElement = document.getElementById("typing");

const words = [
    "Web Developer",
    "Frontend Developer",
    "Creative Developer"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;


function typeEffect() {
    const currentWord = words[wordIndex];

    if (deleting) {
        typingElement.textContent =
            currentWord.substring(0, letterIndex);
        letterIndex--;
    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex);

        letterIndex++;
    }
    let speed = deleting ? 60 : 100;
    if (!deleting && letterIndex === currentWord.length) {

        speed = 1500;

        deleting = true;

    }

    if (deleting && letterIndex === 0) {

        deleting = false;

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

        speed = 500;

    }

    setTimeout(typeEffect, speed);

}
typeEffect();
const animatedElements =
    document.querySelectorAll(
        ".section, .hero-left, .hero-right"
    );


const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.15
    }
);
animatedElements.forEach(function (element) {

    observer.observe(element);

});
const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent =
        new Date().getFullYear();

}
