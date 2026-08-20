/* =========================================================
   BHAVY BATRA PORTFOLIO
   JAVASCRIPT
========================================================= */


/* =========================================================
   1. DOM ELEMENTS
========================================================= */

const body = document.body;

const preloader = document.getElementById("preloader");

const navbar = document.getElementById("navbar");

const themeToggle = document.getElementById("themeToggle");

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

const navLinks = document.querySelectorAll(".nav-link");

const backToTop = document.getElementById("backToTop");

const currentYear = document.getElementById("currentYear");

const contactForm = document.getElementById("contactForm");

const formMessage = document.getElementById("formMessage");

const certificateModal =
    document.getElementById("certificateModal");

const certificatePreview =
    document.getElementById("certificatePreview");

const modalClose =
    document.getElementById("modalClose");

const certificateButtons =
    document.querySelectorAll(".certificate-view");

const revealElements =
    document.querySelectorAll(".reveal");

const counters =
    document.querySelectorAll(".counter");

const heroVideo =
    document.querySelector(".hero-video");



    (function () {
    emailjs.init("8LS_dBrJabjHHuMYB");
})();

/* =========================================================
   2. PRELOADER
========================================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        if (preloader) {

            preloader.classList.add("hide");

        }

    }, 700);

});


/* =========================================================
   3. CURRENT YEAR
========================================================= */

if (currentYear) {

    currentYear.textContent =
        new Date().getFullYear();

}


/* =========================================================
   4. THEME SYSTEM
========================================================= */

const savedTheme =
    localStorage.getItem("portfolio-theme");


function updateThemeIcon() {

    if (!themeToggle) return;

    const icon =
        themeToggle.querySelector("i");

    if (!icon) return;

    if (body.classList.contains("light-theme")) {

        icon.classList.remove("fa-moon");

        icon.classList.add("fa-sun");

        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark theme"
        );

    } else {

        icon.classList.remove("fa-sun");

        icon.classList.add("fa-moon");

        themeToggle.setAttribute(
            "aria-label",
            "Switch to light theme"
        );

    }

}


/*
   Apply saved theme
*/

if (savedTheme === "light") {

    body.classList.add("light-theme");

}

updateThemeIcon();


/*
   Theme toggle
*/

if (themeToggle) {

    themeToggle.addEventListener("click", () => {

        body.classList.toggle("light-theme");

        const isLight =
            body.classList.contains("light-theme");

        localStorage.setItem(
            "portfolio-theme",
            isLight ? "light" : "dark"
        );

        updateThemeIcon();

    });

}


/* =========================================================
   5. NAVBAR SCROLL EFFECT
========================================================= */

function handleNavbarScroll() {

    if (!navbar) return;

    if (window.scrollY > 40) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    handleNavbarScroll
);

handleNavbarScroll();


/* =========================================================
   6. MOBILE NAVIGATION
========================================================= */

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        const icon =
            menuToggle.querySelector("i");

        if (!icon) return;

        if (navMenu.classList.contains("active")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

}


/*
   Close mobile menu after clicking a link
*/

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        if (!navMenu) return;

        navMenu.classList.remove("active");

        const icon =
            menuToggle?.querySelector("i");

        if (icon) {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

});


/* =========================================================
   7. ACTIVE NAVIGATION LINK
========================================================= */

const sections =
    document.querySelectorAll("main section");


function updateActiveNav() {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop =
            section.offsetTop - 160;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach((link) => {

        link.classList.remove("active");

        const href =
            link.getAttribute("href");

        if (href === `#${currentSection}`) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);

updateActiveNav();


/* =========================================================
   8. SCROLL REVEAL ANIMATION
========================================================= */

const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("active");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach((element) => {

    revealObserver.observe(element);

});


/* =========================================================
   9. STAGGER ANIMATION
========================================================= */

const animatedGroups = [
    ".skill-card",
    ".project-card",
    ".certificate-card",
    ".stat-card"
];


animatedGroups.forEach((selector) => {

    const elements =
        document.querySelectorAll(selector);

    elements.forEach((element, index) => {

        element.style.transitionDelay =
            `${index * 80}ms`;

    });

});


/* =========================================================
   10. COUNTER ANIMATION
========================================================= */

let countersStarted = false;


function animateCounters() {

    if (countersStarted) return;

    countersStarted = true;


    counters.forEach((counter) => {

        const target =
            Number(
                counter.getAttribute(
                    "data-target"
                )
            );

        let current = 0;

        const duration = 1600;

        const increment =
            target / (duration / 20);


        const updateCounter = () => {

            current += increment;

            if (current >= target) {

                counter.textContent =
                    target;

                return;

            }

            counter.textContent =
                Math.floor(current);

            requestAnimationFrame(
                updateCounter
            );

        };


        updateCounter();

    });

}


const counterSection =
    document.querySelector(".about-section");


if (counterSection) {

    const counterObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        animateCounters();

                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.3
            }
        );


    counterObserver.observe(
        counterSection
    );

}


/* =========================================================
   11. TYPING ANIMATION
========================================================= */

const typingElement =
    document.querySelector(".typing-text");


const typingWords = [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Web Developer",
    "Problem Solver",
    "Software Developer"
];


let wordIndex = 0;

let characterIndex = 0;

let isDeleting = false;


function typeEffect() {

    if (!typingElement) return;


    const currentWord =
        typingWords[wordIndex];


    if (!isDeleting) {

        characterIndex++;

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex
            );


        if (
            characterIndex ===
            currentWord.length
        ) {

            isDeleting = true;

            setTimeout(
                typeEffect,
                1600
            );

            return;

        }

    } else {

        characterIndex--;

        typingElement.textContent =
            currentWord.substring(
                0,
                characterIndex
            );


        if (characterIndex === 0) {

            isDeleting = false;

            wordIndex =
                (wordIndex + 1) %
                typingWords.length;

        }

    }


    const speed =
        isDeleting ? 55 : 90;


    setTimeout(
        typeEffect,
        speed
    );

}


if (typingElement) {

    setTimeout(
        typeEffect,
        1200
    );

}


/* =========================================================
   12. BACK TO TOP
========================================================= */

function handleBackToTop() {

    if (!backToTop) return;


    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

}


window.addEventListener(
    "scroll",
    handleBackToTop
);


if (backToTop) {

    backToTop.addEventListener(
        "click",
        () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        }
    );

}


/* =========================================================
   13. CERTIFICATE MODAL
========================================================= */

certificateButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const certificate =
            button.getAttribute(
                "data-certificate"
            );


        if (!certificateModal ||
            !certificatePreview) {

            return;

        }


        certificatePreview.src =
            certificate;


        certificateModal.classList.add(
            "active"
        );


        body.classList.add(
            "no-scroll"
        );

    });

});


/*
   Close certificate modal
*/

function closeCertificateModal() {

    if (!certificateModal) return;

    certificateModal.classList.remove(
        "active"
    );

    body.classList.remove(
        "no-scroll"
    );

}


if (modalClose) {

    modalClose.addEventListener(
        "click",
        closeCertificateModal
    );

}


/*
   Close by clicking outside image
*/

if (certificateModal) {

    certificateModal.addEventListener(
        "click",
        (event) => {

            if (
                event.target ===
                certificateModal
            ) {

                closeCertificateModal();

            }

        }
    );

}


/*
   Close with Escape
*/

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            certificateModal?.classList.contains(
                "active"
            )
        ) {

            closeCertificateModal();

        }

    }
);



/* =========================================================
   14. CONTACT FORM - EMAILJS
========================================================= */

if (contactForm) {

    contactForm.addEventListener("submit", async (event) => {

        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const subject = document.getElementById("subject")?.value.trim();
        const message = document.getElementById("message")?.value.trim();

        if (!name || !email || !subject || !message) {

            showFormMessage(
                "Please fill in all fields.",
                "error"
            );

            return;
        }

        if (!validateEmail(email)) {

            showFormMessage(
                "Please enter a valid email address.",
                "error"
            );

            return;
        }

        const submitButton =
            contactForm.querySelector(".submit-btn");

        if (submitButton) {

            submitButton.disabled = true;

            submitButton.innerHTML =
                'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
        }

        try {

            const templateParams = {

                name: name,
                email: email,
                subject: subject,
                message: message

            };

            await emailjs.send(
                "service_ab12cd3",
                "template_2j7q7xt",
                templateParams
            );

            showFormMessage(
                `Thanks ${name}! Your message has been sent successfully.`,
                "success"
            );

            contactForm.reset();

        } catch (error) {

            console.error("EmailJS Error:", error);

            showFormMessage(
                "Sorry, your message could not be sent. Please try again.",
                "error"
            );

        } finally {

            if (submitButton) {

                submitButton.disabled = false;

                submitButton.innerHTML =
                    'Send Message <i class="fa-solid fa-paper-plane"></i>';

            }

        }

    });

}


/*
   Email validation
*/

function validateEmail(email) {

    const pattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}


/*
   Form message
*/

function showFormMessage(message, type) {

    if (!formMessage) return;

    formMessage.textContent = message;

    if (type === "success") {

        formMessage.style.color = "#36e39a";

    } else {

        formMessage.style.color = "#ff6b6b";

    }

    setTimeout(() => {

        formMessage.textContent = "";

    }, 5000);

}

/* =========================================================
   15. BACKGROUND VIDEO FALLBACK
========================================================= */

if (heroVideo) {

    heroVideo.addEventListener(
        "error",
        () => {

            heroVideo.style.display =
                "none";

            document
                .querySelector(".hero")
                ?.classList.add(
                    "video-fallback"
                );

        }
    );

}


/* =========================================================
   16. PAUSE VIDEO WHEN TAB IS HIDDEN
========================================================= */

document.addEventListener(
    "visibilitychange",
    () => {

        if (!heroVideo) return;


        if (
            document.visibilityState ===
            "hidden"
        ) {

            heroVideo.pause();

        } else {

            heroVideo.play().catch(
                () => {}
            );

        }

    }
);


/* =========================================================
   17. MOUSE PARALLAX EFFECT
========================================================= */

const heroVisual =
    document.querySelector(".hero-visual");


if (
    heroVisual &&
    window.innerWidth > 900
) {

    heroVisual.addEventListener(
        "mousemove",
        (event) => {

            const rect =
                heroVisual.getBoundingClientRect();


            const x =
                event.clientX -
                rect.left;


            const y =
                event.clientY -
                rect.top;


            const centerX =
                rect.width / 2;


            const centerY =
                rect.height / 2;


            const rotateX =
                (y - centerY) / 25;


            const rotateY =
                (centerX - x) / 25;


            const profileCard =
                heroVisual.querySelector(
                    ".profile-card"
                );


            if (profileCard) {

                profileCard.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-5px)`;

            }

        }
    );


    heroVisual.addEventListener(
        "mouseleave",
        () => {

            const profileCard =
                heroVisual.querySelector(
                    ".profile-card"
                );


            if (profileCard) {

                profileCard.style.transform =
                    "";

            }

        }
    );

}


/* =========================================================
   18. SMOOTH SCROLL FOR ANCHORS
========================================================= */

document
    .querySelectorAll(
        'a[href^="#"]'
    )
    .forEach((anchor) => {

        anchor.addEventListener(
            "click",
            function (event) {

                const targetId =
                    this.getAttribute(
                        "href"
                    );


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) return;


                event.preventDefault();


                const navbarHeight =
                    navbar?.offsetHeight || 0;


                const targetPosition =
                    target.offsetTop -
                    navbarHeight;


                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }
        );

    });


/* =========================================================
   19. SKILL BAR ANIMATION
========================================================= */

const skillSection =
    document.querySelector(
        ".skills-section"
    );


const skillBars =
    document.querySelectorAll(
        ".skill-level span"
    );


if (skillSection) {

    const skillObserver =
        new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        skillBars.forEach(
                            (bar) => {

                                const width =
                                    bar.style.width;

                                bar.style.width =
                                    "0%";


                                setTimeout(
                                    () => {

                                        bar.style.transition =
                                            "width 1.3s ease";

                                        bar.style.width =
                                            width;

                                    },
                                    100
                                );

                            }
                        );


                        observer.unobserve(
                            entry.target
                        );

                    }

                });

            },
            {
                threshold: 0.2
            }
        );


    skillObserver.observe(
        skillSection
    );

}


/* =========================================================
   20. PROJECT CARD TILT
========================================================= */

const projectCards =
    document.querySelectorAll(
        ".project-card"
    );


if (window.innerWidth > 900) {

    projectCards.forEach((card) => {

        card.addEventListener(
            "mousemove",
            (event) => {

                const rect =
                    card.getBoundingClientRect();


                const x =
                    event.clientX -
                    rect.left;


                const y =
                    event.clientY -
                    rect.top;


                const rotateY =
                    ((x - rect.width / 2) /
                        rect.width) *
                    5;


                const rotateX =
                    -((y - rect.height / 2) /
                        rect.height) *
                    5;


                card.style.transform =
                    `perspective(1000px)
                     rotateX(${rotateX}deg)
                     rotateY(${rotateY}deg)
                     translateY(-8px)`;

            }
        );


        card.addEventListener(
            "mouseleave",
            () => {

                card.style.transform =
                    "";

            }
        );

    });

}


/* =========================================================
   21. ESCAPE KEY - MOBILE MENU
========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            navMenu?.classList.contains(
                "active"
            )
        ) {

            navMenu.classList.remove(
                "active"
            );


            const icon =
                menuToggle?.querySelector(
                    "i"
                );


            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }

    }
);


/* =========================================================
   22. CONSOLE MESSAGE
========================================================= */

console.log(
    "%c👋 Hello Developer!",
    "font-size:20px;font-weight:bold;"
);

console.log(
    "%cWelcome to Bhavy Batra's Portfolio.",
    "font-size:14px;"
);

console.log(
    "%cBuilt with HTML, CSS and JavaScript.",
    "font-size:12px;"
);


/* =========================================================
   END
========================================================= */