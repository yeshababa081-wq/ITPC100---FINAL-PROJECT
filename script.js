// =========================
// INITIAL LOAD
// =========================
window.onload = function () {

    alert("🌸 Welcome to Princess Yesha Baba's Portfolio!");

    typeWriter();

    // Project buttons (if naa kay project cards)
    let buttons = document.querySelectorAll(".project-card .btn");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            alert("🚀 Project details coming soon!");
        });
    });

    // initialize fade-in
    fadeInSections();
};


// =========================
// TYPING ANIMATION
// =========================

const text = "Future IT Professional | Dog Lover | Church Server";
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}


// =========================
// DARK MODE TOGGLE
// =========================

function changeTheme() {
    document.body.classList.toggle("dark-mode");
}


// =========================
// HOBBIES LINKS
// =========================

function openHobby(hobby) {

    if (hobby === "pageant") {
        window.open("https://en.wikipedia.org/wiki/Beauty_pageant", "_blank");
    }

    else if (hobby === "kdrama") {
        window.open("https://www.netflix.com/browse/genre/67879", "_blank");
    }

    else if (hobby === "church") {
        window.open("https://www.vatican.va/", "_blank");
    }

    else if (hobby === "dogs") {
        window.open("https://www.aspca.org/pet-care/dog-care", "_blank");
    }
}


// =========================
// BACK TO TOP BUTTON
// =========================

let topButton = document.getElementById("topBtn");

window.onscroll = function () {

    if (
        document.body.scrollTop > 300 ||
        document.documentElement.scrollTop > 300
    ) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

};

function topFunction() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================
// FADE-IN EFFECT
// =========================

const sections = document.querySelectorAll("section");

function fadeInSections() {

    sections.forEach(section => {

        section.style.opacity = "0";
        section.style.transform = "translateY(50px)";
        section.style.transition = "all 0.8s ease";
    });
}

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0px)";
        }
    });

});