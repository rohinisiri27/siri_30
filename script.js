const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

// Mobile navigation toggle

menuBtn.addEventListener("click", () => {

    const open = navMenu.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", open);

    menuBtn.textContent = open ? "✕" : "☰";

});

// Close menu after clicking a navigation link

navMenu.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});

// Automatic current year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Scroll reveal animation

const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            obs.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

// Animate content when it appears on screen

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});
