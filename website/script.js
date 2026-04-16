const welcomeOverlay = document.getElementById("welcomeOverlay");
const homeSection = document.getElementById("home");
const enterHomeBtn = document.getElementById("enterHomeBtn");

const showHome = () => {
    if (welcomeOverlay) welcomeOverlay.classList.add("hidden");
    if (homeSection) homeSection.classList.remove("hidden");
};

if (enterHomeBtn) {
    enterHomeBtn.addEventListener("click", showHome);
}

const homeNavLink = document.querySelector(".nav-links a[href='vukona.html']");
if (homeNavLink) {
    homeNavLink.addEventListener("click", function(e) {
        if (window.location.pathname.endsWith("vukona.html")) {
            e.preventDefault();
            showHome();
        }
    });
}

// Smooth scrolling
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        target.scrollIntoView({
            behavior: "smooth"
        });
    });
});

// Simple fade-in effect
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 300;

        if (top > offset) {
            sec.style.opacity = 1;
            sec.style.transform = "translateY(0)";
        }
    });
});

// Initial state
sections.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transform = "translateY(50px)";
    sec.style.transition = "0.5s";
});