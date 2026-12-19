/* =========================================
   SANDILE WEB SOLUTIONS
   Interactive Website Functionality
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {

    whatsappNumber: "27717378540",

    // Your receiving email address
    emailAddress: "thabethesandile44@gmail.com",

    // Restaurant demonstration
    restaurantDemo: "https://sandile44.github.io/Restaurant/",

    animations: true

};


/* =========================================
   1. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");

        });

    });

    document.addEventListener("click", event => {

        if (
            !navLinks.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");

        }

    });

}


/* =========================================
   2. AUTOMATIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* =========================================
   3. RESTAURANT DEMONSTRATION LINK
========================================= */

const restaurantDemoLink = document.getElementById(
    "restaurantDemoLink"
);

if (restaurantDemoLink) {

    restaurantDemoLink.href = CONFIG.restaurantDemo;

    restaurantDemoLink.style.display = "inline-block";

    restaurantDemoLink.target = "_blank";

    restaurantDemoLink.rel = "noopener noreferrer";

}


/* =========================================
   4. CONTACT FORM
   WHATSAPP + EMAIL
========================================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        // Validate form

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Collect customer information

        const name = document.getElementById("name").value.trim();

        const business = document.getElementById("business").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        if (!name || !business || !email || !message) {

            alert("Please complete all fields.");

            return;

        }


        // Build enquiry

        const enquiry = `
NEW WEBSITE ENQUIRY
SANDILE WEB SOLUTIONS

CLIENT DETAILS

Name: ${name}

Business Name: ${business}

Email Address: ${email}


PROJECT REQUIREMENTS

${message}


Sent through the Sandile Web Solutions website.
        `.trim();


        /* =================================
           WHATSAPP ENQUIRY
        ================================= */

        const whatsappURL =
            `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(enquiry)}`;


        /* =================================
           EMAIL ENQUIRY
        ================================= */

        const emailSubject =
            `Website Enquiry - ${business}`;

        const emailBody = encodeURIComponent(enquiry);

        const emailURL =
            `mailto:${CONFIG.emailAddress}?subject=${encodeURIComponent(emailSubject)}&body=${emailBody}`;


        /* =================================
           CONTACT OPTIONS
        ================================= */

        const choice = confirm(
            "How would you like to send your enquiry?\n\n" +
            "OK = WhatsApp\n" +
            "Cancel = Email"
        );

        if (choice) {

            window.open(
                whatsappURL,
                "_blank"
            );

        } else {

            window.location.href = emailURL;

        }

    });

}


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

if (CONFIG.animations && "IntersectionObserver" in window) {

    const revealElements = document.querySelectorAll(
        ".service-item, .portfolio-card, " +
        ".process-item, .about-content, " +
        ".about-image, .why-content, " +
        ".why-image, .contact-form-wrapper, " +
        ".contact-info"
    );

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion) {

        revealElements.forEach(element => {

            element.style.opacity = "0";

            element.style.transform = "translateY(25px)";

            element.style.transition =
                "opacity 0.7s ease, transform 0.7s ease";

        });

        const revealObserver = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.style.opacity = "1";

                        entry.target.style.transform = "translateY(0)";

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }

}


/* =========================================
   6. NAVIGATION SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", () => {

        header.style.boxShadow = window.scrollY > 40
            ? "0 5px 25px rgba(0,0,0,0.15)"
            : "none";

    }, { passive: true });

}


/* =========================================
   7. BACK TO TOP BUTTON
========================================= */

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.className = "back-to-top";

backToTop.setAttribute("aria-label", "Back to top");

document.body.appendChild(backToTop);


Object.assign(backToTop.style, {

    position: "fixed",
    bottom: "25px",
    right: "25px",
    width: "45px",
    height: "45px",
    border: "none",
    borderRadius: "6px",
    background: "#d5ad65",
    color: "#101827",
    fontSize: "23px",
    fontWeight: "bold",
    cursor: "pointer",
    zIndex: "999",
    opacity: "0",
    visibility: "hidden",
    transform: "translateY(10px)",
    transition: "all 0.3s ease"

});


window.addEventListener("scroll", () => {

    const visible = window.scrollY > 500;

    backToTop.style.opacity = visible ? "1" : "0";

    backToTop.style.visibility = visible ? "visible" : "hidden";

    backToTop.style.transform = visible
        ? "translateY(0)"
        : "translateY(10px)";

}, { passive: true });


backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   8. INITIALIZATION
========================================= */

console.log(
    "Sandile Web Solutions successfully initialized."
);
