document.addEventListener("DOMContentLoaded", () => {
    const topbar = document.querySelector(".topbar");
    const btnTop = document.getElementById("btn-top");
    const year = document.getElementById("current-year");
    const menuToggle = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");
    const menuLinks = document.querySelectorAll('.menu a[href^="#"]');
    const revealElements = document.querySelectorAll(".section-observed");
    const observedSections = document.querySelectorAll("section.section-observed[id]");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const syncScrollUI = () => {
        const isScrolled = window.scrollY > 24;
        topbar?.classList.toggle("scrolled", isScrolled);
        btnTop?.classList.toggle("visible", window.scrollY > 420);
    };

    syncScrollUI();
    window.addEventListener("scroll", syncScrollUI, { passive: true });

    menuToggle?.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        menu?.classList.toggle("open", !expanded);
    });

    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            menuToggle?.setAttribute("aria-expanded", "false");
            menu?.classList.remove("open");
        });
    });

    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                }
            });
        },
        { threshold: 0.2 }
    );

    revealElements.forEach((section) => sectionObserver.observe(section));

    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) {
                    return;
                }

                const currentId = entry.target.id;
                menuLinks.forEach((link) => {
                    const isCurrent = link.getAttribute("href") === `#${currentId}`;
                    link.classList.toggle("active", isCurrent);
                });
            });
        },
        { threshold: 0.4, rootMargin: "-20% 0px -50% 0px" }
    );

    observedSections.forEach((section) => navObserver.observe(section));
});
