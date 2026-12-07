// 1. TYPING ANIMATION

const typingElement = document.getElementById("typing");

const roles = [
    "Web Developer",
    "Python Learner",
    "Tech Explorer",
    "Future Data Analyst"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent =
        currentRole.substring(0, characterIndex);

    let delay = deleting ? 55 : 100;

    if (!deleting && characterIndex === currentRole.length) {
        deleting = true;
        delay = 1300;
    } else if (deleting && characterIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
    }

    setTimeout(typeEffect, delay);
}

typeEffect();


// 2. DARK / LIGHT MODE

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function () {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeBtn.textContent = "☾";
    } else {
        themeBtn.textContent = "☀";
    }
});


// 3. MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("show");

    menuBtn.textContent =
        navbar.classList.contains("show") ? "✕" : "☰";
});

document.querySelectorAll(".navbar a").forEach(function (link) {
    link.addEventListener("click", function () {
        navbar.classList.remove("show");
        menuBtn.textContent = "☰";
    });
});


// 4. PROJECT FILTERING

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        projectCards.forEach(function (card) {

            if (
                selectedFilter === "all" ||
                card.dataset.category === selectedFilter
            ) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });

});


// 5. BACK TO TOP BUTTON

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// 6. CONTACT FORM

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// Replace this with your actual email address.
const portfolioEmail = "YOUR_EMAIL@example.com";

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const visitorName =
        document.getElementById("name").value.trim();

    const visitorEmail =
        document.getElementById("email").value.trim();

    const visitorMessage =
        document.getElementById("message").value.trim();

    if (!visitorName || !visitorEmail || !visitorMessage) {
        formStatus.textContent = "Please fill in all fields.";
        return;
    }

    if (portfolioEmail === "YOUR_EMAIL@example.com") {
        formStatus.textContent =
            "Please add your real email address in script.js first.";
        return;
    }

    const subject = encodeURIComponent(
        "Portfolio message from " + visitorName
    );

    const body = encodeURIComponent(
        "Name: " + visitorName +
        "\nEmail: " + visitorEmail +
        "\n\nMessage:\n" + visitorMessage
    );

    formStatus.textContent = "Opening your email application...";

    window.location.href =
        "mailto:" + portfolioEmail +
        "?subject=" + subject +
        "&body=" + body;

});


// 7. AUTOMATIC COPYRIGHT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();
