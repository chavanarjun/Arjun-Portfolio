lucide.createIcons();

const navbar = document.getElementById("navbar");
const mobileToggle = document.getElementById("mobile-toggle");
const mobileMenu = document.getElementById("mobile-menu");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
});

mobileToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
});

document.querySelectorAll('#mobile-menu a, a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || !href.startsWith("#")) {
            return;
        }

        event.preventDefault();
        mobileMenu.classList.add("hidden");
        const section = document.querySelector(href);

        if (section) {
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));
