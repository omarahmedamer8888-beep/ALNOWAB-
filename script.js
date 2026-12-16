
/* =====================================
   ALNOWAB - INTERACTION & VISUAL EFFECTS
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    // Initialize Lucide Icons
    if (window.lucide) {
        lucide.createIcons();
    }

    // Smooth Navigation
    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId && targetId !== "#") {

                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth",
                        block: "start"
                    });
                }

            }

        });

    });

    // Header Scroll Effect
    const header = document.querySelector(".main-header");

    if (header) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 30) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }

        }, { passive: true });

    }

    // Reveal Elements On Scroll
    const revealElements = document.querySelectorAll(
        ".stat-card, .about-card, .student-card, .references-card"
    );

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("revealed");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {

            element.classList.add("reveal");

            revealObserver.observe(element);

        });

    }

    // Footer Current Year
    const copyright = document.querySelector(".copyright");

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " ALNOWAB. جميع الحقوق محفوظة.";

    }

    // Accessibility: Disable decorative motion when requested
    const motionPreference = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) {
        document.body.classList.add("reduced-motion");
    }

});
