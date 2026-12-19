/* =========================================
   SANDILE WEB SOLUTIONS
   Interactive Website Functionality
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {

    whatsappNumber: "27717378540",

    formspreeEndpoint: "https://formspree.io/f/xqpbdjkg",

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
   FORMSPREE EMAIL + WHATSAPP
========================================= */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

const submitBtn = document.getElementById("submitBtn");

const whatsappBtn = document.getElementById("whatsappBtn");


/* =========================================
   EMAIL ENQUIRY — FORMSPREE
========================================= */

if (contactForm && submitBtn && formStatus) {

    contactForm.addEventListener("submit", async event => {

        event.preventDefault();

        // Validate the form

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }

        // Collect customer information

        const formData = new FormData(contactForm);

        const name = formData.get("name").trim();

        const business = formData.get("business").trim();

        const email = formData.get("email").trim();

        const message = formData.get("message").trim();


        // Prepare submission data

        const submissionData = {

            name: name,

            business: business,

            email: email,

            message: message,

            _subject: `New Website Enquiry - ${business}`

        };


        // Show loading state

        submitBtn.disabled = true;

        submitBtn.textContent = "Sending...";

        formStatus.textContent = "";

        formStatus.style.color = "";


        try {

            // Send enquiry to Formspree

            const response = await fetch(CONFIG.formspreeEndpoint, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    "Accept": "application/json"

                },

                body: JSON.stringify(submissionData)

            });


            const result = await response.json();


            if (response.ok) {

                // Successful submission

                formStatus.textContent =
                    "Thank you! Your enquiry has been sent successfully. We'll be in touch soon.";

                formStatus.style.color = "green";

                contactForm.reset();

            } else {

                // Formspree returned an error

                const errorMessage = result.errors
                    ? result.errors.map(error => error.message).join(", ")
                    : "Something went wrong. Please try again.";

                formStatus.textContent = errorMessage;

                formStatus.style.color = "red";

                console.error("Formspree response:", result);

            }

        } catch (error) {

            // Network or connection error

            formStatus.textContent =
                "Unable to send your enquiry. Please check your internet connection and try again.";

            formStatus.style.color = "red";

            console.error("Formspree error:", error);

        } finally {

            // Restore submit button

            submitBtn.disabled = false;

            submitBtn.textContent = "Send Enquiry →";

        }

    });

}


/* =========================================
   WHATSAPP ENQUIRY
========================================= */

if (whatsappBtn && contactForm) {

    whatsappBtn.addEventListener("click", () => {

        // Validate the form

        if (!contactForm.checkValidity()) {

            contactForm.reportValidity();

            return;

        }


        // Collect customer information

        const name = document.getElementById("name").value.trim();

        const business = document.getElementById("business").value.trim();

        const email = document.getElementById("email").value.trim();

        const message = document.getElementById("message").value.trim();


        // Prepare WhatsApp message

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


        // Generate WhatsApp URL

        const whatsappURL =
            `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(enquiry)}`;


        // Open WhatsApp

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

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
