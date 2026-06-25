/* ==========================================================
   PREMIUM PORTFOLIO
   Production Ready JavaScript
   ========================================================== */

(() => {
    "use strict";

    /* ======================================================
       DOM
       ====================================================== */

    const body = document.body;

    const cursor = document.querySelector(".cursor");
    const follower = document.querySelector(".cursor-follower");

    const revealElements = document.querySelectorAll(".reveal");

    const progressBars =
        document.querySelectorAll(".progress-bar");

    const counters =
        document.querySelectorAll("[data-counter]");

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const projectCards =
        document.querySelectorAll(".project-card");

    const magneticButtons =
        document.querySelectorAll(".magnetic");

    const tiltCards =
        document.querySelectorAll(".tilt-card");

    const navbar =
        document.querySelector(".navbar");

    const menuButton =
        document.querySelector(".menu-btn");

    const navLinks =
        document.querySelector(".nav-links");

    const contactForm =
        document.querySelector(".contact-form");

    /* ======================================================
       REDUCED MOTION
       ====================================================== */

    const reduceMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    /* ======================================================
       CUSTOM CURSOR
       ====================================================== */

    if (
        cursor &&
        follower &&
        !reduceMotion &&
        window.innerWidth > 768
    ) {

        let mouseX = 0;
        let mouseY = 0;

        let posX = 0;
        let posY = 0;

        window.addEventListener(
            "mousemove",
            (e) => {

                mouseX = e.clientX;
                mouseY = e.clientY;

                cursor.style.transform =
                    `translate3d(${mouseX}px, ${mouseY}px,0)`;

            },
            { passive: true }
        );

        const animateFollower = () => {

            posX += (mouseX - posX) * 0.15;
            posY += (mouseY - posY) * 0.15;

            follower.style.transform =
                `translate3d(${posX}px, ${posY}px,0)`;

            requestAnimationFrame(
                animateFollower
            );
        };

        animateFollower();

        const interactive =
            document.querySelectorAll(
                "a, button, .tilt-card, .project-card"
            );

        interactive.forEach(item => {

            item.addEventListener("mouseenter", () => {

                follower.style.width = "80px";
                follower.style.height = "80px";

            });

            item.addEventListener("mouseleave", () => {

                follower.style.width = "40px";
                follower.style.height = "40px";

            });

        });

    }

    /* ======================================================
       REVEAL SYSTEM
       ====================================================== */

    const revealObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;

                    entry.target.classList.add(
                        "revealed"
                    );

                    revealObserver.unobserve(
                        entry.target
                    );

                });

            },

            {
                threshold: 0.15
            }
        );

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });

    /* ======================================================
       PROGRESS BARS
       ====================================================== */

    const progressObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;

                    const bar =
                        entry.target;

                    const value =
                        bar.dataset.progress;

                    bar.style.width =
                        value + "%";

                    progressObserver.unobserve(
                        bar
                    );

                });

            },

            {
                threshold: 0.4
            }
        );

    progressBars.forEach(bar => {
        progressObserver.observe(bar);
    });

    /* ======================================================
       COUNTERS
       ====================================================== */

    const animateCounter = (element) => {

        const target =
            Number(
                element.dataset.counter
            );

        let current = 0;

        const duration = 1800;

        const start =
            performance.now();

        const update = (now) => {

            const progress =
                Math.min(
                    (now - start) /
                    duration,
                    1
                );

            const value =
                Math.floor(
                    progress * target
                );

            element.textContent =
                value;

            if (progress < 1) {
                requestAnimationFrame(
                    update
                );
            }
        };

        requestAnimationFrame(update);
    };

    const counterObserver =
        new IntersectionObserver(

            (entries) => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting)
                        return;

                    animateCounter(
                        entry.target
                    );

                    counterObserver.unobserve(
                        entry.target
                    );

                });

            },

            {
                threshold: 0.5
            }
        );

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    /* ======================================================
       PROJECT FILTER
       ====================================================== */

    filterButtons.forEach(button => {

        button.addEventListener(
            "click",
            () => {

                const filter =
                    button.dataset.filter;

                filterButtons.forEach(btn =>
                    btn.classList.remove(
                        "active"
                    )
                );

                button.classList.add(
                    "active"
                );

                projectCards.forEach(card => {

                    const category =
                        card.dataset.category;

                    if (
                        filter === "all" ||
                        filter === category
                    ) {

                        card.style.display =
                            "block";

                        requestAnimationFrame(() => {
                            card.style.opacity =
                                "1";
                        });

                    } else {

                        card.style.opacity =
                            "0";

                        setTimeout(() => {

                            card.style.display =
                                "none";

                        }, 300);

                    }

                });

            }
        );

    });

    /* ======================================================
       MAGNETIC BUTTONS
       ====================================================== */

    if (!reduceMotion) {

        magneticButtons.forEach(button => {

            button.addEventListener(
                "mousemove",
                (e) => {

                    const rect =
                        button.getBoundingClientRect();

                    const x =
                        e.clientX -
                        rect.left -
                        rect.width / 2;

                    const y =
                        e.clientY -
                        rect.top -
                        rect.height / 2;

                    button.style.transform =
                        `translate3d(
                            ${x * 0.15}px,
                            ${y * 0.15}px,
                            0
                        )`;

                }
            );

            button.addEventListener(
                "mouseleave",
                () => {

                    button.style.transform =
                        "translate3d(0,0,0)";

                }
            );

        });

    }

    /* ======================================================
       TILT CARDS
       ====================================================== */

    if (!reduceMotion) {

        tiltCards.forEach(card => {

            card.addEventListener(
                "mousemove",
                (e) => {

                    const rect =
                        card.getBoundingClientRect();

                    const x =
                        e.clientX - rect.left;

                    const y =
                        e.clientY - rect.top;

                    const rotateY =
                        ((x / rect.width) - 0.5)
                        * 14;

                    const rotateX =
                        ((y / rect.height) - 0.5)
                        * -14;

                    card.style.transform =
                        `
                        perspective(1200px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        translateZ(10px)
                        `;
                }
            );

            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        `
                        perspective(1200px)
                        rotateX(0deg)
                        rotateY(0deg)
                        `;

                }
            );

        });

    }

    /* ======================================================
       NAVBAR SCROLL STATE
       ====================================================== */

    let lastScroll = 0;

    const handleScroll = () => {

        const current =
            window.scrollY;

        if (current > 80) {

            navbar.classList.add(
                "navbar-scrolled"
            );

        } else {

            navbar.classList.remove(
                "navbar-scrolled"
            );

        }

        if (current > lastScroll &&
            current > 150) {

            navbar.style.transform =
                "translateY(-120%)";

        } else {

            navbar.style.transform =
                "translateY(0)";
        }

        lastScroll = current;
    };

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    /* ======================================================
       MOBILE MENU
       ====================================================== */

    if (
        menuButton &&
        navLinks
    ) {

        menuButton.addEventListener(
            "click",
            () => {

                navLinks.classList.toggle(
                    "active"
                );

                menuButton.classList.toggle(
                    "active"
                );

            }
        );

    }

    /* ======================================================
       ACTIVE NAVIGATION
       ====================================================== */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );

    const updateActiveSection = () => {

        const scrollY =
            window.pageYOffset;

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 200;

            const sectionHeight =
                section.offsetHeight;

            const id =
                section.getAttribute("id");

            const navLink =
                document.querySelector(
                    `.nav-links a[href="#${id}"]`
                );

            if (!navLink)
                return;

            if (
                scrollY >= sectionTop &&
                scrollY <
                sectionTop +
                sectionHeight
            ) {

                navLink.classList.add(
                    "active"
                );

            } else {

                navLink.classList.remove(
                    "active"
                );

            }

        });

    };

    window.addEventListener(
        "scroll",
        updateActiveSection,
        { passive: true }
    );

    /* ======================================================
       TESTIMONIAL AUTO LOOP
       ====================================================== */

    const testimonialTrack =
        document.querySelector(
            ".testimonial-track"
        );

    if (
        testimonialTrack &&
        !reduceMotion
    ) {

        let position = 0;

        const loop = () => {

            position -= 0.35;

            testimonialTrack.style.transform =
                `translateX(${position}px)`;

            const width =
                testimonialTrack.scrollWidth / 2;

            if (
                Math.abs(position)
                >= width
            ) {
                position = 0;
            }

            requestAnimationFrame(loop);
        };

        requestAnimationFrame(loop);
    }

    /* ======================================================
       CONTACT FORM
       ====================================================== */

    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            (e) => {

                e.preventDefault();

                const fields =
                    contactForm.querySelectorAll(
                        "input, textarea"
                    );

                let valid = true;

                fields.forEach(field => {

                    if (
                        !field.value.trim()
                    ) {

                        valid = false;

                        field.classList.add(
                            "error"
                        );

                    } else {

                        field.classList.remove(
                            "error"
                        );
                    }

                });

                if (!valid) {

                    alert(
                        "Please complete all fields."
                    );

                    return;
                }

                alert(
                    "Message sent successfully."
                );

                contactForm.reset();

            }
        );

    }

    /* ======================================================
       PAGE LOADER
       ====================================================== */

    window.addEventListener(
        "load",
        () => {

            body.classList.add(
                "loaded"
            );

        }
    );

})();