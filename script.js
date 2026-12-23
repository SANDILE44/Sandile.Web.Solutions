```javascript
/* =========================================
   SANDILE WEB SOLUTIONS
   Interactive Website Functionality
========================================= */


/* =========================================
   CONFIGURATION
========================================= */

const CONFIG = {

    // WhatsApp number in international format.
    whatsappNumber: "27717378540",

    // Live restaurant demonstration.
    restaurantDemo: "https://sandile44.github.io/Restaurant/",

    // Enable or disable scroll animations.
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

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });


    // Close menu after selecting a navigation link.

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });


    // Close menu when clicking outside navigation.

    document.addEventListener("click", event => {

        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

        }

    });


    // Close menu when pressing Escape.

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation"
            );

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

    if (CONFIG.restaurantDemo.trim() !== "") {

        restaurantDemoLink.href = CONFIG.restaurantDemo;

        restaurantDemoLink.style.display = "inline-block";

        restaurantDemoLink.target = "_blank";

        restaurantDemoLink.rel = "noopener noreferrer";

    } else {

        restaurantDemoLink.href = "#";

        restaurantDemoLink.textContent = "Demonstration Coming Soon";

        restaurantDemoLink.removeAttribute("target");

        restaurantDemoLink.style.color = "#8792a0";

    }

}


/* =========================================
   4. SCROLL REVEAL ANIMATIONS
========================================= */

if (CONFIG.animations && "IntersectionObserver" in window) {

    const revealElements = document.querySelectorAll(
        ".service-item, .portfolio-card, " +
        ".process-item, .about-content, " +
        ".about-image, .why-content, " +
        ".why-image, .contact-form-wrapper, " +
        ".contact-info"
    );


    // Respect visitors who prefer reduced motion.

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
   5. NAVIGATION SCROLL EFFECT
========================================= */

const header = document.querySelector(".header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 40) {

            header.style.boxShadow =
                "0 5px 25px rgba(0,0,0,0.15)";

        } else {

            header.style.boxShadow = "none";

        }

    }, { passive: true });

}


/* =========================================
   6. BACK TO TOP BUTTON
========================================= */

// Create button dynamically.

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.className = "back-to-top";

backToTop.setAttribute("aria-label", "Back to top");

backToTop.type = "button";

document.body.appendChild(backToTop);


// Button styling.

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


// Show button after scrolling.

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.style.opacity = "1";

        backToTop.style.visibility = "visible";

        backToTop.style.transform = "translateY(0)";

    } else {

        backToTop.style.opacity = "0";

        backToTop.style.visibility = "hidden";

        backToTop.style.transform = "translateY(10px)";

    }

}, { passive: true });


// Scroll to top when clicked.

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* =========================================
   7. CURRENT PAGE INITIALIZATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log(
        "Sandile Web Solutions successfully initialized."
    );

});
```