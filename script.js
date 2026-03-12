const revealElements = document.querySelectorAll('.reveal');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            scrollObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => scrollObserver.observe(el));

const span1 = document.getElementById("span1");
const words = ["Developer", "Designer", "Digital Creator"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 150;

function typeEffect() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
        span1.innerHTML = currentWord.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 75;
    } else {
        span1.innerHTML = currentWord.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 150;
    }

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

typeEffect();

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

const menu = document.querySelector(".menu");
const toggle = document.querySelector(".toggle");
const toggleIcon = toggle.querySelector("ion-icon");

const openSound = new Audio('mixkit-page-forward-single-chime-1107.wav');
const closeSound = new Audio('mixkit-click-error-1110.wav');

toggle.addEventListener("click", () => {
    const isOpening = !menu.classList.contains("active");

    menu.classList.toggle("active");

    if (isOpening) {
        toggleIcon.setAttribute("name", "close-outline");

        openSound.currentTime = 0;
        openSound.play();
        if (navigator.vibrate) navigator.vibrate(50);
    } else {
        toggleIcon.setAttribute("name", "share-social");

        closeSound.currentTime = 0;
        closeSound.play();
        if (navigator.vibrate) navigator.vibrate([30, 30, 30]);
    }
});

document.getElementById("sorry1").addEventListener("click", (event) => {
    event.preventDefault();

    alert("Sorry!! try to contact with me except through Facebook & Whatsapp");
});

document.getElementById("sorry2").addEventListener("click", (event) => {
    event.preventDefault();

    alert("Sorry!! try to contact with me except through Facebook & Whatsapp");
});
