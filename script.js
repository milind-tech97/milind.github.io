// ----------------------------------------------------
// NAVBAR HIGHLIGHT ON SCROLL
// ----------------------------------------------------
let sections = document.querySelectorAll("section");
let navLinks = document.querySelectorAll("header nav a");

window.addEventListener("scroll", () => {
    let top = window.scrollY;

    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove("active"));
            let active = document.querySelector(`header nav a[href*="${id}"]`);
            if (active) active.classList.add("active");
        }
    });
});

// ----------------------------------------------------
// SCROLL TO TOP BUTTON
// ----------------------------------------------------
const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("show", window.scrollY > 300);
});

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ----------------------------------------------------
// CUSTOM CURSOR FOLLOW EFFECT
// ----------------------------------------------------
const cursor = document.querySelector(".custom-cursor");

document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// ----------------------------------------------------
// SMOOTH PROJECT COUNTER ANIMATION (0 → 10 once)
// ----------------------------------------------------
let counterStarted = false;

function animateProjectCounter() {
    const counter = document.getElementById("projectCounter");
    if (!counter) return;

    const rect = counter.getBoundingClientRect();

    if (!counterStarted && rect.top < window.innerHeight) {
        counterStarted = true;

        let value = 0;
        const target = 10;
        const speed = 120; // slower = smoother

        let interval = setInterval(() => {
            value++;
            counter.textContent = value;

            if (value >= target) {
                clearInterval(interval);
                counter.textContent = value + "+"; // final display
            }
        }, speed);
    }
}

window.addEventListener("scroll", animateProjectCounter);

// ----------------------------------------------------
// HEADER BACKGROUND ON SCROLL
// ----------------------------------------------------
window.addEventListener("scroll", () => {
    const header = document.querySelector(".header");
    header.classList.toggle("active-scroll", window.scrollY > 50);
});

// ----------------------------------------------------
// MOBILE NAVBAR TOGGLE
// ----------------------------------------------------
const menuIcon = document.getElementById("menuIcon");
const navbar = document.querySelector(".navbar");

if (menuIcon) {
    menuIcon.addEventListener("click", () => {
        navbar.classList.toggle("show");
    });
}

// Close menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
    });
});

// ----------------------------------------------------
// OPEN PROJECT PAGE ONLY WHEN "VIEW DETAILS" BUTTON IS CLICKED
// ----------------------------------------------------
document.querySelectorAll(".btn-fill").forEach(btn => {
    btn.addEventListener("click", () => {
        let link = btn.getAttribute("data-link");
        if (link) window.location.href = link;
    });
});
