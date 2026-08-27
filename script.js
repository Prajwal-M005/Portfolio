// =========================
// MOBILE MENU
// =========================

let menuBtn = document.querySelector("#menuBtn");
let navLinks = document.querySelector("#navLinks");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});



// =========================
// CLOSE MENU AFTER CLICK
// =========================

let navItems = document.querySelectorAll(".nav-link");


navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});



// =========================
// TYPING EFFECT
// =========================

let typingText = document.querySelector("#typingText");

let roles = [
    "Java Full Stack Developer",
    "Java Developer",
    "Web Developer"
];

let roleIndex = 0;

let letterIndex = 0;

let deleting = false;


function typeText() {

    let currentRole = roles[roleIndex];


    if (deleting === false) {

        typingText.textContent =
            currentRole.substring(0, letterIndex + 1);

        letterIndex++;


        if (letterIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeText, 1500);

            return;

        }

    }


    else {

        typingText.textContent =
            currentRole.substring(0, letterIndex - 1);

        letterIndex--;


        if (letterIndex === 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex === roles.length) {
                roleIndex = 0;
            }

        }

    }


    setTimeout(typeText, deleting ? 60 : 100);

}


typeText();



// =========================
// ACTIVE NAVIGATION
// =========================

let sections = document.querySelectorAll("section");

let links = document.querySelectorAll(".nav-link");


window.addEventListener("scroll", function () {

    let currentSection = "";


    sections.forEach(function (section) {

        let sectionTop = section.offsetTop - 150;

        let sectionHeight = section.offsetHeight;


        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {

            currentSection = section.getAttribute("id");

        }

    });


    links.forEach(function (link) {

        link.classList.remove("active");


        if (
            link.getAttribute("href") === "#" + currentSection
        ) {

            link.classList.add("active");

        }

    });

});