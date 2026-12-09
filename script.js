// ==============================
// 1. WELCOME MESSAGE
// ==============================

window.addEventListener("load", function () {
    console.log("Welcome to Udhaya's Portfolio!");
});


// ==============================
// 2. SMOOTH SCROLLING
// ==============================

document.querySelectorAll('a[href^="#"]').forEach(function (link) {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            event.preventDefault();

            targetSection.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// ==============================
// 3. SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(
    ".section, .skill-card, .project-card, .profile-card"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});


// ==============================
// 4. ACTIVE NAVIGATION
// ==============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }

    });

});


// ==============================
// 5. CONTACT BUTTON MESSAGE
// ==============================

const contactButton = document.querySelector(
    '.hero-buttons a[href="#contact"]'
);

if (contactButton) {

    contactButton.addEventListener("click", function () {
        console.log("Thank you for visiting my portfolio!");
    });

}


// ==============================
// 6. FOOTER YEAR
// ==============================

const footer = document.querySelector("footer");

if (footer) {
    console.log("Portfolio website loaded successfully.");
}