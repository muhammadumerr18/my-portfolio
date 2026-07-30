"use strict";

/* Elements */

const loader = document.getElementById("loader");
const header = document.getElementById("header");
const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-link");
const revealElements = document.querySelectorAll(".reveal");
const skillProgressBars = document.querySelectorAll(".skill-progress");
const counters = document.querySelectorAll("[data-count]");

const typingText = document.getElementById("typingText");
const mouseGlow = document.getElementById("mouseGlow");
const currentYear = document.getElementById("currentYear");
const scrollProgress = document.getElementById("scrollProgress");

/* Current Year */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* Loading Screen */

window.addEventListener("load", function () {
    setTimeout(function () {
        loader.classList.add("hidden");
        document.body.classList.add("loaded");
    }, 500);
});

/* Sticky Header */

function changeHeader() {
    if (window.scrollY > 20) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
}

changeHeader();

window.addEventListener("scroll", changeHeader);

function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (scrollProgress) {
        scrollProgress.style.width = progress + "%";
    }
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("load", updateScrollProgress);

/* Mobile Menu */

menuButton.addEventListener("click", function () {
    menuButton.classList.toggle("active");
    navMenu.classList.toggle("open");
    document.body.classList.toggle("menu-open");
});

/* Close Mobile Menu */

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        menuButton.classList.remove("active");
        navMenu.classList.remove("open");
        document.body.classList.remove("menu-open");
    });
});

/* Typing Animation */

const words = [
    "Project Manager",
    "Web Professional",
    "Problem Solver",
    "Digital Coordinator"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typingAnimation() {
    const currentWord = words[wordIndex];

    typingText.textContent = currentWord.substring(
        0,
        letterIndex
    );

    if (!isDeleting && letterIndex < currentWord.length) {
        letterIndex++;

        setTimeout(typingAnimation, 90);
    } else if (!isDeleting && letterIndex === currentWord.length) {
        isDeleting = true;

        setTimeout(typingAnimation, 1400);
    } else if (isDeleting && letterIndex > 0) {
        letterIndex--;

        setTimeout(typingAnimation, 45);
    } else {
        isDeleting = false;

        wordIndex++;

        if (wordIndex >= words.length) {
            wordIndex = 0;
        }

        setTimeout(typingAnimation, 300);
    }
}

typingAnimation();

/* Scroll Reveal Animation */

const revealObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});

/* Skill Bar Animation */

const skillsSection = document.getElementById("skills");

const skillsObserver = new IntersectionObserver(
    function (entries) {
        if (entries[0].isIntersecting) {
            skillProgressBars.forEach(function (skillBar, index) {
                setTimeout(function () {
                    const width = skillBar.getAttribute("data-width");

                    skillBar.style.width = width + "%";
                }, index * 130);
            });

            skillsObserver.disconnect();
        }
    },
    {
        threshold: 0.3
    }
);

skillsObserver.observe(skillsSection);

/* Counter Animation */

function animateCounter(counter) {
    const targetNumber = Number(
        counter.getAttribute("data-count")
    );

    let currentNumber = 0;

    const duration = 1300;
    const intervalTime = 25;

    const increment =
        targetNumber / (duration / intervalTime);

    const counterInterval = setInterval(function () {
        currentNumber += increment;

        if (currentNumber >= targetNumber) {
            counter.textContent = targetNumber;

            clearInterval(counterInterval);
        } else {
            counter.textContent = Math.floor(currentNumber);
        }
    }, intervalTime);
}

const counterObserver = new IntersectionObserver(
    function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.7
    }
);

counters.forEach(function (counter) {
    counterObserver.observe(counter);
});

/* Mouse Glow Effect */

if (
    window.matchMedia("(pointer: fine)").matches &&
    mouseGlow
) {
    document.addEventListener("mousemove", function (event) {
        mouseGlow.style.left = event.clientX + "px";
        mouseGlow.style.top = event.clientY + "px";
        mouseGlow.style.opacity = "1";
    });

    document.addEventListener("mouseleave", function () {
        mouseGlow.style.opacity = "0";
    });
}

/* Active Navigation Link */

const sections = document.querySelectorAll(
    "main section[id]"
);

function activeNavigation() {
    const scrollPosition = window.scrollY + 180;

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute("id");

        if (
            scrollPosition >= sectionTop &&
            scrollPosition < sectionTop + sectionHeight
        ) {
            navLinks.forEach(function (link) {
                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + sectionId
                ) {
                    link.classList.add("active");
                }
            });
        }
    });
}

window.addEventListener("scroll", activeNavigation);

activeNavigation();